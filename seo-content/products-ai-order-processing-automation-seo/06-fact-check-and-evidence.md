# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (30 entries).

## Notes

- help.shopify.com started challenging curl partway through; rows marked [WF] came through a summarising fetch. On the page these are paraphrased, not quoted: address validation, fulfilment holds page, B2B draft orders. Quoted Shopify text (fraud guidance phrases, order editing, capture, statuses, Flow actions, B2B plans and terms, webhooks) came from curl.
- Shopify order statuses are Open / Archived / Canceled; there is no "Closed".
- WooCommerce "On hold" means awaiting payment confirmation, not a review hold; the page says so.
- Azure has no prebuilt purchase order model; Google Document AI has no PO processor. The page says custom extraction.
- AI Builder: new customers cannot buy capacity add-ons and must buy Copilot Credits; seeded credits removed 1 Nov 2026 (not stated on the page).
- FTC rule: refund "within 7 working days", or one billing cycle for credit sales (435.1(b)); records presumption from 435.2(a)(4). The ftc.gov guide came through a summarising fetch and is not quoted.
- UK GDPR: Article 22 replaced by 22A–22D, fully in force 5 Feb 2026 (S.I. 2026/82). Whether an automated order rejection is a "significant decision" is not settled; the page avoids the question by keeping a person in the decision. ICO guidance was blocked.
- CRA s.28(3) says "not more than 30 days"; the page uses that wording.

## Deliberately not used

Shopify order-editing limits (blocked); Shopify Protect eligibility details and the Flow template list (summarising fetch); PCI DSS (summarised, truncated); Amazon handling time (login wall); NetSuite; every statistic in 02.

---

# Appendix A · Vendor research notes


Method: curl -> raw text in `C:/Users/pc/AppData/Local/Temp/claude/s/451142287310/scratchpad/order/raw/<name>.txt` (verbatim).
[WF] = WebFetch fallback after help.shopify.com started returning a Cloudflare "Verifying your connection" challenge to curl. WebFetch output is a model summary: the quoted fragments are what the tool returned as quotes. Re-check against the live page before publishing word-for-word.
Page date: help.shopify.com and shopify.dev show no page date, so "no date shown". Microsoft Learn uses ms.date. WooCommerce uses dateModified. Google uses "Last updated".
No prices are recorded here.

## 1. Shopify order editing

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Shopify | What can be edited | "When you edit an order, you can add or remove products, adjust item quantities, and update shipping fees. You can also apply manual discounts to specific items or to the entire order, and remove existing manual discounts. After you save your changes, if additional payment is required, then you can send the customer an updated invoice. If the order total decreases, then you can issue a refund." | https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders | no date shown (curl: edit.txt) |
| Shopify | Timing | "You can edit orders after they're placed to make adjustments before fulfillment." | same | same |
| Shopify | Sidekick can edit (AI assist, merchant reviews) | "You can ask Sidekick to edit an order: add or remove products, change quantities, or apply a discount. Sidekick makes the changes in the order editor for you to review." | same | same |
| Shopify | Swap = remove + add [WF] | "If you want to swap items, then you need to remove the unwanted item and add a new item." | https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/products | no date shown |
| Shopify | Balance owed -> invoice [WF] | "You need to collect payment by sending an invoice to your customer with a link to the checkout page" | same | same |
| Shopify | Cannot collect more than authorized | "It isn't possible to collect more money than the value that was initially authorized by the customer. If the customer wants to add more items to their cart, then you can edit the order and send an invoice for the difference, or they can place a new order on their own." | https://help.shopify.com/en/manual/fulfillment/managing-orders/payments/capturing-payments | no date shown (capture.txt) |

Limits (cannot edit after fulfilment, payment methods that can't be edited, POS and so on) are NOT VERIFIED. The "Considerations for editing orders" page (/editing-orders/considerations) was blocked by Cloudflare for curl, and the WebFetch fallback was denied by the permission system, so it was not retried.

## 2. Shopify fraud analysis and Shopify Protect

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Shopify | Purpose | "You can use fraud analysis to identify orders that can be fraudulent and review them in your Shopify admin before you fulfill them." | https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/fraud-analysis (curl of /en/manual/orders/fraud-analysis resolved here) | no date shown (fraud.txt) |
| Shopify | Not a guarantee; bank decides | "However, the decision to reverse funds is made by the bank that issued the credit card, not by Shopify. Shopify doesn't cover charge reversals from banks." | same | same |
| Shopify | Plan availability | "Fraud indicators and support for third-party fraud prevention apps are available on the Basic plan or higher." / "Fraud recommendations are available on the Grow plan or higher, or when you use Shopify Payments." | same | same |
| Shopify | Scope | "Fraud analysis works with online credit card orders that Shopify can verify." | same | same |
| Shopify | Orders with no recommendation (incl. B2B, drafts) | "Some orders don't receive a fraud recommendation, including test orders, free orders, orders paid in full with a gift card, Point of Sale orders, B2B orders, subscription renewal orders, draft orders that are completed without a checkout, and draft orders where you collect payment by credit card in your Shopify admin." | same | same |
| Shopify | Risk levels | "For eligible online credit card orders, the fraud recommendation indicates whether an order has a low, medium, or high risk of a chargeback due to fraud. If an order has a medium or high risk, then it's flagged on the Orders page with a warning symbol next to the order number." | same | same |
| Shopify | Recommendation wording (fulfil / investigate / cancel) | "The Order risk evaluation view can include the guidance You can fulfill this order, Confirm with the customer before fulfilling, or Consider canceling this order." | same | same |
| Shopify | Merchant decides | "If an order is at a high risk of fraud, then you can attempt to verify the order, cancel the order, or refund the order." Also: "You can use fraud analysis to decide whether to fulfill an order." | same | same |
| Shopify | Don't decide from one indicator | "Individual indicators and group headings don't represent the order's overall risk level. Review the fraud recommendation instead of deciding whether to fulfill an order from one indicator or the number of indicators." | same | same |
| Shopify | ML basis | "Fraud recommendations are powered by machine learning algorithms that are trained on historical transactions across all Shopify stores." | same | same |
| Shopify | Indicators include AVS/CVV | "Whether the credit card used for the order passes Address Verification System (AVS) checks" / "Whether the customer provided the correct Card Verification Value (CVV) code" | same | same |
| Shopify | Manual capture to allow review | "If you want time to investigate orders before you accept payment for them, then you can set up manual payment captures." | same | same |
| Shopify | Shopify Protect, what it is | "Shopify Protect for Shop Pay (Shopify Protect) offers chargeback protection from fraud for Shopify merchants. This feature is available for free and helps protect eligible orders against fraudulent and unrecognized chargebacks." | https://help.shopify.com/en/manual/payments/shop-pay/shopify-protect | no date shown (protect.txt) |
| Shopify | Protect eligibility [WF] | "Shopify Protect is only available for orders processed through" Shop Pay; "you must be located in the United States"; "Shopify Protect only protects orders that exclusively contain physical items requiring shipping." Summary only: fulfil with valid tracking within 7 days; changing the shipping address after checkout voids coverage; Shop Pay Installments excluded. | https://help.shopify.com/en/manual/payments/shop-pay/shopify-protect/protect-order-with-shopify-protect | no date shown |

Rename note: Shopify Protect has a "Switching from Fraud Protect to Shopify Protect" subpage, so Fraud Protect is the older product.

## 3. Shopify Flow templates and fulfilment holds

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Shopify | Flow actions include tags and holds | "Actions can make changes to your store such as add order tags, remove customer tags, or hold fulfillment orders. Actions can also send emails, send Slack messages, or send HTTP requests to external services." | https://help.shopify.com/en/manual/shopify-flow/reference/actions | no date shown (holdflow.txt) |
| Shopify | Action list (names) | "Add order tags", "Cancel order", "Hold fulfillment order", "Release fulfillment order holds", "Create order risk assessment", "Send internal email", "Send order invoice", "Update order note", "Capture payment" | same | same |
| Shopify | Hold fulfillment action [WF] | Reason: "The reason to hold the fulfillment." Notify merchant: "When selected, sends the merchant a notification that a fulfillment has been placed on hold." The template step "Holds the fulfillment order if risk level is high." | https://help.shopify.com/en/manual/shopify-flow/reference/actions/hold-fulfillment | no date shown |
| Shopify | Fraud templates [WF] | "This workflow cancels high-risk orders and restocks items in the orders." (Cancel and restock high risk orders; the summary says it also tags the order and customer and sends an internal email.) "This workflow captures payment for risk and medium-risk orders, and avoids capturing payment for high-risk orders." | https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/shopify-flow | no date shown |
| Shopify | Flow is free [WF] | "Shopify Flow is a free ecommerce automation platform" | same | same |
| Shopify | Fulfilment hold effect [WF] | "Your inventory can be reserved, but fulfillment is blocked until the hold is released." / "You can manually place and release fulfillment holds or you can use Shopify Flow to automate this process." / reasons "such as when an order is flagged as having a high risk of fraud, when inventory isn't available" | https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/holding-fulfillments | no date shown |
| Shopify | On hold status | "When you or an app marks an order as on hold. ... When a fulfillment is On hold, you can reserve inventory for the order, but you can't fulfill the order until the fulfillment hold is released, and the order fulfillment status changes to Unfulfilled." | https://help.shopify.com/en/manual/fulfillment/managing-orders/order-status | no date shown (status.txt) |
| Shopify | Webhook for holds | "Occurs each time that a hold is added to a fulfillment order." | https://shopify.dev/docs/api/webhooks | no date shown (whtopics.txt) |

Caution: a standalone "tag high-risk orders" or "notify staff" template was not found as a named template in the WF summary. Tagging and internal email do exist as actions.

## 4. Shopify order statuses and payment capture

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Shopify | Status types | "Orders have a variety of statuses such as order status, payment status, fulfillment status, and return status." | https://help.shopify.com/en/manual/fulfillment/managing-orders/order-status | no date shown (status.txt) |
| Shopify | Open / Archived / Canceled | "Orders are either Open or Archived, but can have additional statuses." Open: "The order was placed or created. There is work to do for the order, which can include processing payment, fulfilling, or processing returns." Archived: "The order was manually or automatically archived." | same | same |
| Shopify | Payment statuses | Pending, Authorized, Due, Expiring (a badge, "Expiring isn't a payment status"), Expired, Paid, Refunded, Partially refunded, Partially paid, Voided, Unpaid (a filter) | same | same |
| Shopify | Authorized | "The Authorized status is displayed only if you capture payments manually. It acts as your cue to capture payments before the authorization period expires." | same | same |
| Shopify | Fulfilment statuses | Unfulfilled, In progress, On hold, Scheduled, Partially fulfilled, Fulfilled, Fulfillment not required | same | same |
| Shopify | Default auto capture | "Credit card payments and some additional payment methods are captured automatically by default. If your store is set up to capture payments manually, then you need to complete an extra step to ensure that you get paid." | https://help.shopify.com/en/manual/fulfillment/managing-orders/payments/capturing-payments | no date shown (capture.txt) |
| Shopify | 7-day authorization | "The credit card authorization period for capturing payment varies depending on your payment provider. For example, Shopify Payments provides an authorization period of 7 days for credit card payments. Capture payment within the authorization period, as after the authorization period ends, you might be unable to collect any money for the order." | same | same |
| Shopify | Capture options [WF] | at checkout ("Payment is captured at the time of sale"), "Authorized at checkout and is automatically captured when the entire order is fulfilled", capture per fulfillment (Shopify Plus only), manual | https://help.shopify.com/en/manual/payments/payment-authorization | no date shown |

Wording note: Shopify uses "Archived", not "Closed". There is no "Closed" order status on the current page.

## 5. Shopify address validation

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Shopify | Availability [WF] | "Address validation is available to all merchants on any plan and is always active on your store." | https://help.shopify.com/en/manual/fulfillment/managing-orders/validating-order-address | no date shown |
| Shopify | Admin [WF] | "Address validation occurs automatically for your online orders, and is also triggered when you perform certain actions." | same | same |
| Shopify | Checkout [WF] | "You can activate address validation at checkout to prompt customers to validate their address before their order is placed." | same | same |
| Shopify | Human judgement [WF] | "Use your discretion to determine when to mark a flagged address on an order as valid." | same | same |
| Shopify | Countries [WF] | "The address validation feature is available for shipping addresses in the following countries:" (list not captured) | same | same |

## 6. Shopify B2B

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Shopify | Plan availability | "Shopify B2B is available on the Basic, Grow, Advanced, and Shopify Plus plans. It isn't available on the Starter or Retail plans. The B2B features available to you depend on your plan." | https://help.shopify.com/en/manual/b2b | no date shown (b2b.txt) |
| Shopify | Companies | "To use Shopify B2B, you must set up your B2B customers as companies in your Shopify admin." | same | same |
| Shopify | Payment terms | "Payment terms define how long a company has to pay for an order. You can set payment terms for each company location." / "The available terms are net 7, net 15, net 30, net 45, net 60, and net 90." / "Due on fulfillment" / "Fixed date" (draft orders only) | https://help.shopify.com/en/manual/b2b/checkout-and-orders/payment-terms | no date shown (terms.txt) |
| Shopify | Terms on draft orders | "You can also use payment terms when you create a draft order for a B2B customer." | same | same |
| Shopify | Email/phone B2B orders -> draft orders [WF] | "If a company submits an order with you outside of your Shopify store, such as by email or on the phone" (draft order use case) | https://help.shopify.com/en/manual/b2b/checkout-and-orders/draft-orders | no date shown |
| Shopify | Deposit on drafts Plus-only [WF] | "Deposit requirements for draft orders are available only on the Shopify Plus plan." | same | same |

Note: B2B orders get no Shopify fraud recommendation (see section 2).

## 7. Shopify webhooks

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Shopify | orders/create | "Occurs whenever an order is created." | https://shopify.dev/docs/api/webhooks | no date shown (whtopics.txt) |
| Shopify | Duplicates possible | "Shopify minimizes duplicate deliveries, but your app might receive the same webhook more than once, for example after a network timeout or a retry." | https://shopify.dev/docs/apps/build/webhooks/verify-deliveries (old URL /ignore-duplicates 301-redirects here) | no date shown (dup.txt) |
| Shopify | Idempotency | "Process webhooks using idempotent operations so that receiving the same webhook twice doesn't produce a different outcome." / "If your processing isn't idempotent, use the X-Shopify-Webhook-Id header to detect and skip duplicates" | same | same |
| Shopify | Event-Id | "Each has a different X-Shopify-Webhook-Id but shares the same X-Shopify-Event-Id. Use X-Shopify-Webhook-Id to deduplicate individual deliveries. Use X-Shopify-Event-Id to correlate deliveries that originated from the same merchant action." | same | same |
| Shopify | Retries | "If Shopify receives no response or an error, it retries 8 times over the next 4 hours." | same | same |
| Shopify | Reconciliation | "A common practice is to also build a reconciliation job that periodically retrieves data you might have missed using Shopify APIs." | same | same |
| Shopify | No ordering guarantee | "Shopify doesn't guarantee ordering within a topic, or across different topics for the same resource." | https://shopify.dev/docs/apps/build/webhooks (old /best-practices 301-redirects here) | no date shown (whbest.txt) |

## 8. WooCommerce

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| WooCommerce | Draft | "Draft orders are temporary checkout records used by the block-based checkout before an order is submitted." | https://woocommerce.com/document/managing-orders/order-statuses/ | modified 2026-11-27 |
| WooCommerce | Pending payment | "The order has been received, but no payment has been made. Pending payment orders are generally awaiting customer action." | same | same |
| WooCommerce | Processing | "Payment has been received (paid), and the stock has been reduced. The order is awaiting fulfillment." | same | same |
| WooCommerce | Completed | "The order has been fulfilled and is complete." | same | same |
| WooCommerce | On hold | "The order is awaiting payment confirmation. Stock is reduced, but you need to confirm payment." | same | same |
| WooCommerce | Failed | "The customer's payment failed or was declined, and no payment has been successfully made." | same | same |
| WooCommerce | Cancelled | "The order was cancelled by an admin or the customer." | same | same |
| WooCommerce | Refunded | "An admin or shop manager has fully refunded the order's value after payment." | same | same |
| WooCommerce | HPOS default | "HPOS is enabled by default for new installations from WooCommerce 8.2 onward." | https://woocommerce.com/document/high-performance-order-storage/ | modified 2026-11-05 |

Note: "On hold" in WooCommerce means waiting for payment confirmation. It is not a fraud or fulfilment hold, so don't treat it as the same thing as a Shopify fulfilment hold.

## 9. Email/PDF intake and ERP tools

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Microsoft (Business Central) | Sales Order Agent exists | "Sales Order Agent helps you automate the process of capturing information for sales orders. The agent uses AI to analyze customer requests received via email and locates the customer in Business Central." | https://learn.microsoft.com/en-us/dynamics365/business-central/sales-order-agent | ms.date 2026-11-16 |
| Microsoft | Status: GA | "Sales Order Agent is listed under Generally available." | https://learn.microsoft.com/en-us/dynamics365/business-central/sales-order-agent-setup | ms.date 2026-11-16 |
| Microsoft | PDF attachments | "The agent reads order details directly from supported PDF, PNG, and JPG attachments." | sales-order-agent (above) | 2026-11-16 |
| Microsoft | Human review | "The agent always involves designated Business Central users to review and approve all outgoing messages before it sends them to customers." | same | same |
| Microsoft | Quote first | "The agent always creates a sales quote as the first step, even when the customer asks for an order." | same | same |
| Microsoft | Billing basis | "Sales Order Agent uses Copilot Credits for AI interactions, which incur charges based on interaction complexity." | same | same |
| Microsoft | Languages | "The agent is validated and supported in the following languages: Danish, English, ... and Spanish." | sales-order-agent-setup | 2026-11-16 |
| Microsoft (AI Builder) | Invoice model includes PO ref | "The invoice processing prebuilt AI model extracts key invoice data to help automate the processing of invoices." Output field: "PurchaseOrder — A purchase order reference number" | https://learn.microsoft.com/en-us/ai-builder/prebuilt-invoice-processing | ms.date 2026-01-14 |
| Microsoft (AI Builder) | Credit change | "On November 1, 2025, there are major changes to AI Builder licensing. Starting on this date, AI Builder features in Power Apps and Power Automate can consume both AI Builder credits, or Copilot Credits if there are no available AI Builder credits." | https://learn.microsoft.com/en-us/ai-builder/administer-licensing | ms.date 2026-09-08 |
| Microsoft (AI Builder) | Add-on sales ended; seeded credits removed | "New customers can't purchase AI Builder capacity add-on anymore, and must purchase Copilot Credits." / "Seeded credits will be removed on November 1, 2026." | https://learn.microsoft.com/en-us/ai-builder/credit-management | ms.date 2026-10-08 |
| Microsoft (Azure) | Rename and no prebuilt PO model | Product is now "Azure Document Intelligence in Foundry Tools". Prebuilt list has prebuilt-invoice and prebuilt-receipt but no purchase order model. "The custom extraction model comes in two types: custom template and custom neural. ... You need only five examples of the same form or document type to get started." | https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/model-overview | ms.date 2026-06-05 |
| Microsoft (Azure) | Invoice model | "The invoice model automates the processing of invoices to extract the customer name, billing address, due date, amount due, line items, and other key data." | same | same |
| Google | Document AI Invoice Parser | "Extract text and values from invoices such as invoice number, supplier name, invoice amount, tax amount, invoice date, due date." (extracted fields include purchase_order). Custom Extractor: "Extract fields from documents using generative AI or custom models" | https://cloud.google.com/document-ai/docs/processors-list | Last updated 2026-12-08 |

## 10. Amazon

NOT VERIFIED. The Seller Central help page (G201820050) returned only navigation, with no handling-time or ship-by text.

## NOT VERIFIED list

1. Shopify order-editing limits (fulfilled items, payment methods or orders that can't be edited, POS). The considerations page was blocked (Cloudflare to curl; WebFetch denied by the permission system, not retried).
2. A named Shopify Flow template that only tags high-risk orders or notifies staff. Only the actions (Add order tags, Send internal email) and the cancel/hold/capture templates are confirmed, all via [WF].
3. Exact verbatim wording of all [WF] rows (Shopify Protect eligibility, address validation, holds, B2B drafts, Flow templates, capture options). These are summarised fetches.
4. Shopify address-validation country list (not captured).
5. Amazon handling time / ship-by date (Seller Central help not fetchable).
6. Azure prebuilt purchase-order model: none found on model-overview (2026-06-05). Say "custom extraction model", not "prebuilt PO model".
7. Google Document AI dedicated purchase-order processor: none in the processors list. Use Custom Extractor.
8. NetSuite email/PDF sales-order intake: not checked (docs URL returned a stub).
9. Power Automate/AI Builder dedicated "purchase order" prebuilt model: not found. Only the invoice model and custom document processing. The AI Builder document-processing-overview URL returned 404.

---

# Appendix B · Rules research notes


All fetched 2026-12-10. Raw text: `C:/Users/pc/AppData/Local/Temp/claude/s/451142287310/scratchpad/order/raw/legal_*.txt`. [WF] = WebFetch fallback (curl blocked); WebFetch quotes pass through a summariser, so re-check wording before quoting on-page.

## 1. US — FTC Mail, Internet, or Telephone Order Merchandise Rule (16 CFR Part 435)

| Point | Verbatim | Source |
|---|---|---|
| Ship by stated time / 30 days | "(a)(1) To solicit any order ... unless, at the time of the solicitation, the seller has a reasonable basis to expect that it will be able to ship any ordered merchandise to the buyer: (i) Within that time clearly and conspicuously stated in any such solicitation; or (ii) If no time is clearly and conspicuously stated, within thirty (30) days after receipt of a properly completed order from the buyer." (50 days if buyer applies for credit from the seller at order time) | https://www.law.cornell.edu/cfr/text/16/435.2 |
| Same, FTC guidance [WF] | "If you make no shipment statement, you must have a reasonable basis for believing that you can ship within 30 days." | https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule (page notes "Edited January 2025") |
| Delay option notice | "(b)(1) Where a seller is unable to ship merchandise within the applicable time ... to fail to offer to the buyer, clearly and conspicuously and without prior demand, an option either to consent to a delay in shipping or to cancel the buyer`s order and receive a prompt refund. Said offer shall be made within a reasonable time after the seller first becomes aware of its inability to ship ..., but in no event later than said applicable time." | 16 CFR 435.2(b)(1), law.cornell.edu |
| Delay notice, FTC guidance [WF] | "If you decide you can ship the order later, you must seek the customer's consent to the delay." | ftc.gov guide |
| Seller may cancel | "(b)(4) Nothing in paragraph (b) ... shall prevent a seller, where it is unable to make shipment ..., from deciding to consider the order cancelled and providing the buyer with notice of said decision within a reasonable time after it becomes aware of said inability to ship, together with a prompt refund." | 16 CFR 435.2(b)(4) |
| Must cancel + refund | "(c) To fail to deem an order cancelled and to make a prompt refund to the buyer whenever: ... (4) The seller has notified the buyer of its inability to make shipment and has indicated its decision not to ship the merchandise; (5) The seller fails to offer the option prescribed in paragraph (b)(1) ... and has not shipped the merchandise within the applicable time" | 16 CFR 435.2(c) |
| Can't ship, FTC guidance [WF] | "If you decide that you cannot, you must promptly cancel the order and make a full refund." | ftc.gov guide |
| Refund deadline (non-credit) | "Prompt refund shall mean: (1) ... a refund sent by any means at least as fast and reliable as first class mail within seven (7) working days of the date on which the buyer's right to refund vests under the provisions of this part." | https://www.law.cornell.edu/cfr/text/16/435.1 (435.1(b)(1)) |
| Refund deadline (seller credit) | "(2) Where a refund is made pursuant to paragraph (d)(2)(i) ..., a refund sent by any means at least as fast and reliable as first class mail within one (1) billing cycle from the date on which the buyer's right to refund vests" | 16 CFR 435.1(b)(2) |
| Guidance wording [WF] | "you must refund the correct amount within seven working days after the order is cancelled." / "notify the customer that the account will not be charged within one billing cycle after the order is cancelled." | ftc.gov guide |
| Records presumption (useful for automation) | "(a)(4) ... the failure of a respondent-seller to have records or other documentary proof establishing its use of systems and procedures which assure the shipment of merchandise in the ordinary course of business within any applicable time ... will create a rebuttable presumption that the seller lacked a reasonable basis" | 16 CFR 435.2(a)(4) |

Note: the delay-consent mechanics differ by length of delay — revised date 30 days or less: silence = consent (435.2(b)(1)(ii)); more than 30 days or indefinite: order auto-cancelled unless shipped within 30 days or buyer expressly consents (435.2(b)(1)(iii)).

## 2. UK — Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013 (SI 2013/3134)

| Reg | Verbatim | Source |
|---|---|---|
| 16(1) | "In the case of a distance contract the trader must give the consumer confirmation of the contract on a durable medium." | https://www.legislation.gov.uk/uksi/2013/3134/regulation/16 |
| 16(4) | "The confirmation must be provided within a reasonable time after the conclusion of the contract, but in any event— (a) not later than the time of delivery of any goods supplied under the contract, and (b) before performance begins of any service supplied under the contract." | same |
| 29(1) | "The consumer may cancel a distance or off-premises contract at any time in the cancellation period without giving any reason, and without incurring any liability except under these provisions—" | https://www.legislation.gov.uk/uksi/2013/3134/regulation/29 |
| 30(3) (goods) | "If the contract is a sales contract and none of paragraphs (4) to (6) applies, the cancellation period ends at the end of 14 days after the day on which the goods come into the physical possession of— (a) the consumer, or (b) a person, other than the carrier, identified by the consumer to take possession of them." | https://www.legislation.gov.uk/uksi/2013/3134/regulation/30 |
| 30(4) (split delivery) | "... ends at the end of 14 days after the day on which the last of the goods come into the physical possession of—" | same |
| 30(2) (services / non-tangible digital) | "the cancellation period ends at the end of 14 days after the day on which the contract is entered into." | same |
| 34(4) | "Reimbursement must be without undue delay, and in any event not later than the time specified in paragraph (5) or (6)." | https://www.legislation.gov.uk/uksi/2013/3134/regulation/34 |
| 34(5) | "If the contract is a sales contract and the trader has not offered to collect the goods, the time is the end of 14 days after— (a) the day on which the trader receives the goods back, or (b) if earlier, the day on which the consumer supplies evidence of having sent the goods back." | same |
| 34(6) | "Otherwise, the time is the end of 14 days after the day on which the trader is informed of the consumer's decision to withdraw the offer or cancel the contract, in accordance with regulation [32]." | same (32 substituted by SI 2015/1629) |
| 34(7)-(8) | "The trader must make the reimbursement using the same means of payment as the consumer used for the initial transaction, unless the consumer has expressly agreed otherwise." / "The trader must not impose any fee on the consumer in respect of the reimbursement." | same |

Caution for copy: the 14-day cancellation period for goods runs from **delivery**, not from the contract (reg 30(3)); "refund within 14 days" is a long-stop after goods come back / evidence of return (reg 34(5)), not 14 days from cancellation, for goods the trader has not offered to collect.

## 3. UK — Consumer Rights Act 2015 s.28 (delivery of goods)

| Subsection | Verbatim | Source |
|---|---|---|
| 28(3) | "Unless there is an agreed time or period, the contract is to be treated as including a term that the trader must deliver the goods— (a) without undue delay, and (b) in any event, not more than 30 days after the day on which the contract is entered into." | https://www.legislation.gov.uk/ukpga/2015/15/section/28 |
| 28(6) | consumer "may treat the contract as at an end" if the trader refused to deliver, or timely delivery was essential / stated as essential before contract | same |
| 28(7) | "In any other circumstances, the consumer may specify a period that is appropriate in the circumstances and require the trader to deliver the goods before the end of that period." | same |
| 28(9) | "If the consumer treats the contract as at an end under subsection (6) or (8), the trader must without undue delay reimburse all payments made under the contract." | same |
| In force | "S. 28 in force at 1.10.2015 by S.I. 2015/1630" | same |

Note: wording is "not more than 30 days", not "not later than".

## 4. UK GDPR — automated decisions (Article 22 replaced by Articles 22A–22D)

| Point | Verbatim | Source |
|---|---|---|
| Status of old Art 22 | Article 22 now shows ". . ." (repealed). Annotation: "Ch. 3 Section 4A substituted for Art. 22 (19.6.2025 for specified purposes, 5.2.2026 in so far as not already in force) by Data (Use and Access) Act 2025 (c. 18), ss. 80(1), 142(1)(2)(h); S.I. 2026/82, reg. 2(j) (with reg. 5)" | https://www.legislation.gov.uk/eur/2016/679/article/22 |
| Commencement | "The following provisions of the 2025 Act, so far as not already in force, come into force on 5th February 2026— ... (j) section 80 (automated decision-making);" — The Data (Use and Access) Act 2025 (Commencement No. 6 and Transitional and Saving Provisions) Regulations 2026 | https://www.legislation.gov.uk/uksi/2026/82/regulation/2 |
| 22A(1) | "(a) a decision is based solely on automated processing if there is no meaningful human involvement in the taking of the decision, and (b) a decision is a significant decision, in relation to a data subject, if— (i) it produces a legal effect for the data subject, or (ii) it has a similarly significant effect for the data subject." | https://www.legislation.gov.uk/eur/2016/679/article/22A |
| 22A(2) | "When considering whether there is meaningful human involvement in the taking of a decision, a person must consider, among other things, the extent to which the decision is reached by means of profiling." | same |
| 22B (restrictions now limited) | "(1) A significant decision based entirely or partly on processing described in Article 9(1) (processing of special categories of personal data) may not be taken based solely on automated processing, unless one of the following conditions is met." ... "(4) A significant decision may not be taken based solely on automated processing if the processing ... is carried out entirely or partly in reliance on Article 6(1)(ea)." | https://www.legislation.gov.uk/eur/2016/679/article/22B |
| 22C(2) safeguards | "The safeguards must consist of or include measures which— (a) provide the data subject with information about decisions ...; (b) enable the data subject to make representations about such decisions; (c) enable the data subject to obtain human intervention on the part of the controller in relation to such decisions; (d) enable the data subject to contest such decisions." | https://www.legislation.gov.uk/eur/2016/679/article/22C |
| 22D | Secretary of State may by regulations say when there is / is not "meaningful human involvement" and which decisions have a "similarly significant effect" | https://www.legislation.gov.uk/eur/2016/679/article/22D |
| Recital 71 (retained UK GDPR text) | "...such as automatic refusal of an online credit application or e-recruiting practices without any human intervention." ... "decision-making based on such processing, including profiling, should be allowed where expressly authorised by ... law ..., including for fraud and tax-evasion monitoring and prevention purposes" | https://www.legislation.gov.uk/eur/2016/679/introduction |

Practical reading (my analysis, not a quote): since 5 Feb 2026, solely automated significant decisions (e.g. auto-rejecting an order on a fraud score, if that is "significant") are no longer generally prohibited for ordinary personal data; the Art 22C safeguards (information, representations, human intervention, contest) apply. Whether an automated fraud check or order rejection is a "significant decision" is not settled by the statute; no Art 22D regulations were checked.

## 5. PCI DSS (one line)

| Point | Verbatim | Source |
|---|---|---|
| SAD not stored after auth [WF] | Card verification codes are sensitive authentication data "which, in accordance with PCI DSS Requirement 3, cannot be stored after authorization" (FAQ 1280) | https://www.pcisecuritystandards.org/faq/articles/Frequently_Asked_Question/Can-card-verification-codes-values-be-stored-for-card-on-file-or-recurring-transactions/ |

## 6. US chargebacks / Reg E / Reg Z — skipped as instructed.

## 7. UK — Electronic Commerce (EC Directive) Regulations 2002 (SI 2002/2013) reg 11

| Reg | Verbatim | Source |
|---|---|---|
| 11(1) | "Unless parties who are not consumers have agreed otherwise, where the recipient of the service places his order through technological means, a service provider shall– (a) acknowledge receipt of the order to the recipient of the service without undue delay and by electronic means; and (b) make available to the recipient of the service appropriate, effective and accessible technical means allowing him to identify and correct input errors prior to the placing of the order." | https://www.legislation.gov.uk/uksi/2002/2013/regulation/11 |
| 11(2)(a) | "the order and the acknowledgement of receipt will be deemed to be received when the parties to whom they are addressed are able to access them" | same |
| 11(3) | "The requirements of paragraph (1) above shall not apply to contracts concluded exclusively by exchange of electronic mail or by equivalent individual communications." | same |

## NOT VERIFIED

- **ICO guidance on automated fraud checks / order rejection**: ico.org.uk returned a Cloudflare challenge to curl and HTTP 403 to WebFetch (two URLs tried). No ICO wording verified; nothing on whether the ICO treats fraud-based order rejection as a "significant decision", or on the status of ICO ADM guidance after DUAA.
- **Art 22D regulations**: not checked whether any regulations defining "meaningful human involvement" or "similarly significant effect" have been made by Dec 2026.
- **ftc.gov and PCI wording** came via WebFetch [WF] (summariser output, PCI second sentence truncated); the 16 CFR text from law.cornell.edu is the verbatim anchor. eCFR API URL tried returned 404.
- PCI DSS standard text itself (Req 3.3.1) not fetched; only the FAQ.
