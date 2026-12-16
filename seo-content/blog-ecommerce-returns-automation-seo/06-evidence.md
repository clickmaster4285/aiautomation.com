# 06 Evidence: Ecommerce returns automation

Collected 2026-12-16. Workflow covered: request -> order lookup -> eligibility -> approval/RMA -> label/tracking -> receipt and inspection -> refund/exchange/store credit -> system updates -> notification -> closed record.

How quotes were captured:
- **Verbatim (full text)**: page text downloaded with `curl` (legislation.gov.uk XML, OWASP HTML, NIST and NRF PDFs via `pdftotext`, WA AG HTML) or returned in full by the fetch tool (Stripe docs). Safe to quote as written.
- **Short exact quotes (as returned)**: the fetch tool returned short quoted sentences but not the full page (Shopify Help Center, shopify.dev, WooCommerce, BigCommerce, GOV.UK, Citizens Advice, FTC). Treat as exact but re-check wording on the live page before publishing.
- **PARAPHRASE ONLY**: the tool summarised; do not put in quotation marks.

General rule for the article: every platform behaviour below depends on the **platform, plan, app/extension, payment gateway and configuration**. Write "in Shopify, when self-serve returns are turned on..." and never "ecommerce platforms do X". Every legal point depends on **jurisdiction**; this is not legal advice.

---

## 1. Shopify Help Center (help.shopify.com)

No page on the Shopify Help Center showed a published or updated date.

### 1a. Returns overview
- URL: https://help.shopify.com/en/manual/fulfillment/managing-orders/returns
- Status: loaded; short exact quotes (as returned)

Quotes:
1. "You can manage returns and exchanges from the Orders page in your Shopify admin."
2. (Return, defined) "Receive an item back from a customer, with optional return shipping labels and tracking."
3. (Refund, defined) "Send the full or partial payment amount back to a customer."
4. (Exchange, defined) "Send a customer an alternative item as part of the return, such as a different size or color."
5. (Self-serve) "Customers can request to return fulfilled items, including items that are still on their way"

Safe to use as: Shopify's own split of return / refund / exchange as separate steps; refunds can be issued "after inspecting the returned items".

### 1b. Creating returns and exchanges
- URL: https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns
- Status: loaded; short exact quotes (as returned)

Quotes:
1. "Select Create a return label in Shopify to create a return shipping label for your customer."
2. (Label condition, shortened by tool) "This option is available only if you have a location in the same country as your customer's shipping address"
3. "Select Upload a return label to upload an existing return shipping label for your customer."
4. "Select No shipping required to create a return without any return shipping information."
5. "You can also enter a Tracking number and Shipping carrier." (upload option)
6. "Return reasons that you can choose from vary based on the product category."
7. "Exchange items inventory isn't reserved until you process the return."
8. "The restocking fee can be edited by return or by item, but the return shipping fee can be edited only by return."
9. (Plan dependency, sentence continues on page) "If you're on the Shopify Plus plan, then you can activate the exchanges feature using the feature test drive."
10. "To create returns, you need to be the store owner or have the Return permission."

Safe to use as: label options (Shopify label / uploaded label / no shipping); Shopify-created return labels have a same-country location condition; exchange stock is not reserved at return creation; permissions gate return creation. **Exchange availability has a plan/feature-test-drive note: check current wording before describing exchange availability by plan.**

### 1c. Processing and managing returns
- URL: https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/processing-returns
- Status: loaded; mostly **PARAPHRASE ONLY**, with these short exact quotes:

Quotes:
1. "After you receive and inspect your return items, you need to process your return."
2. "You can't remove items that have already been refunded or restocked from a return."
3. "After you cancel a return, you can't reopen it, but you can create a new return."
4. "The return closes automatically when every item is processed and every return item is restocked."

Paraphrase (do not quote): returns can be processed in parts or all at once; the return shipping fee applies the first time the return is processed; refunds can be issued while processing or later; refunds can go to the original payment, store credit or both, and store credit can have an expiry date; exchange items awaiting payment are put on hold; a return can be cancelled only if it is open, not refunded/restocked, has no return label, and its fulfillment isn't cancelled. The page refers to "Return in progress" and "Return closed" cards.

Safe to use as: receipt and inspection come before processing; "closed" is reached automatically once every item is processed/restocked; a cancelled return cannot be reopened.

### 1d. Self-serve returns and cancellations (overview, setup, management)
- URLs:
  - https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns
  - https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/setup
  - https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/management
- Status: loaded; short exact quotes (as returned)

Quotes:
1. (Overview) "You can approve or decline the request based on your policies."
2. (Overview) "When a customer submits a request, you receive a notification"
3. (Setup) "Customers can't submit requests from legacy customer accounts, but this link takes them to the new version, where they can."
4. (Setup, market scope) "On other plans, you can activate self-serve returns and cancellations only for all markets."
5. (Setup) "Self-serve returns and cancellations work with all orders, including B2B orders."
6. (Setup) "If your return rules are turned off when an item is purchased, then customers can request a return for that item with no time limit."
7. (Setup) "If you provide a return shipping label, then customers receive a return approval email and another email that contains a return shipping label."
8. (Management) "When a customer submits a return or cancellation request, you receive an email to review the request."
9. (Management) "You can approve or decline the request in your Shopify admin."
10. (Management) "A return request is displayed within the order on a Return requested card."
11. (Management) "A decline reason isn't displayed to your customer and is for internal use only."
12. (Management) "After you decline the return request, your customer receives an email with the decline message."

Safe to use as: Shopify's native self-serve flow is **request -> merchant approves or declines**; requires new customer accounts; decline reasons are internal. **No Help Center page found documenting automatic approval of self-serve return requests** (searched; none found). Market scope differs by plan (sentence 4 implies some plans can limit by market; exact plan names not captured; do not name them).

### 1e. Return and cancellation rules
- URL: https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/return-rules
- Status: loaded; short exact quotes (as returned)

Quotes:
1. "Select a preset return window, or enter a custom number of days."
2. "Your customers can't submit return or cancellation requests for final sale items."
3. "Choose whether you want to charge a restocking fee that is a percentage of the return."
4. "The return shipping fee is displayed when you create a return."
5. "Return rules apply to all orders, including orders from Shopify B2B."

Supporting (search-result excerpt from Shopify help, not fetched as page text; paraphrase only): return rules still apply when returns are processed manually even if self-serve returns are off.

Safe to use as: return window, final sale, restocking fee (percentage) and return shipping fee are configurable rule inputs the eligibility step can read.

### 1f. Refunding orders
- URL: https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders
- Status: loaded; short exact quotes (as returned)

Quotes:
1. "When you refund an order, you can refund to the original payment method, store credit, or both."
2. "If you issue a refund to store credit, then you can optionally set an expiration date for the store credit."
3. "You can't cancel or reverse a refund after you initiate a refund from your Shopify admin."
4. "You can refund shipping fees for an order."
5. "If there's no payment to refund for an order, then you can restock the items without creating a return or a refund."

Paraphrase: additional partial refunds are allowed up to the original order amount; per-payment-method limits apply; the page gives no customer-side refund timing in days.

Safe to use as: the strongest platform statement for "refund is the irreversible step, so gate it". Store credit is an option alongside original payment.

### 1g. Shopify Flow return triggers
- URLs:
  - https://help.shopify.com/en/manual/shopify-flow/reference/triggers/return-requested
  - https://help.shopify.com/en/manual/shopify-flow/reference/triggers/return-approved
  - Changelog: https://changelog.shopify.com/posts/flow-new-triggers-action-and-templates-for-managing-returns (dated August 16, 2024)
- Status: loaded; short exact quotes (as returned)

Quotes:
1. "The Return requested trigger starts a workflow when a return is requested by a customer using self-serve returns."
2. "The Return approved trigger starts a workflow when a previously open return is approved."
3. (Return approved, testing note; fragment) "which will automatically mark the return as approved" (refers to creating a return in the admin for a fulfilled order)
4. (Changelog) "Flow now has more tools for workflows that manage orders involving returns."
5. (Changelog) "A new Cancel return action can help manage returns, such as when buyers do not send products back."
6. Changelog trigger list: Refund created, Return approved, Return cancelled, Return closed, Return declined, Return reopened, Return requested. Action: Cancel return.

Safe to use as: Shopify Flow can start workflows on return lifecycle events; "Return requested" only fires for customer self-serve requests (a community thread also reports it doesn't fire for admin-created returns; community, not official). Admin-created returns are marked approved.

---

## 2. Shopify developer docs (shopify.dev, Admin GraphQL API 2026-10)

### 2a. ReturnStatus enum
- URL: https://shopify.dev/docs/api/admin-graphql/latest/enums/ReturnStatus
- Version shown: 2026-10. Status: loaded, verbatim values

Quotes:
- CANCELED: "The return has been canceled."
- CLOSED: "The return has been completed."
- DECLINED: "The return was declined."
- OPEN: "The return is in progress."
- REQUESTED: "The return was requested."

Note the API spelling **CANCELED** (one L), while the Flow trigger is "Return cancelled".

### 2b. Return object
- URL: https://shopify.dev/docs/api/admin-graphql/latest/objects/Return
- Status: loaded; exact quotes in segments (as returned)
- Quotes: "The `Return` object represents the intent of a buyer to ship one or more items from an order back to a merchant" ... "or a third-party fulfillment location." / "A return is associated with an order and can include multiple return line items." / "Each return has a status, which indicates the state of the return." / fields: `requestApprovedAt` "The date and time when the return was approved."; `closedAt` "The date and time when the return was closed."; `decline` "Additional information about the declined return."; `reverseFulfillmentOrders` "The list of reverse fulfillment orders for the return."
- Safe to use as: timestamps exist for approval and close (audit trail fields).

### 2c. ReverseFulfillmentOrderDispositionType enum
- URL: https://shopify.dev/docs/api/admin-graphql/latest/enums/ReverseFulfillmentOrderDispositionType
- Status: loaded, verbatim values
- MISSING: "An item that was expected but absent." / NOT_RESTOCKED: "An item that wasn't restocked." / PROCESSING_REQUIRED: "An item that requires further processing before being restocked or discarded." / RESTOCKED: "An item that was restocked."
- Safe to use as: inspection outcomes map to explicit dispositions, including MISSING (useful for empty-box / short-return cases).

### 2d. Webhook topics (returns-related)
- URL: https://shopify.dev/docs/api/webhooks/latest (page is ~318k characters; read in parts)
- Status: topic names confirmed from the page's sample-payload section; **topic descriptions not captured**
- Topics seen: `refunds/create`, `returns/approve`, `returns/cancel`, `returns/close`, `returns/decline`, `returns/reopen`, `returns/request`, `returns/update`, `reverse_fulfillment_orders/dispose`
- Safe to use as: topic names only. Do not attribute descriptions.

### 2e. Webhook best practices and duplicates
- URLs: https://shopify.dev/docs/apps/build/webhooks/best-practices ; https://shopify.dev/docs/apps/build/webhooks/ignore-duplicates
- Status: loaded; short exact quotes (as returned)

Quotes:
1. "Shopify doesn't guarantee ordering within a topic, or across different topics for the same resource."
2. "Webhook delivery isn't always guaranteed."
3. (fragment) "use reconciliation jobs to periodically fetch data from Shopify"
4. "Shopify minimizes duplicate deliveries, but your app might receive the same webhook more than once"
5. "For classic webhooks, retries keep the same `X-Shopify-Webhook-Id`, even when their HTTP signatures change."
6. "Process webhooks using idempotent operations so that receiving the same webhook twice doesn't produce a different outcome."
7. (multiple subscriptions) "Each has a different `X-Shopify-Webhook-Id` but shares the same `X-Shopify-Event-Id`."
8. Best-practices page says to "Verify HMAC signatures" (header `X-Shopify-Hmac-Sha256`).

Safe to use as: duplicates, out-of-order delivery and missed deliveries are documented; dedupe on webhook ID, make the refund step idempotent, verify HMAC, and run reconciliation.

---

## 3. WooCommerce (woocommerce.com)

### 3a. WooCommerce Refunds
- URL: https://woocommerce.com/document/woocommerce-refunds/
- Date: none shown (footer copyright 2026 only)
- Status: loaded; short exact quotes (as returned)

Quotes:
1. (Automatic) "the customer is refunded their money via the same payment method used to pay for the order"
2. "Manual refunds **do not** refund the customer via the payment gateway."
3. "To process automatic refunds, your customer must have paid via a compatible payment gateway."
4. "you have the option to restock products by ticking the Restock refunded items box"

Paraphrase: manual refunds mark the order refunded in WooCommerce; the merchant must return money separately; cash on delivery and check payments need manual refunds; the page does not list supported gateways.

Safe to use as: in WooCommerce a "refund" record and actual money movement are separate unless the gateway supports automatic refunds. This page covers refunds only, no returns/RMA workflow.

### 3b. Returns and Warranty Requests (extension)
- URL: https://woocommerce.com/document/warranty-and-returns/ (product listing: https://woocommerce.com/products/warranty-requests/)
- Date: none shown
- Status: loaded; short exact quotes (as returned)
- Quotes: "Returns are a necessary part of most businesses, and now they can be easily managed." / "you may choose to define a Return Materials Authorization, or RMA, that the user must provide when shipping the product back to you."
- Paraphrase: a separate Woo Marketplace extension installed as a plugin; requests move through store-defined statuses; "Returned" completes a request. Price seen only in search snippets ($99 base): **not verified on page; do not state price.**
- Safe to use as: RMA handling in WooCommerce is documented via a Marketplace extension. **Do not claim "WooCommerce core has no returns feature"**; no official page states that explicitly. Say "WooCommerce's refund docs cover refunds; RMA-style returns are documented through an extension".

---

## 4. BigCommerce (support.bigcommerce.com)

### 4a. Processing Refunds
- URL: https://support.bigcommerce.com/articles/en_US/Public/Processing-Refunds
- Dates: Last Review Date 5/2/2025; Last Maintenance Review Date 4/23/2024
- Status: loaded; short exact quotes (as returned)

Quotes:
1. "To issue refunds, you must have the Manage Orders and Refund Orders permissions enabled on your user account."
2. "By refunding specific line items, you perform a partial refund on the order."
3. "Transactions must be captured before refunding."
4. "Note that if you perform a refund back to a debit or credit card, it may take an additional 3-10 business days" (sentence continues on page)
5. "Store credit will only appear as a refund method on orders from customers with storefront accounts."
6. (fragment) "If your payment gateway does not support processing refunds in the BigCommerce control panel" (merchant then refunds in the gateway and updates the order manually)
7. "it is not possible to change the status and re-process a refund once it has been completed in BigCommerce."
8. (restocking fee) "you can deduct your restocking fee from the total amount to refund to the customer."
9. (Limitations) "Refunding items via return request is not supported."

### 4b. Processing Returns
- URL: https://support.bigcommerce.com/articles/en_US/Knowledge/Processing-Returns
- Dates: Last Review Date 5/2/2025; Last Maintenance Review Date 1/9/2024
- Status: loaded; short exact quotes (as returned)

Quotes:
1. "Once returns are enabled, customers will be able to submit return requests from their storefront account area."
2. (fragment) BigCommerce "does not generate return labels from the control panel"
3. "Return requests are not able to be submitted for orders that have already been refunded"
4. "Enabling Allow Store Credits will give your staff the ability to issue store credit for returned items."

Paraphrase: enabled under Settings > Returns; statuses include Pending, Received, Return Authorized, Item(s) Repaired, Item(s) Refunded, Request Rejected, Cancelled; partially refunded and unfulfilled orders are also excluded.

Safe to use as: BigCommerce has a native return-request feature, but labels need a third-party app and refunds are a separate step from the return request.

---

## 5. Stripe (docs.stripe.com)

### 5a. Refund and cancel payments
- URL: https://docs.stripe.com/refunds
- Date: none shown
- Status: loaded, verbatim (full text returned)

Quotes:
1. "Your customer sees the refund as a credit approximately 5-10 business days later, depending upon the bank."
2. "You can issue more than one refund against a charge, but you can't refund a total greater than the original charge amount."
3. "You can also refund only part of a PaymentIntent by specifying an amount."
4. "Refunds can only be sent back to the original payment method used in a charge. You can't send a refund to a different destination, such as another card or bank account."
5. "You can [cancel eligible card refunds] in the Dashboard within 30 minutes of creation, but not after that window." (link text in brackets)
6. "Depending on the type of refund, you might be able to cancel a refund before it reaches the customer. Some card refunds support cancellation for a short period of time."
7. "A refund can fail if the customer's bank or card issuer can't process it."
8. "In the rare instance that a refund fails, Stripe notifies you using the `refund.failed` event"
9. "Make sure that your integration is set up to handle events and that you verify webhook signatures to confirm that incoming events are from Stripe." (links removed)
10. "At a minimum, Stripe recommends that you listen for the `refund.created` event."
11. (Bank debits) "If you proactively issue a refund while the customer's bank also initiates a dispute, the customer might receive two credits for the same transaction."
12. "Stripe's processing fees from the original transaction aren't returned."

Safe to use as: refund timing to customer (approx. 5-10 business days, bank-dependent); partial/multiple refunds capped at original amount; original-method-only; refunds can fail; **cancellation is possible only narrowly (eligible card refunds, Dashboard, 30 minutes)**.

### 5b. Idempotent requests
- URL: https://docs.stripe.com/api/idempotent_requests
- Status: loaded, verbatim

Quotes:
1. "The API supports idempotency for safely retrying requests without accidentally performing the same operation twice."
2. "When creating or updating an object, use an idempotency key. Then, if a connection error occurs, you can safely repeat the request without risk of creating a second object or performing the update twice."
3. "For API v1, Stripe automatically removes keys after they're at least 24 hours old. If you reuse a key after Stripe removes it, Stripe treats the request as new."
4. "The idempotency layer compares incoming parameters to those of the original request and errors if they're not the same to prevent accidental misuse."
5. "Avoid using sensitive data (for example, email addresses or personal identifiers) as idempotency keys."

Safe to use as: refund API calls should carry an idempotency key (e.g. derived from the return ID); keys expire after 24h in v1, so a later retry is not protected by Stripe alone: keep your own "refund issued" record.

---

## 6. Law (jurisdiction-specific; not legal advice)

### 6a. UK: Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013 (SI 2013/3134)
- URLs: https://www.legislation.gov.uk/uksi/2013/3134/regulation/29 , /30 , /31 , /34 , /35
- Status: verbatim, downloaded as XML from legislation.gov.uk (reg 34 metadata modified 2026-01-08). Text is the revised version shown by legislation.gov.uk (reg 34(6) and 35(8) carry amendment notes from 2015 and 2014).

Quotes:
1. (reg 29(1)) "The consumer may cancel a distance or off-premises contract at any time in the cancellation period without giving any reason, and without incurring any liability except under these provisions"
2. (reg 30(3)) "If the contract is a sales contract and none of paragraphs (4) to (6) applies, the cancellation period ends at the end of 14 days after the day on which the goods come into the physical possession of— (a) the consumer, or (b) a person, other than the carrier, identified by the consumer to take possession of them."
3. (reg 30(4)) multiple goods in one order delivered on different days: period ends "14 days after the day on which the last of the goods come into the physical possession of" the consumer.
4. (reg 31(3)) if right-to-cancel information is not given: "Otherwise the cancellation period ends at the end of 12 months after the day on which it would have ended under regulation 30."
5. (reg 34(4)) "Reimbursement must be without undue delay, and in any event not later than the time specified in paragraph (5) or (6)."
6. (reg 34(5)) "If the contract is a sales contract and the trader has not offered to collect the goods, the time is the end of 14 days after— (a) the day on which the trader receives the goods back, or (b) if earlier, the day on which the consumer supplies evidence of having sent the goods back."
7. (reg 34(7)) "The trader must make the reimbursement using the same means of payment as the consumer used for the initial transaction, unless the consumer has expressly agreed otherwise."
8. (reg 34(8)) "The trader must not impose any fee on the consumer in respect of the reimbursement."
9. (reg 34(9)) "If (in the case of a sales contract) the value of the goods is diminished by any amount as a result of handling of the goods by the consumer beyond what is necessary to establish the nature, characteristics and functioning of the goods, the trader may recover that amount from the consumer, up to the contract price."
10. (reg 34(12)) "...handling is beyond what is necessary to establish the nature, characteristics and functioning of the goods if, in particular, it goes beyond the sort of handling that might reasonably be allowed in a shop."
11. (reg 35(4)) "The consumer must send off the goods under paragraph (2)(a), or hand them over under paragraph (2)(b), without undue delay and in any event not later than 14 days after the day on which the consumer informs the trader as required by regulation 32(2)."
12. (reg 35(5)) "The consumer must bear the direct cost of returning goods under paragraph (2), unless— (a) the trader has agreed to bear those costs, or (b) the trader failed to provide the consumer with the information about the consumer bearing those costs, required by paragraph (m) of Schedule 2, in accordance with Part 2."

Safe to use as: UK distance-sale goods: 14 days from delivery to cancel; then 14 days to send back; trader refunds within 14 days of receiving goods back **or evidence of sending, whichever is earlier** (so "wait until the parcel arrives" is not always lawful if proof of posting arrives first); same means of payment; no refund fee; deduction only for handling beyond shop-style inspection. Exceptions (reg 28, e.g. personalised/perishable goods) were not fetched; Citizens Advice examples in 6c.

**Important for the automation design**: the UK refund clock can start from **evidence of sending** (e.g. carrier acceptance scan / proof of posting), not only receipt at the warehouse.

### 6b. GOV.UK "Accepting returns and giving refunds"
- URL: https://www.gov.uk/accepting-returns-and-giving-refunds
- Date: none shown in returned content
- Status: loaded; short exact quotes (as returned)
- Quotes: "You must offer a refund to customers if they've told you within 14 days of receiving their item that they want to cancel." / "They have another 14 days to return the item once they've told you." / "You must refund the customer within 14 days of receiving the item back." / "You cannot deduct any fees from their refund, unless the item has been used or damaged." / "You must offer a full refund if an item is faulty, not as described or does not do what it's supposed to."
- Note: GOV.UK simplifies; it does not mention the "evidence of sending, if earlier" trigger. Cite the Regulations (6a) for the exact rule.

### 6c. Citizens Advice "Changing your mind about something you've bought"
- URL: https://www.citizensadvice.org.uk/consumer/changed-your-mind/changing-your-mind-about-something-youve-bought/
- Date: none shown (footer 2026)
- Status: loaded; short exact quotes (as returned)
- Quotes: "Even though they don't have to do it by law, lots of shops will say you can return items" (in-store change of mind) / "You automatically get a 14-day 'cooling-off period' when you buy something you haven't seen in person" / "The 14 days start the day after they receive proof you posted the item or they receive the item – whichever happens first." / "If you don't have a pre-paid label, you might have to pay the cost of posting something back to the seller." / exceptions include "something that deteriorates quickly - like flowers or food" and "an item that was personalised or custom-made for you."
- Failed first: https://www.citizensadvice.org.uk/consumer/changed-your-mind/if-youve-changed-your-mind-about-something-youve-bought-online/ returned 404.

### 6d. EU: Directive 2011/83/EU on consumer rights, Articles 9, 13, 14
- EUR-Lex (https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32011L0083 and /eli/dir/2011/83/oj/eng): **failed** (HTTP 202 bot challenge, empty body).
- Fallback used: legislation.gov.uk copy, https://www.legislation.gov.uk/eudr/2011/83/article/9 (/13, /14), verbatim via XML. **This is the copy held by legislation.gov.uk (EU legislation as it stood for UK purposes around exit day), not the current EU consolidated text.** Directive (EU) 2019/2161 later amended parts of the directive. Re-check against the current EUR-Lex consolidated version before publishing; the core sentences below are unlikely to have changed but this was not verified.

Quotes:
1. (Art 9(1)) "Save where the exceptions provided for in Article 16 apply, the consumer shall have a period of 14 days to withdraw from a distance or off-premises contract, without giving any reason, and without incurring any costs other than those provided for in Article 13(2) and Article 14."
2. (Art 9(2)(b)) "in the case of sales contracts, the day on which the consumer or a third party other than the carrier and indicated by the consumer acquires physical possession of the goods"
3. (Art 13(1)) "The trader shall reimburse all payments received from the consumer, including, if applicable, the costs of delivery without undue delay and in any event not later than 14 days from the day on which he is informed of the consumer's decision to withdraw from the contract in accordance with Article 11."
4. (Art 13(1)) "The trader shall carry out the reimbursement referred to in the first subparagraph using the same means of payment as the consumer used for the initial transaction, unless the consumer has expressly agreed otherwise and provided that the consumer does not incur any fees as a result of such reimbursement."
5. (Art 13(3)) "Unless the trader has offered to collect the goods himself, with regard to sales contracts, the trader may withhold the reimbursement until he has received the goods back, or until the consumer has supplied evidence of having sent back the goods, whichever is the earliest."
6. (Art 14(1)) "...the consumer shall send back the goods or hand them over to the trader or to a person authorised by the trader to receive the goods, without undue delay and in any event not later than 14 days from the day on which he has communicated his decision to withdraw from the contract to the trader in accordance with Article 11. The deadline shall be met if the consumer sends back the goods before the period of 14 days has expired."
7. (Art 14(2)) "The consumer shall only be liable for any diminished value of the goods resulting from the handling of the goods other than what is necessary to establish the nature, characteristics and functioning of the goods."

Safe to use as: EU baseline (14-day withdrawal; refund within 14 days of being informed; trader may withhold until goods back or evidence of sending, whichever is earliest). Note it is a directive implemented by each member state's national law.

### 6e. US: no general federal right to return
- Washington State Attorney General, "Store refunds & exchanges": https://atg.wa.gov/store-refunds-exchanges
- Date: none shown. Status: verbatim (curl)
- Quotes: "Merchants have a legal and ethical obligation to clearly explain all terms of their return and refund policies." / "Washington consumers do have refund rights in a few specific cases such as telemarketing and door-to-door sales. But apart from those situations, no law requires sellers to accept items for refund, exchange or credit unless merchandise is defective or misrepresented."
- Safe to use as: a state AG statement for Washington consumers. It does not say "federal" explicitly. Write: "In the US, return rights are mostly set by the store's own policy, with exceptions (for example defective or misrepresented goods, and some state rules); Washington's Attorney General says..." Some states (search snippets: New York, California, Ohio) have posting/disclosure rules; **not fetched; do not cite specifics.** California AG page timed out.

### 6f. US: FTC Mail, Internet, or Telephone Order Merchandise Rule (business guide)
- URL: https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule
- Date: "September 2011" guide; note says edited January 2025 for inflation-adjusted penalties
- Status: loaded; short exact quotes (as returned)
- Quotes: "you must refund the correct amount within seven working days after the order is cancelled." / (seller is creditor) "within one billing cycle after the order is cancelled." / "you must have a reasonable basis for believing that you can ship within 30 days."
- Safe to use as: this rule is about **shipping delays and cancelled/unshipped orders**, not returns of delivered goods. Mention only as "not a returns law"; do not cite its 7-working-day timing as a returns refund deadline.

---

## 7. AI risk

### 7a. OWASP Top 10 for LLM Applications 2025: LLM06:2025 Excessive Agency
- URL: https://genai.owasp.org/llmrisk/llm062025-excessive-agency/
- Date: none on page (2025 list). Status: verbatim (curl) for 1-3; short exact quotes (as returned) for 4-7

Quotes:
1. "Excessive Agency is the vulnerability that enables damaging actions to be performed in response to unexpected, ambiguous or manipulated outputs from an LLM, regardless of what is causing the LLM to malfunction."
2. "The root cause of Excessive Agency is typically one or more of: excessive functionality; excessive permissions; excessive autonomy."
3. (Excessive Autonomy) "An LLM-based application or extension fails to independently verify and approve high-impact actions."
4. "Limit the extensions that LLM agents are allowed to call to only the minimum necessary."
5. "An LLM extension has permissions on downstream systems that are not needed for the intended operation of the application."
6. "Utilise human-in-the-loop control to require a human to approve high-impact actions before they are taken."
7. "Implement authorization in downstream systems rather than relying on an LLM to decide if an action is allowed or not."

Safe to use as: do not give the AI a refund-issuing tool without hard limits; refund authorization lives in the rules engine / payment system, not in the model; human approval for high-impact actions (e.g. refunds above a threshold, policy exceptions).

### 7b. OWASP LLM01:2025 Prompt Injection
- URL: https://genai.owasp.org/llmrisk/llm01-prompt-injection/ (page title "LLM01:2025 Prompt Injection")
- Status: verbatim (curl) for 1-2; short exact quotes for 3-4

Quotes:
1. "A Prompt Injection Vulnerability occurs when user prompts alter the LLM's behavior or output in unintended ways."
2. "Indirect prompt injections occur when an LLM accepts input from external sources, such as websites or files."
3. "Implement human-in-the-loop controls for privileged operations to prevent unauthorized actions."
4. "Separate and clearly denote untrusted content to limit its influence on user prompts."

Safe to use as: a customer's free-text return reason or uploaded photo/file is untrusted input; it must not be able to change eligibility or refund amount.

### 7c. NIST AI 600-1, Generative AI Profile (July 2024)
- URL: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- Status: re-downloaded today; verbatim via `pdftotext`
- Quote: "Confabulation: The production of confidently stated but erroneous or false content (known colloquially as "hallucinations" or "fabrications") by which users may be misled or deceived."
- Safe to use as: why an AI assistant must answer policy questions from the stored policy/rules, not free generation.

### 7d. Moffatt v. Air Canada, 2024 BCCRT 149 (BC Civil Resolution Tribunal)
- Primary sources **failed**: CanLII https://www.canlii.org/en/bc/bccrt/doc/2024/2024bccrt149/2024bccrt149.html (HTTP 403); CRT https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do (HTTP 403); CBC (403); Lerners article (404).
- Secondary sources used:
  - Dickinson Wright (dww.com), "BC Tribunal Finds Air Canada Liable for Inaccurate Advice Given by Website Chatbot", author Steffi Tran, E-TIPS issue "24 03 06": https://dww.com/articles/bc-tribunal-finds-air-canada-liable-for-inaccurate-advice-given-by-website-chatbot
    - "On February 14, 2024, the British Columbia Civil Resolution Tribunal (the Tribunal) issued its decision."
    - "Air Canada negligently misrepresented the procedure for claiming bereavement fares."
    - ordered to pay "a total of $812.02 in damages, pre-judgment interest, and fees."
  - Foster & Company blog summary: https://fosterandcompany.com/?p=5709 , quoting the decision at para 27 (**second-hand**): "In effect, Air Canada suggests the chatbot is a separate legal entity that is responsible for its own actions." / "This is a remarkable submission." / "It should be obvious to Air Canada that it is responsible for all the information on its website"
- Safe to use as: a company was held responsible for what its website chatbot told a customer about a refund/fare policy (bereavement fare applied retroactively). Small-claims tribunal decision in British Columbia, not binding precedent elsewhere; it is an airline fare case, not ecommerce. Attribute the paragraph-27 quotes as "as quoted in" unless verified on CanLII.

---

## 8. Return fraud and returns volume

### 8a. NRF and Happy Returns (a UPS company), "2025 Retail Returns Landscape"
- Report PDF: https://a-us.storyblok.com/f/1021220/x/6e22cae2b7/2025-retail-returns-landscape.pdf (linked from https://www.nrf.com/research/2025-retail-returns-landscape) ; press release https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025
- Date: October 15, 2025. Status: PDF verbatim (`pdftotext`); press release short exact quotes
- Methodology (PDF, Background): 2,006 US consumers who returned at least one online purchase in the past 12 months; 358 ecommerce professionals at large (revenue $500M+) US merchants. PDF says "This fall"; the press release says "this summer" (inconsistency; do not state survey timing).

Quotes (PDF):
1. (Definition) "Retail return fraud occurs when a customer purposefully exploits a retailer's return process."
2. (Definition) "But at its core, the goal of return fraud is to obtain something without paying what is owed to the retailer."
3. (Definition) "Returns abuse seeks to exploit a retailer's return policy, as in the case of wardrobing."
4. (Bracketing) "It is considered normal shopping behavior when it's within the bounds of the retailer's returns policy and time frame."
5. "Among those that track these incidents, fraudulent returns -- which exclude bracketing and wardrobing -- are estimated to account for 9% of returns on average in 2025."
6. (False tracking) "...false tracking IDs (when a shopper manipulates or falsifies the return shipping label and tracking information)"
7. "Retailers estimate 15.8% of total annual sales will be returned in 2025 and total returns for the retail industry are projected to reach $849.9 billion in 2025."
8. "An estimated 19.3% of online sales will be returned in 2025."
9. "85% of merchants say they are using AI or machine learning in their returns process to identify and combat fraud, but the results have been mixed: Only 45% of retailers believe these tools are truly effective at preventing fraud on their own."
10. "The majority of retailers that track such incidents have seen increases in practices like overstated quantity of returns (71%), empty box or box of rocks (65%), and decoy returns such as counterfeit items (64%)."

Safe to use as: definitions of fraud vs abuse vs bracketing; the 9% figure **only** as "NRF/Happy Returns 2025 survey: merchants that track fraud estimate about 9% of returns are fraudulent (excluding bracketing and wardrobing)". It is a self-reported merchant estimate from large US retailers, not a measured industry rate. Fraud tactics (empty box, decoy, label tampering, overstated quantities) support the "inspect before refund" step.

### 8b. Appriss Retail
- **Not verified.** Search snippets mention an Appriss "2026 Total Retail Loss Benchmark Report" (figures such as $706B returned in 2025, 14.2% preventable loss) via trade press (just-style.com), not the primary report. Do not cite.

### 8c. FTC on return fraud
- Not found. No FTC statement on return fraud collected.

---

## 9. Carrier docs (optional)
- USPS FAQ "USPS Tracking The Basics" (https://faq.usps.com/s/article/USPS-Tracking-The-Basics): page body did not load (JS-rendered). Nothing collected. Do not cite carrier tracking-event definitions.

---

## Quotable shortlist

1. Shopify: "You can't cancel or reverse a refund after you initiate a refund from your Shopify admin." (1f)
2. Shopify: "When you refund an order, you can refund to the original payment method, store credit, or both." (1f)
3. Shopify: "After you receive and inspect your return items, you need to process your return." (1c)
4. Shopify: "The return closes automatically when every item is processed and every return item is restocked." (1c)
5. Shopify: "Your customers can't submit return or cancellation requests for final sale items." (1e)
6. Shopify dev: ReturnStatus values REQUESTED / OPEN / CLOSED / DECLINED / CANCELED, with "CLOSED: The return has been completed." (2a)
7. Shopify dev: disposition "MISSING: An item that was expected but absent." (2c)
8. Shopify dev: "Shopify doesn't guarantee ordering within a topic, or across different topics for the same resource." (2e)
9. Shopify dev: "Process webhooks using idempotent operations so that receiving the same webhook twice doesn't produce a different outcome." (2e)
10. Stripe: "Your customer sees the refund as a credit approximately 5-10 business days later, depending upon the bank." (5a)
11. Stripe: "The API supports idempotency for safely retrying requests without accidentally performing the same operation twice." (5b)
12. WooCommerce: "Manual refunds **do not** refund the customer via the payment gateway." (3a)
13. BigCommerce: "Refunding items via return request is not supported." (4a)
14. UK CCR 2013 reg 34(5): refund deadline is 14 days after the trader receives the goods back "or (b) if earlier, the day on which the consumer supplies evidence of having sent the goods back." (6a)
15. EU Directive 2011/83/EU Art 13(3): "...the trader may withhold the reimbursement until he has received the goods back, or until the consumer has supplied evidence of having sent back the goods, whichever is the earliest." (6d)
16. Washington AG: "...no law requires sellers to accept items for refund, exchange or credit unless merchandise is defective or misrepresented." (6e)
17. OWASP LLM06:2025: "Implement authorization in downstream systems rather than relying on an LLM to decide if an action is allowed or not." (7a)
18. OWASP LLM06:2025: "Utilise human-in-the-loop control to require a human to approve high-impact actions before they are taken." (7a)
19. NIST AI 600-1: "Confabulation: The production of confidently stated but erroneous or false content..." (7c)
20. NRF/Happy Returns 2025: "Retail return fraud occurs when a customer purposefully exploits a retailer's return process." (8a)
21. Moffatt v. Air Canada (as quoted by Foster & Company, para 27): "It should be obvious to Air Canada that it is responsible for all the information on its website" (7d)

## Must NOT claim

- That Shopify self-serve returns can be **auto-approved natively**. No Help Center page found; documented flow is merchant approve/decline. (Admin-created returns are marked approved; that is different.) Auto-approval would need an app, Flow logic or custom code; say so only if verified.
- That Shopify exchanges, self-serve returns or return labels are available on every plan/region. Exchanges carry a Shopify Plus feature-test-drive note; self-serve needs new customer accounts; Shopify return labels need a same-country location. Do not name plan tiers beyond what is quoted.
- That WooCommerce core "has no returns feature" or that the RMA extension costs a specific price (not verified on page).
- That BigCommerce generates return labels or refunds directly from a return request (docs say it does not).
- That refunds are instant, or arrive in a fixed number of days. Stripe: approx. 5-10 business days, bank-dependent; BigCommerce: "additional 3-10 business days" to cards.
- That Stripe refunds can never be cancelled (eligible card refunds can be cancelled in the Dashboard within 30 minutes) or that they always succeed (they can fail).
- That refunds can go to any card or account (Stripe: original payment method only; UK/EU law: same means of payment unless the consumer agrees otherwise).
- That UK/EU sellers may always wait until the parcel physically arrives before refunding. The deadline runs from goods received **or evidence of sending, whichever is earlier**.
- That UK law gives 14 days for in-store purchases (it applies to distance/off-premises contracts; Citizens Advice says shops don't have to by law for change of mind).
- That the UK cancellation period is always 14 days (can extend up to 12 months if cancellation info isn't given, reg 31) or that it applies to all goods (exceptions exist, e.g. personalised and perishable goods).
- Exact current EU text, without re-checking EUR-Lex (fallback copy used; EUR-Lex failed to load).
- That US federal law gives a general right to return, or that the FTC Mail Order Rule's 7-working-day refund applies to returns of delivered goods (it covers cancelled/unshipped orders). Do not attribute "no federal law" to the FTC; the source collected is the Washington AG.
- State-specific US return rules (NY, CA, OH, etc.): not fetched.
- "9% of all returns are fraudulent" as a universal fact. It is a 2025 NRF/Happy Returns survey estimate by large US merchants that track fraud, excluding bracketing and wardrobing.
- Any Appriss Retail figure (not verified at primary source), any FTC return-fraud figure (none found), any return-rate figure other than the NRF 2025 estimates with attribution.
- Moffatt quotes as direct from the decision (CanLII and CRT returned 403; quotes are second-hand). Do not describe it as an ecommerce case or as binding precedent; do not state damages other than "$812.02 in damages, pre-judgment interest, and fees" (as reported by Dickinson Wright).
- That OWASP or NIST specifically discuss returns or refunds. They discuss LLM agency, injection and confabulation generally.
- Shopify webhook topic descriptions (not captured; only topic names).
- Carrier tracking-event definitions (USPS page did not load; none collected).
- That an AI model decides refund eligibility or amounts safely by itself. Sources support: rules/authorization in deterministic systems, human approval for high-impact actions.
