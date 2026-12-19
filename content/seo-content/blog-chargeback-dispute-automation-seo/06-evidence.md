# 06 Evidence: chargeback dispute response automation

Primary sources only. All pages checked 2026-12-19. Quotes are copied from the page text. "High" means the sentence was seen in the full page text (raw markdown or extracted PDF text). "Medium" means it came through a fetch summarizer that was asked for verbatim text, and was not cross-checked against raw text.

## Stripe

| # | Claim (paraphrase) | Verbatim quote | URL | Checked | Confidence |
|---|---|---|---|---|---|
| S1 | A dispute (chargeback) starts when a cardholder questions a payment with their issuer | "A dispute (also known as a chargeback) occurs when a cardholder questions your payment with their card issuer" | https://docs.stripe.com/disputes | 2026-12-19 | High |
| S2 | The network reverses the payment at once, and Stripe debits the amount plus a dispute fee | "This pulls the money for the payment—as well as one or more network dispute fees—from Stripe. After that, Stripe debits your balance for the payment amount and dispute fee." | https://docs.stripe.com/disputes | 2026-12-19 | High |
| S3 | Fee amounts vary by contract or region, and Stripe points to its pricing page rather than stating them in the docs | "See Stripe pricing or your Stripe contract for the dispute fees that apply to your business, including for Smart Disputes or manual responses." | https://docs.stripe.com/disputes/how-disputes-work | 2026-12-19 | High |
| S4 | The dispute received fee is generally nonrefundable outside Mexico. The countered fee is returned if you win | "Outside Mexico, the fee is generally nonrefundable, unless your Stripe contract states otherwise." / "Stripe returns this fee if you win." | https://docs.stripe.com/disputes/how-disputes-work | 2026-12-19 | High |
| S5 | The response window is usually 7 to 21 days. A missed deadline means an automatic loss | "You typically have 7-21 days to respond, depending on the card network." / "If no response is sent by the deadline, you automatically lose the dispute and can't recover the disputed funds." | https://docs.stripe.com/disputes/responding | 2026-12-19 | High |
| S6 | Typical timing: filed within about 120 days, issuer review 60 to 75 days | "Usually within 120 days of payment." / "Usually 60-75 days after you send evidence, depending on the network." | https://docs.stripe.com/disputes/how-disputes-work | 2026-12-19 | High |
| S7 | The issuer decides, not Stripe | "Stripe forwards your response, but the card issuer decides whether to return the disputed amount." | https://docs.stripe.com/disputes/how-disputes-work | 2026-12-19 | High |
| S8 | You send one response, and it can't be edited afterward | "You can send your initial response only once." / "After you send it, you can't edit it or add evidence." | https://docs.stripe.com/disputes/responding | 2026-12-19 | High |
| S9 | Accepting a dispute is final | "This refunds the customer the disputed amount. You can't undo this action or send evidence afterward." | https://docs.stripe.com/disputes/responding | 2026-12-19 | High |
| S10 | Accepting a dispute still incurs the fee and does not count as an admission of wrongdoing | "It isn't considered an admission of wrongdoing and doesn't affect your dispute fee" / "Disputes incur a dispute fee that still applies if you accept the dispute." | https://docs.stripe.com/disputes/best-practices | 2026-12-19 | High |
| S11 | Stripe documents a Workflows template that automatically accepts disputes under a threshold | "To automatically accept disputes below a threshold, use Workflows with the Accept disputes under 15 USD template." | https://docs.stripe.com/disputes/responding | 2026-12-19 | High |
| S12 | You can't refund while a dispute is open | "While the dispute is open, you can't issue a separate refund for the payment." | https://docs.stripe.com/disputes/how-disputes-work | 2026-12-19 | High |
| S13 | Inquiries are pre-dispute requests. Visa and Mastercard generally don't use them | "American Express and Discover use inquiries most often. Visa and Mastercard generally don't use them" | https://docs.stripe.com/disputes/how-disputes-work | 2026-12-19 | High |
| S14 | A partial refund doesn't stop an inquiry from escalating | "A partial refund doesn't prevent escalation." | https://docs.stripe.com/disputes/how-disputes-work | 2026-12-19 | High |
| S15 | Partial disputes exist (for example, one item in an order) | "A customer buys several items and disputes only the amount for one item." | https://docs.stripe.com/disputes/how-disputes-work | 2026-12-19 | High |
| S16 | Evidence must fit the reason, and a return policy is irrelevant to a non-receipt claim | "providing evidence about your clearly stated return policy isn't relevant for a dispute claiming that the customer never received the product." | https://docs.stripe.com/disputes/best-practices | 2026-12-19 | High |
| S17 | File limits: PDF, JPEG or PNG only, 4.5 MB combined, fewer than 50 pages | "Only PDF, JPEG, or PNG file types are accepted" / "The combined file size can't be more than 4.5MB" | https://docs.stripe.com/disputes/best-practices | 2026-12-19 | High |
| S18 | Product not received: show delivery or that the expected date hasn't passed | "The product was delivered or the expected delivery date hasn't passed." | https://docs.stripe.com/disputes/categories | 2026-12-19 | High |
| S19 | Product unacceptable: show an accurate description or no defect | "You accurately described the product or service before purchase." / "The product wasn't damaged or defective." | https://docs.stripe.com/disputes/categories | 2026-12-19 | High |
| S20 | Fraud claims are hard to win. Accept if the payment really was fraudulent | "These disputes are difficult to win because the claim is often valid. If you believe the payment was fraudulent, accept the dispute." | https://docs.stripe.com/disputes/categories | 2026-12-19 | High |
| S21 | Visa CE 3.0 uses prior undisputed history, and Stripe flags eligible disputes | "Visa Compelling Evidence 3.0 (CE 3.0) introduced new qualifying criteria that allows businesses to show prior non-fraudulent history with the cardholder" | https://docs.stripe.com/disputes/best-practices | 2026-12-19 | High |
| S22 | API: `evidence_details.due_by` is the deadline | "Date by which evidence must be submitted in order to successfully challenge dispute." | https://docs.stripe.com/api/disputes/object?query=evidence_details | 2026-12-19 | High |
| S23 | API: evidence is typically submitted once | "The number of times evidence has been submitted. Typically, you may only submit evidence once." | https://docs.stripe.com/api/disputes/object?query=evidence_details | 2026-12-19 | High |
| S24 | API: `submit=false` stages the evidence without sending it | "If `false`, evidence is staged on the dispute. Staged evidence is visible in the API and Dashboard, and can be submitted to the bank by making another request with this attribute set to `true` (the default)." | https://docs.stripe.com/api/disputes/update?query=submit | 2026-12-19 | High |
| S25 | API: closing a dispute accepts it as lost and can't be reversed | "Closing the dispute for a charge indicates that you do not have any evidence to submit and are essentially dismissing the dispute (accepting it), acknowledging it as lost." | https://docs.stripe.com/api/disputes/close | 2026-12-19 | High |
| S26 | API: status values | "`warning_needs_response`, `warning_under_review`, `warning_closed`, `needs_response`, `under_review`, `appeal_needs_response`, `appeal_under_review`, `won`, `lost`, or `prevented`" | https://docs.stripe.com/api/disputes/object | 2026-12-19 | High |
| S27 | Webhook: charge.dispute.created | "Occurs whenever a customer disputes a charge with their bank." | https://docs.stripe.com/api/events/types | 2026-12-19 | High |
| S28 | Webhooks: closed, funds_withdrawn, funds_reinstated | "Occurs when a dispute is closed and the dispute status changes to `lost`, `warning_closed`, or `won`." / "Occurs when funds are removed from your account due to a dispute." | https://docs.stripe.com/api/events/types | 2026-12-19 | High |
| S29 | Smart Disputes uses AI to assemble evidence, and the merchant stays responsible for its accuracy | "Smart Disputes uses AI to assemble evidence into a response that's tailored to the dispute reason." / "you're responsible for making sure that data is accurate and complete." | https://docs.stripe.com/disputes/smart-disputes | 2026-12-19 | High |
| S30 | Auto-respond sends the response at the deadline | "If you turn on auto-respond in your Dashboard settings and a response is available, Stripe sends it at the deadline unless you already responded or accepted the dispute." | https://docs.stripe.com/disputes/smart-disputes | 2026-12-19 | High |
| S31 | The AI summary must be checked against the source documents | "An AI-generated dispute summary in the response form suggests what to address. Verify important details against the dispute information and any documents from the card issuer." | https://docs.stripe.com/disputes/responding | 2026-12-19 | High |
| S32 | Webhook signatures should be verified | "If you receive events at a webhook endpoint, verify webhook signatures before processing them to confirm they came from Stripe." | https://docs.stripe.com/disputes/responding | 2026-12-19 | High |

## Shopify

| # | Claim (paraphrase) | Verbatim quote | URL | Checked | Confidence |
|---|---|---|---|---|---|
| H1 | The response window is usually 7 to 21 days | "You have limited time, usually 7–21 days, to build your response." | https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process | 2026-12-19 | High (raw .md) |
| H2 | The deadline shows in store time zone, at 11:59 PM if no time is given | "The date that displays is in your store's timezone. If no specific time is displayed, then the deadline is 11:59 PM on the date that displays." | https://help.shopify.com/en/manual/payments/chargebacks/chargebacks-in-admin | 2026-12-19 | High (raw .md) |
| H3 | Shopify Payments adds order information automatically and submits on the due date | "If you use Shopify Payments, then order information from your Shopify admin is added to your chargeback response automatically. Your response submits to the credit card company on the due date, even if you don't add any evidence yourself." | https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process | 2026-12-19 | High (raw .md) |
| H4 | Some low-chance chargebacks are accepted automatically if you don't respond | "Some chargebacks are accepted automatically when the dispute details indicate a very low chance of winning and when you don't respond by the deadline." | https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process | 2026-12-19 | High (raw .md) |
| H5 | Shopify writes an AI defense by default, and the merchant can opt out | "a defense of your case is written for you by Shopify using AI." / "The defense is added to your response by default." | https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process | 2026-12-19 | High (raw .md) |
| H6 | Automatic evidence comes only from the admin, so the merchant must add its own | "The evidence that's included automatically comes only from your Shopify admin." | https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process | 2026-12-19 | High (raw .md) |
| H7 | An early submission locks the evidence | "If you submit your response early, then you can't make any further edits to your evidence." | https://help.shopify.com/en/manual/payments/chargebacks/chargebacks-in-admin | 2026-12-19 | High (raw .md) |
| H8 | Shopify doesn't decide outcomes | "Shopify doesn't decide chargeback outcomes. The customer's bank and credit card company make a decision based on the evidence that you submit." | https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process | 2026-12-19 | High (raw .md) |
| H9 | Review takes up to 75 days, and the decision is final with no appeal | "This can take up to 75 days after you submit." / "there's no appeal process and the decision is final." | https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process | 2026-12-19 | High (raw .md) |
| H10 | The amount and fee are withdrawn and are returned if you win | "If you end up winning the dispute, then the full amount (including the chargeback fee) is returned to you." | https://help.shopify.com/en/manual/payments/chargebacks/chargebacks-in-admin | 2026-12-19 | High (raw .md) |
| H11 | You can't refund during an open chargeback | "You can't issue a refund after a cardholder initiates a chargeback." | https://help.shopify.com/en/manual/payments/chargebacks/resolve-chargeback | 2026-12-19 | High (raw .md) |
| H12 | Inquiry: a full refund ends it, a partial refund doesn't | "If you issue a partial refund, then a full chargeback can still occur." | https://help.shopify.com/en/manual/payments/chargebacks/resolve-chargeback | 2026-12-19 | High (raw .md) |
| H13 | Accepting returns the amount, and the fee is not refunded | "The disputed amount is returned to the customer, and you aren't refunded for the chargeback fee." | https://help.shopify.com/en/manual/payments/chargebacks/resolve-chargeback | 2026-12-19 | High (raw .md) |
| H14 | Still submit evidence if the customer says they withdrew | "Even when the customer agrees to drop the chargeback or inquiry, you should still submit evidence to prove that the customer has withdrawn their chargeback or inquiry claim." | https://help.shopify.com/en/manual/payments/chargebacks/resolve-chargeback | 2026-12-19 | High (raw .md) |
| H15 | Credit not processed evidence includes the refund transaction record | "Refund transaction record: If you issued the refund, then provide the transaction log with timestamps, amount, and confirmation number." | https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process | 2026-12-19 | High (raw .md) |
| H16 | Dev API: ShopifyPaymentsDispute has `evidenceDueBy` | "The deadline for evidence submission." | https://shopify.dev/docs/api/admin-graphql/latest/objects/ShopifyPaymentsDispute | 2026-12-19 | Medium |
| H17 | Dev API: the disputeEvidenceUpdate mutation and its scope | "Updates the evidence package for a Shopify Payments dispute." / "Requires `write_shopify_payments_dispute_evidences` access scope." | https://shopify.dev/docs/api/admin-graphql/latest/mutations/disputeEvidenceUpdate | 2026-12-19 | Medium |
| H18 | Webhook topics disputes/create and disputes/update exist (sample payloads only, no prose description) | (no descriptive sentence; topics listed with payloads containing `evidence_due_by`) | https://shopify.dev/docs/api/webhooks/latest?reference=graphql&topic=disputes/create | 2026-12-19 | Medium |

## PayPal

| # | Claim (paraphrase) | Verbatim quote | URL | Checked | Confidence |
|---|---|---|---|---|---|
| P1 | Disputes are internal (Resolution Center) or external (card issuer) | "When a buyer files a dispute with their bank or card issuer, it becomes an external dispute (or external case)." | https://developer.paypal.com/docs/disputes/ | 2026-12-19 | High (raw HTML) |
| P2 | 20 days to resolve directly, and PayPal decides within 10 days after escalation | "The buyer and merchant have up to 20 days to resolve the disputes amicably." / "If either party escalates the dispute to PayPal, it will review the case and adjudicate within 10 days based on the evidence from both parties." | https://developer.paypal.com/docs/disputes/ | 2026-12-19 | High (raw HTML) |
| P3 | Claim stage: PayPal requests evidence | "Once the dispute is escalated to a claim, PayPal requests the evidence from both parties, and reviews the submitted evidence." | https://developer.paypal.com/docs/disputes/ | 2026-12-19 | High (raw HTML) |
| P4 | External disputes are decided by the issuer | "For external disputes, the bank or card issuer adjudicates the case and communicates the resolution to PayPal." | https://developer.paypal.com/docs/disputes/ | 2026-12-19 | High (raw HTML) |
| P5 | Disputes API endpoints: accept-claim and provide-evidence | "Accepts liability for a claim, by ID." / "Provides evidence for a dispute, by ID." | https://developer.paypal.com/docs/api/customer-disputes/v1/ | 2026-12-19 | Medium |
| P6 | Webhooks | "CUSTOMER.DISPUTE.CREATED A dispute is created." / "CUSTOMER.DISPUTE.UPDATED A dispute is updated." / "CUSTOMER.DISPUTE.RESOLVED A dispute is resolved." | https://developer.paypal.com/api/rest/webhooks/event-names/ | 2026-12-19 | High (raw HTML) |

## Card network (Visa)

Source: "Visa Dispute Management Guide for Merchants", based on Visa Rules as of October 2026. The usa.visa.com PDF is byte-identical to the by.visa.com copy.

| # | Claim (paraphrase) | Verbatim quote | URL | Checked | Confidence |
|---|---|---|---|---|---|
| V1 | A dispute is a reversal of the transaction value by the issuer | "Disputes refer to the reversal of the value (or partial value) of a transaction by the card issuer" | https://www.visa.com/en-us/support/business/dispute-resolution | 2026-12-19 | Medium |
| V2 | Visa administers the framework, and disputes run through issuers and acquirers | "While Visa administers the dispute framework, disputes are processed through issuers and acquirers." | https://usa.visa.com/content/dam/VCOM/global/support-legal/documents/merchants-dispute-management-guidelines.pdf | 2026-12-19 | High (PDF text) |
| V3 | Timing is critical, and late or wrong-stage evidence may not be considered | "Information / evidence that is incomplete, inaccurate, or provided outside the applicable stage may not be eligible for further consideration later in the process." | same PDF | 2026-12-19 | High (PDF text) |
| V4 | Four Visa categories: 10 Fraud, 11 Authorization, 12 Processing Errors, 13 Consumer Disputes | "Fraud Disputes (Category 10)" ... "Consumer Disputes Category (Category 13)" | same PDF | 2026-12-19 | High (PDF text) |
| V5 | Address the real claim, not just the code | "your focus should be on understanding why the dispute was raised, not just the condition code itself." | same PDF | 2026-12-19 | High (PDF text) |
| V6 | CE3.0 is for 10.4 card-absent fraud and needs at least two prior transactions within 365 days and more than 120 days before the dispute | "In general, CE3.0 requires at least two prior transactions that:" / "Have been processed within 365 calendar days before the disputed transaction" / "Have been processed more than 120 calendar days before the dispute was submitted by the issuer" | same PDF | 2026-12-19 | High (PDF text) |
| V7 | CE3.0 guarantees no outcome | "CE3.0 does not guarantee that a dispute will be prevented, that a dispute response will be accepted, or that a specific outcome will occur" | same PDF | 2026-12-19 | High (PDF text) |
| V8 | Merchants should ask their acquirer about response timeframes | "What are the applicable response timeframes and documentation submission requirements?" | same PDF | 2026-12-19 | High (PDF text) |

## US regulator (CFPB, Regulation Z)

| # | Claim (paraphrase) | Verbatim quote | URL | Checked | Confidence |
|---|---|---|---|---|---|
| R1 | Non-delivery or non-acceptance of goods is a billing error under Reg Z 1026.13(a)(3) | "A reflection on or with a periodic statement of an extension of credit for property or services not accepted by the consumer or the consumer's designee, or not delivered to the consumer or the consumer's designee as agreed." | https://www.consumerfinance.gov/rules-policy/regulations/1026/13/ | 2026-12-19 | Medium |
| R2 | The billing error notice must be received within 60 days of the first statement showing the error (1026.13(b)(1)) | "no later than 60 days after the creditor transmitted the first periodic statement that reflects the alleged billing error." | https://www.consumerfinance.gov/rules-policy/regulations/1026/13/ | 2026-12-19 | Medium |
| R3 | CFPB consumer page on the 60-day written notice (fragment only, page last modified May 3, 2024) | "within 60 calendar days after the charge appeared on your statement." | https://www.consumerfinance.gov/ask-cfpb/how-do-i-dispute-a-charge-on-my-credit-card-bill-en-61/ | 2026-12-19 | Medium. The wording differs from Reg Z (which counts from statement transmittal), so prefer R2. |

## AI output reliability

| # | Claim (paraphrase) | Verbatim quote | URL | Checked | Confidence |
|---|---|---|---|---|---|
| A1 | LLM output can be fabricated or inaccurate | "Language and vision model responses can generate nonsensical content or fabricate content that might sound reasonable but is inaccurate with respect to external validation sources." | https://learn.microsoft.com/en-us/azure/ai-foundry/responsible-ai/openai/transparency-note | 2026-12-19 | Medium |

## Deliberately not used

- PayPal Help Center (paypal.com/us/cshelp ... help246, dispute vs claim vs chargeback): HTTP 403. Not used.
- Mastercard Chargebacks Made Simple Guide (mastercard.com PDF): HTTP 403 via WebFetch and "Access Denied" via curl. The mastercard.com.au Chargeback Guide PDF was also "Access Denied". The mastercard.us copy dated 2018 is stale and was not fetched. No Mastercard facts are used.
- usa.visa.com/run-your-business/merchant-support/merchant-disputes.html: HTTP 404.
- eCFR 12 CFR 1026.13: redirected to a federalregister.gov unblock page. The CFPB-hosted regulation page was used instead.
- consumerfinance.gov via curl: Access Denied. The WebFetch copy was used (medium confidence).
- The WebSearch summary of CFPB steps (30-day acknowledgement, 90-day investigation): not opened on a primary page, so not used.
- Stripe fee amounts: not quoted. The docs refer to stripe.com/pricing and contracts.
- Stripe Radar win-likelihood percentages (best-practices page): Stripe's own model estimates, not general facts. Avoid, or attribute explicitly.
- Stripe "Fraudulent disputes account for over half of all disputes" (best-practices page): unsourced Stripe statement. Attribute it to Stripe if used at all.
