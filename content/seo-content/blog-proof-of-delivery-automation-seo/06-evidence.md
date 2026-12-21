# 06 · Evidence: /blog/proof-of-delivery-automation

Every source opened with curl (Chrome user agent) on 21 December 2026, HTTP 200, and the quoted wording found on the page.

| # | Claim in the post | Source | Wording found |
|---|---|---|---|
| 1 | Samsara documents a document submission webhook, then fetching the full document by ID; dispatchJobId gives the route stop | https://developers.samsara.com/docs/capturing-task-completions-via-api | "you can use Fetches a document API to retrieve the full document object"; "The dispatchJobId field of the document will tell you which route stop this document was submitted at" |
| 2 | Samsara resends failed webhooks with exponential backoff, 5 attempts in total | https://developers.samsara.com/docs/webhooks | "resend the notification using exponential backoff. Samsara will attempt to send the notification a total of 5 times" |
| 3 | X12 214 carries shipment status | https://x12.org/products/transaction-sets | "to provide shippers, consignees, and their agents with the status of shipments in terms of dates, times, locations, route, identifying numbers, and conveyance" |
| 4 | Textract SIGNATURE block gives location and confidence | https://docs.aws.amazon.com/textract/latest/dg/API_Block.html | "SIGNATURE - The location and confidence score of a signature detected on a document page" |
| 5 | Route low-confidence signatures to human review; confidence is not accuracy | https://aws.amazon.com/blogs/machine-learning/detect-signatures-on-documents-or-images-using-the-signatures-feature-in-amazon-textract | "to route the documents for human review when the scores don't meet your required threshold"; "The confidence score is not a measure of accuracy, but an estimate of the model's confidence in its prediction" |
| 6 | ESIGN: signature not denied legal effect solely because electronic | https://www.law.cornell.edu/uscode/text/15/7001 | "solely because it is in electronic form" |
| 7 | Shortage/damage notations on delivery receipts, standing alone, are not a claim | https://www.law.cornell.edu/cfr/text/49/370.3 | "notations of shortage or damage, or both, on freight bills, delivery receipts, or other documents ... shall, standing alone, not be considered by carriers as sufficient to comply with the minimum claim filing requirements" |
| 8 | Brokers keep the records listed in 371.3 for three years | https://www.law.cornell.edu/cfr/text/49/371.3 | "(b) Brokers shall keep the records required by this section for a period of three years." |

## Not used

- Motive Documents API (developer-docs.gomotive.com): JavaScript-rendered, wording not verifiable.
- Azure Document Intelligence confidence page: already quoted by three posts.
- Any vendor accuracy, time-saving or rejection-rate figures (V7, Datatruck, Affinda): marketing, not verified.
- FMCSA record retention beyond 371.3, Carmack deadlines (49 U.S.C. 14706, already on the logistics product page).

## Illustrative content

The Ohio 3PL, loads L-48213/L-48219, orders, quantities, remark and thresholds are invented and labeled as such. No Clickmasters client, result or statistic is claimed.
