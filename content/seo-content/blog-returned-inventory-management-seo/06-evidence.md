# 06 - Evidence used (re-checked with curl on 21 Dec 2026, exact text)

| Claim | Source | Exact text |
|---|---|---|
| Quantity names per item and location | Shopify Dev, manage quantities and states | (incoming, onHand, available, committed) |
| Take unsellable stock out of sale with bins | same | "To take stock out of sale, such as damaged stock, move it to a bin that isn't for sale." |
| Old state names deprecated | Shopify Dev, migrate to bins | "Shopify has deprecated adjusting damaged, quality_control, ..." ; "two not-for-sale bins for damaged stock, one at the returns desk and one in the stockroom" |
| Restock on refund is on by default | Shopify Help, refunding orders | "This option is selected by default" |
| Restock location chosen on return | Shopify Help, processing returns | "choose a location where you want to restock your return item" |
| Processing-required disposition | Shopify Dev, ReverseFulfillmentOrderDispositionType | "An item that requires further processing before being restocked or discarded." |
| Missed webhooks need reconciliation jobs | Shopify Dev, webhooks | "For redundancy, use reconciliation jobs to periodically fetch data from Shopify" |
| WooCommerce restock checkbox | WooCommerce, refunds | "Restock refunded items" |
| Refunds can fail | Stripe, refunds | "a closed bank account or a problem with the card can cause a refund to fail" |
| ERP return documents | Microsoft Learn, Business Central sales returns | "A sales return order automatically issues the related sales credit memo ..." ; "In this way, you can maintain accurate inventory valuation." |
| Right of return accounting | FASB ASU 2014-09 (ASC 606-10-55-22 to 55-29), PDF | "A refund liability" ; "An asset (and corresponding adjustment to cost of sales) for its right to recover products from customers on settling the refund liability." |
| Regulated goods quarantine | eCFR 21 CFR 211.204 (checked via the eCFR API; the page itself shows a bot check to curl) | "Returned drug products shall be identified as such and held." |

## Not used
- QuickBooks Online specifics: the help page couldn't be fetched. QuickBooks is named in the example only as part of the store's stack.
- IFRS 15: EUR-Lex returned a bot check.
- "After a disposition is made, your app can't update the disposition": reported by the SERP agent but not re-verified, so it wasn't used.
- No vendor statistics, return rates or savings figures.
- The apparel store example is hypothetical and labeled as such.
