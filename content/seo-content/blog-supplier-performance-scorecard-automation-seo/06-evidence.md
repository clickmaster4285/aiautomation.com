# 06 Evidence: /blog/supplier-performance-scorecard-automation

Verified 28 Dec 2026. Saved texts are in the session scratchpad (`scorecard/`). The article has no statistics, benchmarks, vendor figures, client names or results.

| Claim in article | Source | Verified wording (excerpt) |
|---|---|---|
| Federal past performance information covers conforming to requirements, cost control and schedule adherence, for future source selection | FAR 42.1501, https://www.acquisition.gov/far/42.1501 | "Past performance information ... is relevant information, for future source selection purposes ... record of- (1) Conforming to requirements ... (2) Forecasting and controlling costs; (3) Adherence to schedules" |
| Minimum evaluation factors: technical (quality), cost control where applicable, schedule/timeliness, management or business relations, each with a supporting narrative | FAR 42.1503, https://www.acquisition.gov/far/42.1503 | "Evaluation factors for each assessment shall include, at a minimum ... (i) Technical (quality of product or service). (ii) Cost control (not applicable for firm-fixed-price ...). (iii) Schedule/timeliness. (iv) Management or business relations ... a supporting narrative" |
| Contractors get up to 14 calendar days to comment or rebut | FAR 42.1503 | "Contractors shall be afforded up to 14 calendar days from the date of notification of availability of the past performance evaluation to submit comments, rebutting statements, or additional information." |
| FAR is described as a model, not law for private businesses | Editorial framing | The article says "Private businesses are not bound by that rule" |
| SAP S/4HANA supplier evaluation combines weighted hard facts (price, time, quantity) with questionnaire soft facts; weighting and scoring are configurable | SAP Learning, https://learning.sap.com/courses/purchasing-in-sap-s-4hana/explaining-kpis-in-supplier-evaluation | "combines scores from the weighted hard facts available from the different criteria (price, time, and quantity), and the soft facts available from questionnaire results"; "Supplier Evaluation Weighting and Scoring" app; time = difference between ordered and delivered date; price = ordered vs invoiced |
| A period with no receipts would divide zero by zero; decide neutral, perfect or no contribution | ERPNext docs, https://docs.frappe.io/erpnext/user/manual/en/supplier-scorecard | "a period with no receipts tries to divide zero by zero and cannot be evaluated"; "Decide whether a period with no activity should receive a neutral score, a perfect score, or no contribution to the final score." |
| ERPNext standings can warn on RFQ and prevent purchase orders | Same | "Standing ... Preferred, Watch, or Blocked"; "Warn on RFQ and prevent Purchase Order" |
| PPV = (actual price − standard price) × actual quantity | OpenStax, Principles of Accounting Vol. 2, 8.2, https://openstax.org/books/principles-managerial-accounting/pages/8-2-compute-and-evaluate-materials-variances | "The direct materials price variance compares the actual price per unit ... to the standard price per unit"; worked examples ($6.00 − $7.00) × 20 lbs. |

## Formulas stated without a citation

These are defined in the article as the business's own written rules, not as standards:
- **On-time delivery:** the brief's formula.
- **OTIF.**
- **Defect rate and PPM:** simple ratio.
- **Lead-time accuracy.**
- **Invoice discrepancy rate:** the brief's formula.
- **Response time.**
- **Improvement-plan completion.**

The article notes that OTIF definitions differ between companies.

## Not used

- Ivalua's outcome percentages: unverified vendor claims.
- ISO 9001 clause 8.4 wording: the official text is paywalled and only consultancy paraphrases were found.
- EvaluationsHub: 403.

## Non-technical facts

- **Company facts:** founded 2022 and 1,000+ projects are owner-confirmed. The article says this experience is not specific to supplier performance.
- **Service descriptions:** these match the live service pages.
  - AI reporting automation: verified data, checked calculations, AI summaries a named person approves; "department scorecards".
  - Data and integration: connect and synchronize systems.
  - Business process automation: map, fix, automate, with approvals and exceptions.
- **Illustrative example:** Westbrook Manufacturing and Calder Precision Components are fictional, and all figures are illustrative.
  - Example weights 35/35/20/10 are labeled as not an industry standard.

## External links (all HTTP 200 on 28 Dec 2026)

FAR 42.1501, FAR 42.1503, SAP Learning, ERPNext docs and OpenStax 8.2. All five are cited inline in the body.
