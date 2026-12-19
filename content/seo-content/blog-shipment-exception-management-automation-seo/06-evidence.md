# 06 - Evidence: Shipment Exception Management Automation

Checked: 2026-12-19. Every quote below was copied from the page or file named in the URL column. Short quotes are fragments of longer sentences where noted with "...". Confidence: High = seen in full page or file text; Medium = seen only through a partial or JS-rendered view (WebFetch extraction of a rendered page, quoted in fragments).

Note on method: GitHub YAML files (UPS) and the USPS PDF were downloaded and read as full text, so their quotes are High. shopify.dev, developer.fedex.com, ftc.gov, faq.usps.com, aftership.com and learn.microsoft.com pages were read through a fetch tool that returns rendered text in fragments. The text was clearly from the page, but the full page was not inspected by eye, so those quotes are marked Medium unless the passage was returned as a complete sentence.

## UPS

| # | Claim (paraphrase) | Verbatim quote | URL | Checked | Confidence |
|---|---|---|---|---|---|
| UPS-1 | Track API returns current status, activity, and expected delivery | "The Track API helps retrieves current status of shipments such as Small Package 1Z, Infonotice, Mail Innovations, FGV, or UPS Freight shipments using the package number or the reference number. The tracking response data typically includes package movements/activities, destination UPS access point information, expected delivery dates/times, etc." | https://github.com/UPS-API/api-documentation/blob/main/Tracking.yaml | 2026-12-19 | High |
| UPS-2 | Tracking data has a 120-day retention period | "Data is rolled off after the 120 day retention period and may not be returned in the response after the retention period." | https://github.com/UPS-API/api-documentation/blob/main/Tracking.yaml | 2026-12-19 | High |
| UPS-3 | Activities are returned newest first | "Container with all activities associated with the package. Activities are returned in chronological order, with the most recent activity first." | https://github.com/UPS-API/api-documentation/blob/main/Tracking.yaml | 2026-12-19 | High |
| UPS-4 | Status carries a type and a code (example type "X") | `type`: "The activity status type." (example: X); `code`: "The current status code." (example: SR); `statusCode`: "The activity package detail status code see API Codes for possible values." | https://github.com/UPS-API/api-documentation/blob/main/Tracking.yaml | 2026-12-19 | High |
| UPS-5 | Delivery date types include scheduled, rescheduled, delivered | "Valid values: SDD - Scheduled Delivery Date RDD - Rescheduled Delivery Date DEL - Delivered Date" | https://github.com/UPS-API/api-documentation/blob/main/Tracking.yaml | 2026-12-19 | High |
| UPS-6 | Delivery time windows (estimated, confirmed, imminent) | "EOD - End of Day CMT - Commit Time EDW - Estimated Delivery Window ** CDW - Confirmed Delivery Window ** IDW - Imminent Delivery Window ** DEL - Delivered Time" | https://github.com/UPS-API/api-documentation/blob/main/Tracking.yaml | 2026-12-19 | High |
| UPS-7 | Milestones show which is the current state | "The indication if the milestone represents the current state of the package." | https://github.com/UPS-API/api-documentation/blob/main/Tracking.yaml | 2026-12-19 | High |
| UPS-8 | Status descriptions are translated by locale (text varies; codes are stable) | "Note that this field will be translated based on the locale provided in the request." | https://github.com/UPS-API/api-documentation/blob/main/Tracking.yaml | 2026-12-19 | High |
| UPS-9 | Track Alert pushes updates, no polling required | "Updates are pushed to the user as soon as available with no constant polling required, thereby improving operational efficiency." | https://github.com/UPS-API/api-documentation/blob/main/UPSTrackAlert.yaml | 2026-12-19 | High |
| UPS-10 | Track Alert: subscription created per tracking number | "This endpoint takes a list of tracking numbers and creates a subscription for each." | https://github.com/UPS-API/api-documentation/blob/main/UPSTrackAlert.yaml | 2026-12-19 | High |
| UPS-11 | Track Alert webhook POST; not every field populated | "This HTTPS POST request will send information about a new tracking event in the system. Please ensure the webhook URL provided in the subscription request is ready to receive this POST request. Note that not every field will have a value in each message." | https://github.com/UPS-API/api-documentation/blob/main/UPSTrackAlert.yaml | 2026-12-19 | High |
| UPS-12 | Track Alert activity status types | "The current activity status type." with values: D "Delivery"; I "On the Way"; M "Manifest"; MV "Manifest Void"; U "Updated Delivery Date or Time"; X "Package Exception" | https://github.com/UPS-API/api-documentation/blob/main/UPSTrackAlert.yaml | 2026-12-19 | High |
| UPS-13 | Track Alert carries original scheduled date and actual delivery date | "Original scheduled delivery date of the package. Format: YYYYMMDD"; "Actual delivery date of the package. Format: YYYYMMDD (This field is blank until the delivery event occurs)" | https://github.com/UPS-API/api-documentation/blob/main/UPSTrackAlert.yaml | 2026-12-19 | High |
| UPS-14 | Track Alert v2 recommended for new integrations | "The current version of the Track Alert API is v2. While v1 remains supported, we recommend using v2 for all new integrations and future development." | https://github.com/UPS-API/api-documentation/blob/main/UPSTrackAlert.yaml | 2026-12-19 | High |

Not found: the Tracking.yaml file does not list P (pickup) or RS (returned to shipper) as status types. Do not claim them for UPS.

## FedEx

| # | Claim (paraphrase) | Verbatim quote | URL | Checked | Confidence |
|---|---|---|---|---|---|
| FDX-1 | Track API covers multiple FedEx services | "FedEx tracking services provide accurate, real-time visibility for shipments across FedEx Express®, FedEx Ground®, FedEx Home Delivery®, FedEx Freight®, and FedEx Ground® Economy (formerly FedEx SmartPost®)." | https://developer.fedex.com/api/en-pk/catalog/track/docs.html | 2026-12-19 | Medium |
| FDX-2 | Up to 30 tracking numbers per request | "Limit the number of tracking numbers in a single–track request to 30." | https://developer.fedex.com/api/en-pk/catalog/track/docs.html | 2026-12-19 | Medium |
| FDX-3 | Delay detail: ON_TIME / EARLY / DELAYED with category | "...will have value as ON_TIME and EARLY respectively." / "If your packages are delayed due to any reason, the tracking response will provide you the required delay details (if any) with reason." / "...will have value as DELAYED along with delay category (type) such due to WEATHER" | https://developer.fedex.com/api/en-pk/catalog/track/docs.html | 2026-12-19 | Medium |
| FDX-4 | Definition of delivery exception | "a delivery exception (unexpected events that could possibly interrupt package movement or delivery)" | https://developer.fedex.com/api/en-us/catalog/track/docs.html | 2026-12-19 | Medium |
| FDX-5 | Email notification events include exceptions | "Notification events (ON_DELIVERY, ON_ESTIMATED_DELIVERY, ON_EXCEPTION, ON_TENDER.)" / "FedEx offers email notification for the shipment being created, for estimated delivery, Tendered, for any Exception and delivery." | https://developer.fedex.com/api/en-pk/catalog/track/docs.html | 2026-12-19 | Medium |
| FDX-6 | Estimated Delivery Time Window is based on historical data | "The FedEx Estimated Delivery Time Window (EDTW) helps recipients plan their schedules by providing a time range for shipment deliveries based on historical data of shipments delivered in the location requested by the customer." | https://developer.fedex.com/api/en-pk/catalog/track/docs.html | 2026-12-19 | Medium |
| FDX-7 | Authenticated Delivery shipments not visible in Track API; use AIV subscription | "Shipment status and scan details for FedEx Authenticated Delivery enabled shipments are not available" / "Developers can use FedEx Advanced Integrated Visibility account number-based subscriptions to track these shipments." | https://developer.fedex.com/api/en-pk/catalog/track/docs.html | 2026-12-19 | Medium |
| FDX-8 | Master tracking number returns child packages | "Tracking by master tracking number returns the tracking data of all the associated child tracking numbers." | https://developer.fedex.com/api/en-us/catalog/track/docs.html | 2026-12-19 | Medium |
| FDX-9 | AIV pushes tracking via webhook | "FedEx Advanced Integrated Visibility delivers near real-time tracking push notifications directly to your servers via webhook technology." | https://developer.fedex.com/api/en-us/catalog/shipment-visibility-webhook/docs.html | 2026-12-19 | Medium |
| FDX-10 | Failed webhook events can be retrieved within 7 days | "Learn how FedEx retries failed webhook events and how to retrieve missed data using the retry mechanism within 7 days." | https://developer.fedex.com/api/en-us/catalog/shipment-visibility-webhook/docs.html | 2026-12-19 | Medium |
| FDX-11 | AIV pushes updates when estimated delivery changes | "Get updates pushed when estimated delivery date or estimated delivery time window changes.." | https://developer.fedex.com/api/en-dz/catalog/tracking-number-subscription.html | 2026-12-19 | Medium |
| FDX-12 | AIV account subscriptions cover inbound, outbound, third party | "Event updates pushed for every shipment matched with the subscribed accounts (inbound, outbound or bill to third party)." | https://developer.fedex.com/api/en-dz/catalog/tracking-number-subscription.html | 2026-12-19 | Medium |
| FDX-13 | AIV is a paid (Advanced) tier | Feature table lists "Near Real Time Track Event Push (Webhooks)" in the Advanced tier marked "($)" | https://developer.fedex.com/api/en-us/webhookmarketing.html | 2026-12-19 | Medium |
| FDX-14 | Eligible services (service description) | "“Eligible Services” means the following Transportation Services: U.S. domestic, Canada domestic" | https://developer.fedex.com/api/en-us/legal/ShipmentVisibilityWebhookServiceDescription.html | 2026-12-19 | Medium |

Not found on any English FedEx page opened: the DE / SE / CD / DD / DY / RS / OD / DL event-code table. A search snippet showed DE and SE on a Swedish-locale page only; not opened, not used. Also not confirmed on an opened page: fdx-signature HMAC, "order not guaranteed", "U.S.-based accounts only", 100-webhook / 1000-number limits (these appeared only in search-result summaries). Do not use them.

## Shopify

| # | Claim (paraphrase) | Verbatim quote | URL | Checked | Confidence |
|---|---|---|---|---|---|
| SHO-1 | FulfillmentEventStatus values (API 2026-10) | ATTEMPTED_DELIVERY "A delivery was attempted."; CARRIER_PICKED_UP "The fulfillment has been picked up by the carrier."; CONFIRMED "The fulfillment is confirmed. This is the default value when no other information is available."; DELAYED "The fulfillment is delayed."; DELIVERED "The fulfillment was successfully delivered."; FAILURE "The fulfillment request failed."; IN_TRANSIT "The fulfillment is in transit."; LABEL_PRINTED "A purchased shipping label has been printed."; LABEL_PURCHASED "A shipping label has been purchased."; OUT_FOR_DELIVERY "The fulfillment is out for delivery."; READY_FOR_PICKUP "The fulfillment is ready to be picked up." | https://shopify.dev/docs/api/admin-graphql/latest/enums/FulfillmentEventStatus | 2026-12-19 | Medium |
| SHO-2 | FulfillmentEvent object | "A tracking event that records the status and location of a fulfillment at a specific point in time." / "Fulfillment events provide a chronological history of a package's journey from shipment to delivery." | https://shopify.dev/docs/api/admin-graphql/latest/objects/FulfillmentEvent | 2026-12-19 | Medium |
| SHO-3 | FulfillmentEvent fields | happenedAt: "The time at which this fulfillment event happened."; createdAt: "The date and time when the fulfillment event was created."; estimatedDeliveryAt: "The estimated delivery date and time of the fulfillment."; message: "A message associated with this fulfillment event."; status: "The status of this fulfillment event." | https://shopify.dev/docs/api/admin-graphql/latest/objects/FulfillmentEvent | 2026-12-19 | Medium |
| SHO-4 | Fulfillment object and fields | "A shipment of one or more items from an Order."; "Multiple fulfillments can exist for a single order when items either ship separately or from different locations."; displayStatus: "Human readable display status for this fulfillment."; estimatedDeliveryAt: "The estimated date that this fulfillment will arrive."; inTransitAt: "The date and time when the fulfillment went into transit."; deliveredAt: "The date that this fulfillment was delivered." | https://shopify.dev/docs/api/admin-graphql/latest/objects/Fulfillment | 2026-12-19 | Medium |
| SHO-5 | Webhook topics for fulfillment events | "The webhook topic for `fulfillment_events/create` events. Occurs whenever a fulfillment event is created." "Requires the `read_fulfillments` scope." / "The webhook topic for `fulfillments/update` events. Occurs whenever a fulfillment is updated." | https://shopify.dev/docs/api/admin-graphql/latest/enums/WebhookSubscriptionTopic | 2026-12-19 | Medium |
| SHO-6 | Webhooks can arrive more than once | "Shopify minimizes duplicate deliveries, but your app might receive the same webhook more than once" / "Use `X-Shopify-Webhook-Id` to deduplicate individual deliveries." | https://shopify.dev/docs/apps/build/webhooks/ignore-duplicates | 2026-12-19 | Medium |
| SHO-7 | Ordering not guaranteed | "Shopify doesn't guarantee ordering within a topic, or across different topics for the same resource." | https://shopify.dev/docs/apps/build/webhooks/best-practices | 2026-12-19 | Medium |
| SHO-8 | Verify HMAC and ignore duplicates | "Verify HMAC signatures and ignore duplicate deliveries using `X-Shopify-Webhook-Id`." | https://shopify.dev/docs/apps/build/webhooks/best-practices | 2026-12-19 | Medium |

## USPS (official usps.com domains only)

| # | Claim (paraphrase) | Verbatim quote | URL | Checked | Confidence |
|---|---|---|---|---|---|
| USPS-1 | Hold for Pickup: second notice timing | "If the item has not been picked up within 5 days (3 days for Priority Mail Express®)" (followed by another notification attempt) | https://faq.usps.com/articles/Knowledge/Hold-for-Pickup-Service | 2026-12-19 | Medium |
| USPS-2 | Hold for Pickup: return to sender after hold | "If not picked up within 15 days (5 days for Priority Mail Express), the item is returned to sender" | https://faq.usps.com/articles/Knowledge/Hold-for-Pickup-Service | 2026-12-19 | Medium |
| USPS-3 | Event 02 Notice Left customer text | "We attempted to deliver your item at TIME on DATE in CITY, STATE ZIPCODE. You may arrange redelivery by using the Schedule a Redelivery feature on this page or may pick up the item at the Post Office indicated on the notice beginning NEXTDAY. If this item is unclaimed by RETURN DATE then it will be returned to sender." | https://postalpro.usps.com/mnt/glusterfs/2026-04/PTR%20Event%20Descriptions_April%202026.pdf | 2026-12-19 | High (text reassembled from one column of a tabular PDF) |
| USPS-4 | Event 04 Refused | "Your item was refused by the addressee at TIME on DATE in CITY, STATE ZIPCODE" | same PDF | 2026-12-19 | High |
| USPS-5 | Event 27 Unclaimed hold period | "A notice and reminder were left but no one claimed the item before the DMM stipulated hold period (typically 15 to 30 days) was over" | same PDF | 2026-12-19 | High (column reassembly) |
| USPS-6 | Return to sender reasons (events 21-26) | "Some component of the delivery address was missing or invalid."; "There is not enough information in the address to make a delivery"; "The addressee has moved and no forwarding order is active" | same PDF | 2026-12-19 | High (column reassembly) |
| USPS-7 | Event 57 Weather delay | "We were unable to attempt delivery of your item on DATE at TIME in CITY, STATE ZIPCODE due to hazardous or unsafe weather conditions. Your item will go out for delivery on the next business day as conditions permit." | same PDF | 2026-12-19 | High (column reassembly) |
| USPS-8 | Event 08 Missent | "...the next mail dispatch after it was routed incorrectly." (event "MISSENT", customer text "Processing at USPS Facility") | same PDF | 2026-12-19 | High |

## AfterShip (third-party normalization layer example)

| # | Claim (paraphrase) | Verbatim quote | URL | Checked | Confidence |
|---|---|---|---|---|---|
| AS-1 | Normalized status: Exception | "There is an issue with the shipment which may result in a change in the scheduled delivery date or terminate the delivery of the shipment" | https://support.aftership.com/en/article/learn-about-delivery-status-w8k45x | 2026-12-19 | Medium |
| AS-2 | Normalized status: Attempt Failed | "The shipment could not be delivered to the recipient during the delivery attempt made by the shipping carrier." | same | 2026-12-19 | Medium |
| AS-3 | Normalized status: Expired / Pending | "No tracking information has been received for this shipment in the last 30 days." / "No information is available on the carrier website, or the tracking number has not been tracked yet." | same | 2026-12-19 | Medium |
| AS-4 | Agent detects and investigates exceptions | "AfterShip Agent automatically detects shipment exceptions, including situations that carriers may not clearly report yet." / "It investigates the issue using shipment events, carrier patterns, delivery risks" | https://support.aftership.com/en/tracking/articles/15441341-handle-exception-shipments-with-aftership-agent | 2026-12-19 | Medium |
| AS-5 | Preset exception types | "Pre-transit delay, Stuck in transit, Delayed," and "Potentially lost" | same | 2026-12-19 | Medium |
| AS-6 | Human approval required | "operates entirely in Copilot mode. Every action requires manual review and approval before execution." | same | 2026-12-19 | Medium |
| AS-7 | Agent limitations | "AfterShip Agent only sends messages to customers. It doesn't receive, route, or manage customer replies." / "Flagging a shipment with a custom exception does not change its tracking status." | same | 2026-12-19 | Medium |

## FTC Mail, Internet, or Telephone Order Merchandise Rule

| # | Claim (paraphrase) | Verbatim quote | URL | Checked | Confidence |
|---|---|---|---|---|---|
| FTC-1 | Reasonable basis for shipping time; 30 days default | "If you make no shipment statement, you must have a reasonable basis for believing that you can ship within 30 days." | https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule | 2026-12-19 | Medium |
| FTC-2 | Seller must seek consent to delay | "When you learn that you cannot ship on time, you must decide whether you will ever be able to ship the order." / "If you decide you can ship the order later, you must seek the customer's consent to the delay." | same | 2026-12-19 | Medium |
| FTC-3 | Cannot ship: cancel and refund | "If you decide that you cannot, you must promptly cancel the order and make a full refund." | same | 2026-12-19 | Medium |
| FTC-4 | Delay notice contents | "a definite revised shipment date or, if unknown, a statement that you are unable to provide a revised shipment date;" / "the customer can cancel the order and obtain a full and prompt refund" | same | 2026-12-19 | Medium |
| FTC-5 | Notice timing | "no notification to the customer can take longer than the time you originally promised or, if no time was promised, 30 days." | same | 2026-12-19 | Medium |

Scope note for the writer: this Rule is about the seller's ability to ship (pre-dispatch delays). It does not govern carrier delays after the package is handed over. Use it only for the "we cannot ship on time" case, and only as a pointer, not legal advice.

## AI limitation (Microsoft)

| # | Claim (paraphrase) | Verbatim quote | URL | Checked | Confidence |
|---|---|---|---|---|---|
| MS-1 | Models can fabricate plausible but inaccurate content | "Language and vision model responses can generate nonsensical content or fabricate content that might sound reasonable but is inaccurate with respect to external validation sources. Even when drawing responses from trusted source information, responses might misrepresent that content." | https://learn.microsoft.com/en-us/azure/ai-foundry/responsible-ai/openai/transparency-note | 2026-12-19 | High (returned as complete passage) |

## Deliberately not used / could not open

- https://developer.ups.com/api/reference/tracking/appendix - HTTP 403. UPS status codes appendix not seen; no UPS exception-code descriptions used.
- https://developer.ups.com/tag/Tracking?loc=en_US - not fetched (same host returned 403); GitHub OpenAPI used instead.
- https://www.ups.com/us/en/support/tracking-support/delivery-exceptions.page - Access Denied. No UPS consumer definition of "delivery exception" used.
- https://www.fedex.com/en-us/customer-support/faqs/tracking/package-tracking/what-does-delivery-exception-mean.html - permission error page. Not used.
- https://developer.fedex.com/api/en-wf/guides/api-reference.html and /en-us/ equivalent - only the heading rendered; no event-code table seen. FedEx DE/SE/CD/DY/RS/OD/DL codes NOT verified; do not cite them.
- FedEx AIV details seen only in search summaries (fdx-signature HMAC, out-of-order delivery, U.S.-only, monthly fee, 100 webhooks / 1000 numbers) - not confirmed on an opened page; not used.
- https://www.aftership.com/docs/tracking/enum/delivery-statuses and /delivery-sub-statuses - HTTP 403. AfterShip API tags (InfoReceived, AttemptFail_001, Exception_013 etc.) seen only in search summaries; not used. Use the support-page labels (AS-1 to AS-3) instead.
- https://faq.usps.com/s/article/Redelivery-The-Basics - page did not render. USPS "no automatic redelivery" claim not used.
- https://developers.usps.com/trackingv3 - did not render; USPS Tracking API fields not verified. USPS/api-examples GitHub repo has no tracking spec.
- https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-435 - redirected to a bot check (unblock.federalregister.gov); not followed. FTC business guide used instead.
- https://shopify.dev/docs/apps/build/webhooks/verify - 404. HMAC point taken from the best-practices page (SHO-8).
- FulfillmentDisplayStatus enum values - not opened; not used.
- Any delivery-failure rates, costs, or recovery percentages - excluded by brief.
