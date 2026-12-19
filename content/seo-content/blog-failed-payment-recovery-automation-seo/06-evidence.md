# Primary-source facts: failed recurring-payment recovery (gathered 19 Dec 2026)

Quotes from Stripe pages are copied from the full page text the fetch tool returned. Recurly, Chargebee, Mastercard and PCI FAQ quotes came through the fetch tool's extraction. They are short and given as verbatim, but check them again before you publish a word-for-word quote. Visa and FTC quotes come from the PDF text layer (pdftotext), so they are exact.

---

## 1. Stripe Smart Retries: VERIFIED
URL: https://docs.stripe.com/billing/revenue-recovery/smart-retries (no page date shown)
- "Using AI, Smart Retries chooses the best times to retry failed payment attempts to increase the chance of successfully paying an invoice."
- "For new Stripe accounts, Stripe enables Smart Retries by default and configures it for up to 8 retries within 2 weeks."
- Configurable: "You can set the Smart Retry policy to retry payment a specific number of times within a time period: 1 week, 2 weeks, 3 weeks, 1 month, or 2 months."
- Custom schedule: "You can configure up to three retries, each with a specific number of days after the previous attempt."
- Hard declines: "Stripe doesn't retry payments when: No payment method is available. The issuer returns a hard decline code ..." There is a full list: incorrect_number, lost_card, pickup_card, stolen_card, revocation_of_authorization, revocation_of_all_authorizations, authentication_required, highest_risk_level, transaction_not_allowed. "For these failures, the scheduled retries continue but the payment only executes if you obtain a new payment method."
- Definition: "A hard decline code means the issuing bank has rejected the transaction and you can't retry it"
- Final attempt: "After the final payment attempt, Stripe makes no further payment attempts."
- Retry payment-method order: Stripe retries with the subscription default_payment_method first, then the subscription default_source, then the customer invoice_settings.default_payment_method. "When you update payment methods after a failed payment attempt, update the field where the previous payment failed."
- Some methods are not retried: "Stripe doesn't automatically retry failed payments made with some payment methods, such as Cash App Pay and Amazon Pay."

## 2. Stripe subscription statuses and end-of-retry settings: VERIFIED
URL: https://docs.stripe.com/billing/subscriptions/overview (no date)
- past_due: "Payment on the latest finalized invoice either failed or wasn't attempted. ... Stripe might retry payment while the subscription is `past_due`, but this status doesn't guarantee another payment attempt."
- unpaid: "Stripe sets a subscription's status to `unpaid` only when your Dashboard subscription settings select this outcome. ... The subscription continues to generate invoices but doesn't attempt payment. Revoke access to your product when the subscription is `unpaid` because Stripe already attempted and retried payment while the subscription was `past_due`."
- canceled: "The subscription was canceled. ... This is a terminal state that can't be updated."
- incomplete: "The customer must make a successful payment within 23 hours to activate the subscription."
- incomplete_expired: "The initial payment on the subscription failed and the customer didn't make a successful payment within 23 hours of subscription creation. These subscriptions don't bill customers."
- After retries: "After retries end, your failed payment settings in the Dashboard determine whether the subscription remains `past_due` or changes to `unpaid` or `canceled`."
- Initial payment is not retried: "Smart Retries and custom retry rules don't retry the initial payment while the subscription is `incomplete`."
- The Smart Retries page lists the end-of-recovery options: "Cancel the subscription", "Mark the subscription as unpaid", "Leave the subscription past-due" and "Pause the subscription" (eligible subscriptions only).

## 3. Stripe webhook events for failure and recovery: VERIFIED
URLs: the overview page above, plus the Smart Retries page
- "When a recurring subscription payment fails, listen for `invoice.payment_failed`. Monitor subscription status changes to detect transitions to `past_due` or `unpaid`. Notify the customer so they can update their payment method or pay the open invoice." (overview)
- "Listen for the `invoice.paid` event and confirm that the subscription is `active` before you provision access to your product." (overview)
- "The attempt_count attribute on the `invoice.payment_failed` webhook indicates how many attempts have been made so far." (Smart Retries)
- next_payment_attempt "shows the scheduled retry time". For automations users it "is no longer set in `invoice.payment_failed` webhooks but is set in `invoice.updated` webhooks." (Smart Retries)
- Authentication: "Monitor for the `invoice.payment_action_required` event ... This indicates that authentication is required." (overview)
- Note: the pages I opened do not name `customer.subscription.updated`. They link to "Monitor subscription status changes" at https://docs.stripe.com/billing/subscriptions/webhooks, which I did not open. Treat `customer.subscription.updated` as NOT VERIFIED here. `invoice.payment_succeeded` was not quoted either.

## 4. Stripe webhook best practices: VERIFIED
URL: https://docs.stripe.com/webhooks (no date)
- Signature: "Stripe signs every webhook event by including a signature in the `Stripe-Signature` header." Also: "Stripe requires the raw body of the request to perform signature verification."
- Duplicates: "Webhook endpoints might occasionally receive the same event more than once. You can guard against duplicated event receipts by logging the event IDs you've processed, and then not processing already-logged events."
- Ordering: "Stripe doesn't guarantee the delivery of events in the order that they're generated." Also: "Don't use `created` to determine event order or whether you've already processed an event."
- 2xx: "Your endpoint must quickly return a successful status code (`2xx`) before any complex logic that could cause a timeout."
- Delivery retries: "Stripe attempts to deliver events to your destination for up to three days with an exponential back off in live mode." Sandbox: "three times over the course of a few hours."
- Async: "Configure your handler to process incoming events with an asynchronous queue." It also mentions spikes "during the beginning of the month when all subscriptions renew".
- Replay: "Our libraries have a default tolerance of 5 minutes between the timestamp and the current time."

## 5. Stripe idempotent requests: VERIFIED
URL: https://docs.stripe.com/api/idempotent_requests
- "The API supports idempotency for safely retrying requests without accidentally performing the same operation twice."
- The header is `Idempotency-Key`, shown in a curl example. "Idempotency keys are up to 255 characters long."
- "For API v1, Stripe automatically removes keys after they're at least 24 hours old."
- "Avoid using sensitive data (for example, email addresses or personal identifiers) as idempotency keys."

## 6. Stripe decline codes and advice codes: VERIFIED
URL: https://docs.stripe.com/declines/codes
- authentication_required: "The card was declined because the transaction requires authentication such as 3D Secure." Next steps: "In some cases, such as off-session payments, you might need to ask the customer to retry."
- insufficient_funds: "The customer needs to use an alternative payment method."
- expired_card: "The customer needs to use another card."
- do_not_honor / generic_decline: "The customer needs to contact their card issuer for more information."
- lost_card: "The specific reason for the decline shouldn't be reported to the customer. Instead, present it as `generic_decline`." stolen_card and fraudulent have the same guidance.
- do_not_try_again is marked "(Deprecated)".

URL: https://docs.stripe.com/declines/card
- Advice codes: "`do_not_try_again` | The card was declined and you shouldn't use it again for the same transaction." Also "`try_again_later` | The card issuer declined the transaction, but you can retry it." Also "`confirm_card_data`" (some provided information is incorrect).
- Retry limits: "Be aware that card networks limit the number of times you can reattempt a single charge. Stripe recommends a maximum of eight retries for charges that permit retries. Card issuers might see creating additional retries as potential fraud, which can result in increased declines for legitimate charges."
- Off-session: "notify them (for example, send them an email or in-app notification) to visit your website or application."
- "Mastercard refers to network advice codes as Merchant Advice Codes (MAC)."

## 7. Stripe automatic card updates: VERIFIED
URL: https://docs.stripe.com/payments/cards/overview
- "Stripe works with card networks and automatically attempts to update saved card details whenever a customer receives a new card (for example, replacing an expired card or one that was reported lost or stolen)."
- Limitation: "Automatic card updates require card issuers to participate with the network and provide this information. It's widely supported in the United States ... International support varies from country to country. It isn't possible to identify cards that support automatic updates."
- Event: "The `payment_method.automatically_updated` event notifies you of automatic card updates from the network."

## 8. Stripe customer emails and hosted update page or portal: VERIFIED
URL: https://docs.stripe.com/billing/revenue-recovery/customer-emails
- "When you enable this setting, Stripe automatically sends an email to your customer after each failed payment." The setting is "Send emails when card payments fail".
- "You can set the link destination to a Stripe-hosted Customer Portal or your own custom subscription management page."
- Expiring cards: "This automatically sends an email 1 month before your customer's card on file expires".
- 3DS: "Send a Stripe-hosted link for customers to confirm their payments when required".
- Hosted page: "your customer can update their payment method for the relevant subscription and pay any outstanding invoices if applicable." The link is invalidated if the status "changes to `canceled`, `incomplete_expired`, or `unpaid`."

URL: https://docs.stripe.com/customer-management
- The portal lets customers "Update payment methods" and "Pay, download, and view current and past invoices". "New portal sessions expire after a 5 minute period."

## 9. Recurly dunning and Intelligent Retries: VERIFIED (extracted quotes)
URL: https://docs.recurly.com/recurly-subscriptions/docs/dunning-management (metadata updatedAt 2026-07-07)
- "Recurly's Dunning Management lets you create multiple collection strategies for different customer groups."
- "Maximum of 50 dunning campaigns for eligible merchants." Multiple campaigns are "not available on Starter or Pro plans."
- "Configure collection methods, email schedules, and end-of-cycle behavior."
- End of cycle: by default "Recurly marks an invoice as failed at the end of the cycle if unpaid". It can be set to never auto-fail. "Subscriptions are only automatically canceled when an invoice fails dunning."
- "For monthly subscriptions, limit dunning to 27 days to avoid billing overlap in February"

URL: https://docs.recurly.com/recurly-subscriptions/docs/retry-logic (updatedAt 2026-07-01)
- "uses machine learning to determine the optimal time to retry a declined recurring credit card payment"
- "Hard declines are generally considered final and aren't retried automatically." Soft declines are "caused by temporary conditions like insufficient funds or issuer holds".
- "Retries won't exceed 20 total transaction attempts or 60 days from the invoice creation date."
- "Direct debit payment methods (ACH, SEPA) are not included." Plan availability: "Not included in Starter or Pro".

## 10. Chargebee dunning: VERIFIED (extracted quotes)
URL: https://www.chargebee.com/docs/payments/2.0/dunning/dunning-v2 (no date)
- Smart: "Chargebee determines the retry frequency from transaction patterns and the type of gateway transaction error." Up to twelve retries, only on specific plans.
- Custom: "Enter a Retry schedule as a list of days, counted from the invoice due date. You can set up to 5 retries."
- Dunning period: "This is the number of days failed payments are retried. The count starts on the invoice due date."
- End of dunning, for the subscription: "You can choose to let the subscription remain active or cancel the subscription at once." For the invoice: mark not paid, void, write off, or reverse.

## 11. Visa decline reattempt rules: VERIFIED (Visa-published PDFs)
A. Current rules: https://usa.visa.com/content/dam/VCOM/download/about-visa/visa-rules-public.pdf. This is "Visa Core Rules and Visa Product and Service Rules, 24 October 2026". See Section 7.3.6.3, Table 7-2, ID# 0030640, "Last Updated: Oct 2026".
- Category 1 "Issuer will never approve" covers 04, 07, 12, 14, 15, 41, 43, 46, 57, R0 (Stop this payment), R1 (Stop all future payments) and R3. The rule: "After receiving a Category 1 Decline Response code, a Merchant must never resubmit an Authorization Request or Account Verification for the same Payment Credential".
- Category 2 "Issuer cannot approve at this time" (which includes 51 Not sufficient funds), Category 3 "Data quality - Revalidate payment information" (which includes 54 Expired card) and Category 4 "Generic response codes" all have the same limit: "Reattempt permitted (up to 20 attempts in 30 days)".
- Section 1.7.2.1 says a party that reattempts "must not intentionally manipulate any data elements from the original Authorization Request".
- IMPORTANT: the current limit is **20 in 30 days**. The often-cited "15 in 30 days" comes from the older 2020 bulletin below, so do not use 15 as the current figure.

B. Historical bulletin: https://usa.visa.com/dam/VCOM/global/support-legal/documents/updates-to-rules-for-declined-transaction-resubmission-and-use-of-authorization-response-codes.pdf. This is Visa Rules, 3 September 2020, Article ID AI10325, effective 17 April 2021.
- "When a Category 1 (Issuer will never approve) decline code is used, the merchant is not permitted to reattempt the transaction"
- Codes were moved to Category 2 "to allow merchants to reattempt up to 15 times in 30 days" (the 2021 figure, now superseded).

## 12. Mastercard Merchant Advice Codes: PARTIAL
URL: https://developer.mastercard.com/mastercard-send-disbursements/documentation/response-error-codes/decline-details/. This is official Mastercard developer documentation, but it is for the Mastercard Send disbursements product, not the network rules manual.
- MACs are "present when the transaction was declined by the issuer."
- "03" = "Do not try again"; "21" = "Payment cancellation"; "02" = "Cannot approve at this time, try again later". Codes 24–30, "Retry after 1 hour" through "Retry after 10 days", are "(Mastercard use only)".
- The codes "can help you determine whether to retry a declined transaction".
- I could not open the Mastercard Transaction Processing Rules or the Security Rules (SPME) PDFs on mastercard.com and mastercard.us. Both returned "Access Denied", and I did not retry. Rule-level wording from those manuals, such as "cease resending ... 03 ... or 21", appeared only in search snippets, so it is NOT VERIFIED. Stripe confirms the naming: "Mastercard refers to network advice codes as Merchant Advice Codes (MAC)" (docs.stripe.com/declines/card).
- https://developer.mastercard.com/mastercard-gateway/documentation/code-and-formats/ returned 404.

## 13. PCI SSC: hosted payment page and SAQ A: PARTIAL
URL: https://www.pcisecuritystandards.org/faqs/if-a-merchant-s-e-commerce-implementation-meets-the-criteria-that-all-elements-of-payment-pages-originate-from-a-pci-dss-compliant-service-provider-is-the-merchant-eligible-to-complete-saq-a-or-saq-a-ep/ (no FAQ number or date shown)
- For SAQ A, "all elements of the payment pages must only originate from PCI DSS compliant service provider(s)".
- "all eligibility criteria for a particular SAQ must be met in order to use that SAQ."

URL: https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a (30 Jan 2025)
- SAQ A changes: "Removal of PCI DSS Requirements 6.4.3 and 11.6.1 for payment page security". A new criterion asks merchants to "confirm their site is not susceptible to attacks from scripts that could affect the merchant's e-commerce system(s)."

Not obtained: the SAQ A v4.0.1 PDF on docs-prv.pcisecuritystandards.org returned an HTML gate, not the PDF, and I did not retry. I found no PCI SSC sentence that says in so many words that a hosted page "reduces scope". Safe wording: "PCI SSC's shortest self-assessment, SAQ A, is only available when all payment-page elements originate from a PCI DSS compliant service provider and every other eligibility criterion is met."

## 14. FTC "Click to Cancel" (Negative Option Rule) status: VERIFIED
URL: https://www.ftc.gov/system/files/ftc_gov/pdf/p064202negativeoptionruleanprm.pdf. This is the FTC Advance Notice of Proposed Rulemaking, 16 CFR Part 425, RIN 3084-AB54, Project P064202. It is a pre-publication copy with no date shown, and it cites a case dated Dec 18, 2025.
- "In October 2024, the FTC amended the Rule ... On July 8, 2025, shortly before businesses would need to comply with all parts of the Rule, the United States Court of Appeals for the Eighth Circuit vacated the amended Rule, holding that the Commission had failed to conduct the preliminary regulatory analysis required under section 22 of the FTC Act"
- Citation: "Custom Commc'ns, Inc. v. FTC, 142 F.4th 1060, 1070-75 (8th Cir. 2025)."
- "The Commission first promulgated the Rule in 1973".
- The ANPRM "seeks public comment on the need for amendments to the Commission's 'Rule Concerning the Use of Prenotification Negative Option Plans'".
- Safe statement: the amended 2024 rule was vacated on 8 July 2025, and the FTC has since issued an ANPRM seeking comment on new amendments. I did not check whether any later final rule exists.
