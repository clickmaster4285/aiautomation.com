# Evidence file: data reconciliation between systems

Date checked: 18 December 2026.

Method: each page was fetched directly from the official domain (WebFetch, and where the summariser would not quote long sentences, a raw `curl` of the same official URL with the HTML tags stripped). Quotes below are copied from the page text. Curly apostrophes may appear as straight ones. Search snippets, trade press and blogs were not used as evidence.

---

## 1. Shopify: do not rely only on webhooks; reconciliation jobs; ordering; duplicates

Status: **VERIFIED**

URL: https://shopify.dev/docs/apps/build/webhooks/best-practices

- Under the heading "Implement reconciliation jobs": "Your app shouldn't rely on receiving data from Shopify webhooks."
- "Webhook delivery isn't always guaranteed, and your app can miss or mishandle events for other reasons, such as handler failures or downtime."
- "For redundancy, use reconciliation jobs to periodically fetch data from Shopify so that your app stays consistent with Shopify's data."
- Under the heading "Ordering event data": "As with other webhook systems, Shopify doesn't guarantee ordering within a topic, or across different topics for the same resource."
- "Verify HMAC signatures and ignore duplicate deliveries using X-Shopify-Webhook-Id."

URL: https://shopify.dev/docs/apps/build/webhooks/verify-deliveries

- Under the heading "Ignoring duplicates": "Shopify minimizes duplicate deliveries, but your app might receive the same webhook more than once, for example after a network timeout or a retry."

---

## 2. Stripe webhooks: duplicates, ordering, retry window, fetching missing data

Status: **VERIFIED**

URL: https://docs.stripe.com/webhooks

- Duplicates: "Webhook endpoints might occasionally receive the same event more than once. You can guard against duplicated event receipts by logging the event IDs you've processed, and then not processing already-logged events."
- Duplicates (separate objects): "In some cases, two separate Event objects are generated and sent. To identify these duplicates, use the ID of the object in `data.object` along with the `event.type`."
- Ordering: "Stripe doesn't guarantee the delivery of events in the order that they're generated."
- Ordering: "Make sure that your event destination isn't dependent on receiving events in a specific order."
- Timestamps: "Snapshot events record `created` in seconds, so distinct events can share a timestamp. Don't use `created` to determine event order or whether you've already processed an event."
- Catching up: "You can also use the API to retrieve any missing objects."
- Retries (live mode): "Stripe attempts to deliver events to your destination for up to three days with an exponential back off in live mode."
- Retries (sandbox): "We retry event deliveries created in a sandbox three times over the course of a few hours."
- Manual retries: "In the Stripe Dashboard, click **Resend** when looking at a specific event. This works for up to 15 days after the event creation." and, for the Stripe CLI, "This works for up to 30 days after the event creation."
- Async processing: "Configure your handler to process incoming events with an asynchronous queue."

Note: the page does not have a stand-alone "list events to reconcile" section. The supported claim is "use the API to retrieve any missing objects".

---

## 3. HubSpot webhooks: retry behaviour

Status: **VERIFIED** (on the current versioned guide)

URL: https://developers.hubspot.com/docs/api-reference/2026-03/webhooks/guide

- "HubSpot will attempt to re-send failed notifications up to 10 times."
- "These retries will be spread out over the next 24 hours, with varying delays between requests."
- Retry triggers (list items): "HubSpot cannot open an HTTP connection to the provided webhook URL."; "your service takes longer than five seconds to send back a response to a batch of notifications."; "your service responds with any HTTP status code (4xx or 5xx)."
- Ordering: "HubSpot does not guarantee that you'll receive these notifications in the order they occurred."
- "Use the `occurredAt` property for each notification to determine when the event that triggered the notification occurred."
- Concurrency: "This concurrency limit is the maximum number of in-flight requests that HubSpot will attempt at a time."

Note: https://developers.hubspot.com/docs/api/webhooks now covers the "Webhooks journal and management APIs (BETA)" and does NOT state the retry count. Cite the 2026-03 guide URL above. The retry rule applies to HubSpot app webhook subscriptions. Other HubSpot webhook features (for example workflow actions) behave differently. Do not generalise it to every HubSpot product.

---

## 4. GitHub: failed deliveries are not redelivered automatically

Status: **VERIFIED**

URL: https://docs.github.com/en/webhooks/using-webhooks/handling-failed-webhook-deliveries

- "GitHub does not automatically redeliver failed deliveries."
- A delivery counts as failed if your server "takes longer than 10 seconds to respond, GitHub will record the delivery as a failure" (fragment; quote it as a fragment only).

URL: https://docs.github.com/en/webhooks/testing-and-troubleshooting-webhooks/redelivering-webhooks

- "You can redeliver webhook deliveries that occurred in the past 3 days."

---

## 5. WorkOS: data reconciliation, events vs state

Status: **VERIFIED**

URL: https://workos.com/docs/events/data-syncing/data-reconciliation

- "While the events API makes it easier to keep your app in sync with WorkOS, there may still be cases where your app gets out of sync. For example, your app may have a bug in its event processing logic or in rarer cases, may experience some data loss."
- "Data reconciliation refers to the process of comparing and aligning the state of objects between WorkOS and your app to ensure consistency."
- "Depending on the scope of the issue, you can reconcile your app state by either replaying events from the events API or by using the WorkOS state API."
- "In general, reconciling state changes between WorkOS and your app using the events API is simplest."
- "Your app may perform data reconciliation by syncing state via the WorkOS state APIs e.g., in disaster recovery scenarios."
- "Data reconciliation using state APIs requires performing diffs to identify deletions to ensure the correct state is maintained."
- "This introduces additional complexity, making it essential to carefully design and test the reconciliation process."
- "Periodic reconciliation Is the regular process of comparing and synchronizing data between systems to ensure accuracy and consistency." (the capital "Is" is on the page, which renders it as a term and definition)
- "Additionally, consider the specific characteristics of your app to determine the frequency and scope of periodic reconciliation."
- "Its reconcile command performs the state API comparison described above: it diffs the ids in your mirror against WorkOS, reports missed creates and missed deletes, and repairs them with --repair."

---

## 6a. QuickBooks Online Accounting API: Change Data Capture (CDC)

Status: **VERIFIED** (on Intuit's static docs mirror; the main developer.intuit.com page is a JS shell)

URL (official, Intuit-owned static rendering): https://static.developer.intuit.com/output_html/qbo/docs/learn/explore-the-quickbooks-online-api/change-data-capture.html
Canonical page (JS shell, could not be read): https://developer.intuit.com/app/developer/qbo/docs/learn/explore-the-quickbooks-online-api/change-data-capture

- "This returns the full payload for entities that changed within the specified "look-back" period."
- "CDC operations can track changes within the last 30 days."
- "Server responses can handle a maximum of 1,000 objects."
- "Deleted entities return a Deleted value for the status field."

Caution: the static mirror may lag the live page. Before publishing, check that the 30-day and 1,000-object limits still appear on the live API reference (https://developer.intuit.com/app/developer/qbo/docs/api/accounting/all-entities/changedatacapture) in a browser.

## 6b. Xero Accounting API: If-Modified-Since

Status for developer.xero.com: **NOT VERIFIED** (the invoices page and the "Efficient data retrieval" page are JavaScript shells, and no text was returned by WebFetch or curl).

Alternative official source: **VERIFIED**. Xero's own OpenAPI spec, published by Xero in its GitHub organisation:
URL: https://raw.githubusercontent.com/XeroAPI/Xero-OpenAPI/master/xero_accounting.yaml (parameter `ifModifiedSince`, around line 19838)

- `in: header`, `name: If-Modified-Since`
- description: "Only records created or modified since this timestamp will be returned"

Use only the OpenAPI wording above, and attribute it to Xero's API specification. Do not quote the developer.xero.com wording, which could not be read (for example "use the If-Modified-Since header instead of using UpdatedDateUTC in a where clause", which was seen only in a search snippet).

---

## 7. Microsoft Graph delta query

Status: **VERIFIED** (page updated 14 May 2026)

URL: https://learn.microsoft.com/en-us/graph/delta-query-overview

- "Delta query, also called *change tracking*, enables applications to discover newly created, updated, or deleted entities without performing a full read of the target resource with every request."
- "Microsoft Graph applications can use delta query to efficiently synchronize changes with a local data store."
- "For future requests, the application uses the `@odata.deltaLink` URL to learn about changes to the resource."
- "Expect varying delays between the time a resource instance changes, and the time the tracked change is reflected in a delta query response." (good for timing windows)
- "Your application must be prepared for replays, which occur when the same change appears in subsequent responses."
- "Delta tokens are only valid for a specific period before the client application needs to run a full synchronization again." and "For directory objects, the limit is seven days."
- On `410 Gone`: "This status usually happens to prevent data inconsistency due to internal maintenance or migration of the target tenant, and is an indication that the application must restart with a full synchronization of the target tenant."
- "An app can use Microsoft Graph change notifications to subscribe to be notified when a specific resource changes. The application can then use delta query to request all changes since the last time it made the request."

(Dataverse change tracking was not checked. Not needed.)

---

## 8. UK Government Data Quality Framework: dimensions

Status: **VERIFIED**

URL: https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework

- Accuracy: "Accuracy describes the degree to which data matches reality." followed by "Bias in data may impact accuracy."
- Consistency: "Consistency describes the degree to which values in a data set do not contradict other values representing the same entity. For example, a mother's date of birth should be before her child's."
- Timeliness: "Timeliness describes the degree to which the data is an accurate reflection of the period that they represent, and that the data and its values are up to date."
- Completeness: "Completeness describes the degree to which records are present."
- Uniqueness: "Uniqueness describes the degree to which there is no duplication in records."
- Validity: "Validity describes the degree to which the data is in the range and format expected."

---

## 9. IBM: What is data reconciliation?

Status: **VERIFIED** (no published date shown; authors Judith Aquino and Alexandra Jonker, IBM Think)

URL: https://www.ibm.com/think/topics/data-reconciliation

- Definition: "Data reconciliation is the process of comparing and verifying information across systems to ensure data integrity, data accuracy and data consistency. It is a critical data management practice for maintaining data quality."
- Validation: "Data validation, on the other hand, is about verifying that data meets predefined rules or standards before it's used or stored."
- Distinction: "While reconciliation compares data across systems, validation ensures that individual data points are correct and usable."

---

## 10. AWS Builders' Library: idempotency and safe retries

Status: **VERIFIED**

URL: https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/

- "An idempotent operation is one where a request can be retransmitted or retried with no additional side effects, a property that is very beneficial in distributed systems."
- "We can significantly simplify client code by delivering a contract that allows the client to make a simplifying assumption that any error that isn't a validation error can be overcome by retrying the request until it succeeds."

---

## 11. Stripe idempotent requests

Status: **VERIFIED**

URL: https://docs.stripe.com/api/idempotent_requests

- "The API supports idempotency for safely retrying requests without accidentally performing the same operation twice."
- "When creating or updating an object, use an idempotency key. Then, if a connection error occurs, you can safely repeat the request without risk of creating a second object or performing the update twice."
- "A client generates an idempotency key, which is a unique key that the server uses to recognize subsequent retries of the same request."
- Retention: "For API v1, Stripe automatically removes keys after they're at least 24 hours old. If you reuse a key after Stripe removes it, Stripe treats the request as new."
- "The idempotency layer compares incoming parameters to those of the original request and errors if they're not the same to prevent accidental misuse."

Note: the 24-hour retention is stated for API v1 only.

---

## 12. NIST SP 800-53 Rev. 5, AU-3 Content of Audit Records

Status: **VERIFIED** (from NIST's official OSCAL catalog. The CSRC CPRT web viewer is a JS app and returned only its landing page.)

URL (NIST official OSCAL content, usnistgov GitHub): https://raw.githubusercontent.com/usnistgov/oscal-content/main/nist.gov/SP800-53/rev5/json/NIST_SP-800-53_rev5_catalog.json (control id `au-3`)
Human-readable reference to cite in the article: NIST SP 800-53 Rev. 5, control AU-3 (https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final)

- Control statement: "Ensure that audit records contain information that establishes the following:" a. "What type of event occurred;" b. "When the event occurred;" c. "Where the event occurred;" d. "Source of the event;" e. "Outcome of the event; and" f. "Identity of any individuals, subjects, or objects/entities associated with the event."
- Guidance: "Event outcomes include indicators of event success or failure and event-specific results, such as the system security and privacy posture after the event occurred."

---

## 13. GDPR Article 5(1)(d): accuracy principle

Status: **VERIFIED** on legislation.gov.uk (UK GDPR). EUR-Lex returned an empty response (blocked), so the EU text itself was not checked on this date.

URL: https://www.legislation.gov.uk/eur/2016/679/article/5

- Article 5(1)(d): personal data shall be "(d) accurate and, where necessary, kept up to date; every reasonable step must be taken to ensure that personal data that are inaccurate, having regard to the purposes for which they are processed, are erased or rectified without delay ('accuracy');"

Note: this is the UK GDPR as published on legislation.gov.uk. Attribute it as "UK GDPR Article 5(1)(d)" unless the EU text is checked on EUR-Lex separately (it is expected to be identical, but that was not verified today).

---

## Not verified / do not use

- **Xero developer.xero.com wording** (invoices page, "Efficient data retrieval for large organisations"): JS shell, not read. Do not quote the "use the If-Modified-Since header instead of using UpdatedDateUTC in a where clause" sentence or the "100k invoices" limit. Use only the Xero OpenAPI spec description in 6b.
- **HubSpot retry count on https://developers.hubspot.com/docs/api/webhooks**: that page (journal/management APIs beta) does not state it. Cite only the 2026-03 guide.
- **HubSpot "retry with exponential backoff for up to 3 days"**: seen only in a HubSpot blog search snippet, and it relates to a different feature. Do not use.
- **QuickBooks CDC on the live developer.intuit.com page**: JS shell. The figures come from Intuit's static mirror. Check them in a browser before publishing.
- **GDPR Article 5(1)(d) on EUR-Lex**: not checked (empty response). Attribute the quote to UK GDPR on legislation.gov.uk.
- **NIST AU-3 on the csrc.nist.gov CPRT viewer**: not readable. The text comes from NIST's OSCAL catalog.
- **Stripe "list events to catch up" guidance**: no such sentence was found on /webhooks. Use "You can also use the API to retrieve any missing objects" instead.
- **Microsoft Dataverse change tracking**: not checked.
- **QuickBooks CDC community claims** (for example "CDC doesn't show old and new values"): search snippets from community posts only. Do not use.
