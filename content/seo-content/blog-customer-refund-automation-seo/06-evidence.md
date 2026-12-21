# Evidence (read 21 Dec 2026, quotes rechecked with curl)

| Fact | Source | Quote |
|---|---|---|
| Refund statuses | https://docs.stripe.com/api/refunds/object | "Status of the refund. This can be pending, requires_action, succeeded, failed, or canceled." |
| Dispute during pending refund | same | "A customer disputed the charge while the refund is pending. In this case, Stripe recommends accepting or challenging the dispute instead of refunding to avoid duplicate reimbursements to the customer." |
| Refunds can fail | https://docs.stripe.com/refunds | "A refund can fail if the customer's bank or card issuer can't process it."; "you need to arrange an alternative way to provide your customer with a refund" |
| Chargeback vs refund | https://docs.stripe.com/disputes/how-disputes-work | "This reversal is called a chargeback and is different from a refund you issue yourself." |
| NetSuite connector records | https://docs.stripe.com/connectors/netsuite/stripe-refunds-netsuite | "the connector creates a credit memo and customer refund to represent the refund"; cash sales "the connector doesn't support" |
| Shopify refund methods and permissions | https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders | "When you refund an order, you can refund to the original payment method, store credit, or both."; permissions listed per refund method |
| Shopify refund API | https://shopify.dev/docs/api/admin-graphql/latest/mutations/refundCreate | "Creates a refund for an order, allowing you to process returns and issue payments back to customers." |
| FTC rule: delay or cancel | https://www.law.cornell.edu/cfr/text/16/435.2 | "an option either to consent to a delay in shipping or to cancel the buyer's order and receive a prompt refund"; 30 days when no time is stated |
| FTC rule: prompt refund | https://www.law.cornell.edu/cfr/text/16/435.1 | "within seven (7) working days" or "within one (1) billing cycle", by payment type |

## Deliberately not used
- Quotes already used by /blog/ecommerce-returns-automation (Shopify refunds irreversible, Stripe 5-10 business days, WooCommerce manual refunds, BigCommerce limitation, Stripe idempotency keys, Shopify duplicate webhooks).
- PayPal user agreement: 403.
- Vendor speed, cost and case-study figures from SERP pages.

## Fictional content (labeled)
Keep-the-item and repeat-claim thresholds, authority limits, the home goods store, mug and jacket orders, amounts and tax.
