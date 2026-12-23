// content/blog/data-reconciliation-between-systems.ts
// Research, keyword ownership and sources: STRATEGIC_BLOG_CONTENT_GAP_AUDIT.md (repo root, 18 Dec 2026) and
// content/seo-content/blog-data-reconciliation-between-systems-seo/ (01 brief, 02 competitors, 03 keywords, 06 evidence).
// Primary keyword: "data reconciliation between systems" (informational how-to). Lead secondary: "how to reconcile data
// between two systems". Angle: operational business apps after integrations run (CRM and billing, store and inventory,
// CRM and accounting), not warehouse pipeline testing and not bank or account reconciliation. Four checks (count, totals,
// presence, field), a cutoff and settle window for in-flight records, tolerances by field type, exception classes,
// safe repair from the owning system, metrics and a hypothetical CRM-billing example whose numbers reconcile.
// Supports /services/data-and-integration (connections, ownership, after-launch mismatches), /services/ai-workflow-automation
// (exception routing and approved repairs) and /services/ai-reporting-automation (mismatch and exception reports).
// Keyword boundaries (never in title, H1, H2s, H3s, keywords or FAQ questions): bank, account, payment or payout
// reconciliation (finance industry page; AR post owns "payment reconciliation automation"); "CRM data quality",
// deduplication and survivorship (crm-data-quality-automation); "automation monitoring", "failure alerts", "silent
// failures" (ai-automation-monitoring); "CRM and ERP integration" (crm-erp-integration); orphaned accounts and access
// after a role change (employee-lifecycle-automation: one linked mention only); warehouse/ETL testing; bare "data drift".
// Evidence rules: platform behaviour only from pages read on 18 Dec 2026 (06-evidence.md). No mismatch rates, costs or
// time savings. Example company, counts, windows and thresholds are illustrative. No Clickmasters clients. No links in FAQs.
import type { BlogArticle } from './types';

const IMG = '/images/blog/data-reconciliation-between-systems';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

const IBM = 'https://www.ibm.com/think/topics/data-reconciliation';
const UK_DQF = 'https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework';
const SHOPIFY = 'https://shopify.dev/docs/apps/build/webhooks/best-practices';
const STRIPE_WEBHOOKS = 'https://docs.stripe.com/webhooks';
const HUBSPOT_WEBHOOKS = 'https://developers.hubspot.com/docs/api-reference/2026-03/webhooks/guide';
const GITHUB_FAILED = 'https://docs.github.com/en/webhooks/using-webhooks/handling-failed-webhook-deliveries';
const WORKOS = 'https://workos.com/docs/events/data-syncing/data-reconciliation';
const GRAPH_DELTA = 'https://learn.microsoft.com/en-us/graph/delta-query-overview';
const QBO_CDC = 'https://static.developer.intuit.com/output_html/qbo/docs/learn/explore-the-quickbooks-online-api/change-data-capture.html';
const XERO_SPEC = 'https://github.com/XeroAPI/Xero-OpenAPI/blob/master/xero_accounting.yaml';
const AWS_IDEMPOTENCY = 'https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/';
const STRIPE_IDEMPOTENCY = 'https://docs.stripe.com/api/idempotent_requests';
const NIST_AU3 = 'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final';
const UK_GDPR_5 = 'https://www.legislation.gov.uk/eur/2016/679/article/5';

export const dataReconciliationBetweenSystems: BlogArticle = {
  slug: 'data-reconciliation-between-systems',
  title: 'Data Reconciliation Between Systems | Clickmasters',
  metaDescription:
    'Data reconciliation between systems, step by step: count, total, presence and field checks, cutoffs for in-flight records, tolerances and safe repairs.',
  keywords:
    'data reconciliation between systems, how to reconcile data between two systems, data reconciliation vs data validation, data reconciliation vs synchronization, record count reconciliation, field-level reconciliation, reconciliation tolerance, reconciliation exceptions, data mismatch between systems, reconciliation job for missed webhooks, automated data reconciliation',
  h1: 'Data Reconciliation Between Systems: Find What Your Syncs Missed',
  excerpt:
    'Your integration says every run succeeded, yet the CRM and the billing system disagree. How to compare connected business systems on a schedule, tell real breaks from records still in transit, and repair differences from the system that owns each field.',
  ogImage: `${IMG}/og.webp`,
  category: 'Data and Integration',
  datePublished: '2026-12-18',
  dateModified: '2026-12-23',
  readMinutes: 14,
  intro: [
    'The sales team says a customer is active. The billing system says they canceled three weeks ago. Every run of the integration between the two shows as successful, and nobody can say when they started to disagree.',
    '**Data reconciliation between systems** is the routine that catches this. On a schedule, it compares what two connected systems hold about the same customers, orders, products or people. It lists the differences, decides which side is right using rules agreed in advance, and repairs or routes each one. It does not replace the integration. It checks that the integration still does what you think it does.',
    'This guide is for operations, RevOps, finance operations and system owners at small and mid-sized companies running business apps such as a CRM, a billing or subscription tool, accounting software, an online store and an inventory system. It is not about testing a data warehouse pipeline, and it is not bank or account reconciliation, which accountants run against statements.',
  ],
  keyTakeaways: [
    'A successful sync run does not prove two systems agree. Reconciliation compares the data itself, on a schedule, independent of the integration.',
    'Run four checks in order: counts, totals, presence (in one system but not the other) and field values on matched records.',
    'Compare both systems as of the same cutoff, and leave a settle window so records still in transit are not reported as breaks.',
    'Match on stored cross-reference IDs, never names. Repair each field from the system that owns it, with idempotent writes and a log.',
    'Track match rate, exception age and recurring causes, then fix the integration, not just the records.',
  ],
  sections: [
    {
      heading: 'What data reconciliation between systems means',
      blocks: [
        {
          type: 'p',
          text: 'IBM defines data reconciliation as "the process of comparing and verifying information across systems to ensure data integrity, data accuracy and data consistency" ([IBM](' +
            IBM +
            ')). In business systems, that means taking two systems that are supposed to agree, such as a CRM and a subscription billing tool, and checking that they do. The question is not "did the last sync run?" but "right now, do these two systems describe the same customers in the same way?"',
        },
        {
          type: 'p',
          text: 'The UK government’s data quality framework gives a useful test for what you are checking. It defines consistency as "the degree to which values in a data set do not contradict other values representing the same entity" ([UK Government Data Quality Framework](' +
            UK_DQF +
            ')). It adds: "Data is consistent if it doesn’t contradict data in another data set." That is exactly the reconciliation case.',
        },
        {
          type: 'table',
          caption: 'Reconciliation and the practices it is often confused with',
          head: ['Practice', 'Question it answers', 'When it runs', 'What it cannot catch'],
          rows: [
            ['Validation', 'Is this value allowed and correctly formed?', 'When a record is created or changed', 'A valid value that disagrees with the other system'],
            ['Synchronization', 'How does a change in one system reach the other?', 'On each event or on a timer', 'Changes it never received, or wrote incorrectly'],
            ['Run monitoring', 'Did each automation run finish and do its job?', 'Per run', 'Damage done outside any run, such as a manual edit on the wrong side'],
            ['Reconciliation', 'Do the two systems agree right now?', 'On a schedule, independent of the sync', 'Errors both systems share, such as a wrong price entered in both'],
          ],
        },
        {
          type: 'p',
          text: 'The difference between data reconciliation and synchronization is easy to miss: a sync moves changes, while reconciliation checks the result. IBM draws a similar line between validation and reconciliation: "While reconciliation compares data across systems, validation ensures that individual data points are correct and usable." The practices work together. Validation and [CRM data quality rules](/blog/crm-data-quality-automation) keep bad values out of each system, [monitoring each automation](/blog/ai-automation-monitoring) tells you when a run fails, and reconciliation catches what both missed.',
        },
      ],
    },
    {
      heading: 'Why connected systems drift apart',
      blocks: [
        {
          type: 'p',
          text: 'Most integrations between business apps react to events. A webhook says "this subscription was canceled", and the integration updates the CRM. Several platforms say plainly that this is not a guarantee. Shopify tells app developers: "Your app shouldn’t rely on receiving data from Shopify webhooks", because "Webhook delivery isn’t always guaranteed" ([Shopify](' +
            SHOPIFY +
            ')). Its advice: "use reconciliation jobs to periodically fetch data from Shopify so that your app stays consistent with Shopify’s data." A reconciliation job for missed webhooks is the backstop that event-driven integrations lack.',
        },
        {
          type: 'list',
          items: [
            '**Retries end, or never start.** Stripe retries failed deliveries "for up to three days with an exponential back off in live mode" ([Stripe](' +
              STRIPE_WEBHOOKS +
              ')). [HubSpot](/platforms/hubspot-automation-services) app webhooks are re-sent "up to 10 times" over the next 24 hours ([HubSpot](' +
              HUBSPOT_WEBHOOKS +
              ')). GitHub "does not automatically redeliver failed deliveries" ([GitHub](' +
              GITHUB_FAILED +
              ')). If your endpoint is down longer than the retry window, the change is not delivered automatically, and nothing tells the receiving system it is missing.',
            '**Events arrive out of order or twice.** Stripe "doesn’t guarantee the delivery of events in the order that they’re generated", and its webhook endpoints "might occasionally receive the same event more than once" ([Stripe](' +
              STRIPE_WEBHOOKS +
              ')). An older update processed after a newer one quietly reverses it.',
            '**Connections expire.** A revoked token or a user who leaves the company stops the sync, sometimes without a visible error on the receiving side.',
            '**Someone edits the wrong side.** A rep changes the seat count in the CRM, but billing owns seats. The next sync may overwrite the edit, or may not touch that field at all.',
            '**Deletes and merges are not passed on.** A customer merged or archived in one system stays live in the other.',
            '**Mappings go stale.** A new plan, status or product is added in one system with no matching value in the other, so records fall through a filter.',
            '**Imports skip the integration.** A bulk import or a one-off script writes directly to one system and never triggers the events the sync listens for.',
          ],
        },
        {
          type: 'p',
          text: 'None of these shows up as a failed run, which is why a data mismatch between systems is usually found late: by a customer who gets an invoice after canceling, or by a finance lead whose customer count does not match the CRM report.',
        },
      ],
    },
    {
      heading: 'Decide what to reconcile before you compare anything',
      blocks: [
        {
          type: 'p',
          text: 'Reconciling everything is expensive and noisy. Start with the system pairs where a difference costs money or trust, and with the few fields that matter. Typical first candidates are CRM and subscription billing (status, plan, seats, billing contact), an online store and the inventory system (stock available to sell, order status) and CRM and accounting (customer record and open balance). Retailers add selling prices in the store POS and the website, checked after every [retail price change](/blog/retail-price-change-approval-automation). If the pair is a CRM and an ERP, the ownership decisions are covered in our [CRM and ERP integration guide](/blog/crm-erp-integration). For HR and identity systems, the people-and-access version of this problem is covered in our guide to [employee lifecycle automation](/blog/employee-lifecycle-automation), and the scheduled check of who still holds what in our guide to [periodic access reviews](/blog/user-access-review-automation).',
        },
        {
          type: 'p',
          text: 'Write a one-line specification for each pair before building anything. It turns a vague worry ("the CRM is out of sync") into checks a person or a script can run.',
        },
        {
          type: 'table',
          caption: 'Illustrative reconciliation specification for a CRM and subscription billing pair',
          head: ['Item', 'Example decision'],
          rows: [
            ['Records in scope', 'Customers with a subscription created or changed in the last 90 days, plus all active ones'],
            ['Match key', 'Billing customer ID stored on the CRM account; CRM account ID stored in billing metadata'],
            ['Fields compared', 'Subscription status, plan, seat count, billing email, renewal date'],
            ['Owner per field', 'Billing owns status, plan, seats, billing email and renewal date; CRM owns account owner and segment'],
            ['Totals compared', 'Count of active customers; total seats on active subscriptions'],
            ['Cutoff and settle window', 'Compare as of 02:00 UTC; hold records changed in the 30 minutes before the cutoff as in transit and re-check them next run'],
            ['Tolerance', 'Exact for status, plan and seats after mapping; renewal date within one day for time zones'],
            ['Who acts', 'Integration owner for mapping gaps; sales operations for missing links; finance for billing-only customers'],
          ],
        },
        {
          type: 'p',
          text: 'The "owner per field" row matters most. When two values disagree, the owner decides which one is right, and therefore which direction a repair runs. Without it, every difference becomes a debate.',
        },
      ],
      subsections: [
        {
          heading: 'Store a cross-reference ID on both sides',
          blocks: [
            {
              type: 'p',
              text: 'Reconciliation needs a reliable way to pair records. Names and email addresses change, are shared and are typed differently. The reliable approach is to store each system’s ID on the other side when the link is first made: the billing customer ID on the CRM account, and the CRM account ID in a reference or metadata field in billing. Then the comparison is a join on IDs, and three new checks become possible: a record with no partner ID, two records pointing at the same partner, and a partner ID that no longer exists because the other record was deleted or merged.',
            },
            {
              type: 'p',
              text: 'Where historical records have no stored IDs, matching on email, domain or name can propose links. Treat those as suggestions for a person to confirm, then write the confirmed IDs back so the next run does not have to guess.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How to reconcile data between two systems: four checks',
      blocks: [
        {
          type: 'p',
          text: 'Run the checks from cheapest to most detailed. The early checks size the problem; the later ones find each record.',
        },
        {
          type: 'figure',
          src: `${IMG}/four-checks-1920.webp`,
          srcSet: srcSet('four-checks'),
          alt: 'The four reconciliation checks, run in order: a count check compares how many records each system holds in scope; a totals check compares sums such as seats or stock units; a presence check lists records in system A but not B and in B but not A, using stored cross-reference IDs; a field check compares owned fields on matched pairs after normalization. Records changed inside the settle window are held for the next run instead of being reported.',
          width: 1920,
          height: 2105,
          caption: 'Four checks, cheapest first. Counts and totals size the problem; presence and field checks find each record.',
        },
      ],
      subsections: [
        {
          heading: '1. Count check',
          blocks: [
            {
              type: 'p',
              text: 'Count the records in scope on each side, with the same filter: active customers, open orders, live products. If the CRM shows 412 active customers and billing shows 405, you know there is a problem and its rough size. A matching count does not prove agreement, though. Seven missing records on one side and seven extra on the other produce the same count.',
            },
          ],
        },
        {
          heading: '2. Totals check',
          blocks: [
            {
              type: 'p',
              text: 'Sum a number both systems hold: total seats on active subscriptions, units in stock, open order value. Totals catch value changes that counts miss. Compare like with like. A CRM pipeline amount and an invoiced amount legitimately differ because of tax, credits, discounts and proration. Define which figure each side should hold before calling a difference a break.',
            },
          ],
        },
        {
          heading: '3. Presence check',
          blocks: [
            {
              type: 'p',
              text: 'Join the two record lists on the cross-reference ID and list what is left over in each direction: in the CRM but not in billing, and in billing but not in the CRM. This is the check that finds a missed "created" event or a record created by hand in only one place. It also finds deletions, because a record deleted on one side is simply missing from the list you pull. WorkOS notes that reconciling by comparing state "requires performing diffs to identify deletions" ([WorkOS](' +
                WORKOS +
                ')).',
            },
          ],
        },
        {
          heading: '4. Field-level check',
          blocks: [
            {
              type: 'p',
              text: 'Field-level reconciliation is the most detailed check. For each matched pair, compare the fields in your specification after normalizing them (next sections). This finds the canceled customer still marked active, the seat count that was upgraded in billing but not in the CRM, and the plan that has no matching value. Compare only fields with an agreed owner, so every difference has a direction.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Timing: one cutoff, and a settle window for records in transit',
      blocks: [
        {
          type: 'p',
          text: 'A common reason reconciliation reports are ignored is noise: differences that fix themselves a minute later. A deal closed at 01:59 may not have reached billing when the 02:00 check runs. That record is in transit, not broken.',
        },
        {
          type: 'list',
          items: [
            '**Read both systems as of one cutoff.** Extract from each side with the same "changed before" time, not "whenever each extract happened to run".',
            '**Leave a settle window.** Hold records changed shortly before the cutoff as in transit, with a window sized to how long your sync normally takes. Microsoft’s documentation for Microsoft Graph delta query warns: "Expect varying delays between the time a resource instance changes, and the time the tracked change is reflected in a delta query response" ([Microsoft Learn](' +
              GRAPH_DELTA +
              ')).',
            '**Re-check before raising.** A difference found on one run and still present on the next is real. One that disappears was in transit.',
            '**Use changed-since queries to keep runs small, and full comparisons as a backstop.** Many APIs return only what changed since a point in time. Xero’s API specification describes an If-Modified-Since header: "Only records created or modified since this timestamp will be returned" ([Xero OpenAPI](' +
              XERO_SPEC +
              ')). Intuit’s QuickBooks Online documentation says its change data capture can "track changes within the last 30 days" ([Intuit](' +
              QBO_CDC +
              ')). Some changed-since queries do not return hard deletes, and some only look back a fixed period, so schedule a periodic full comparison of IDs as well.',
          ],
        },
      ],
    },
    {
      heading: 'Normalize first, then set tolerances by field type',
      blocks: [
        {
          type: 'p',
          text: 'Two systems often store the same fact differently. Compare raw values and you get hundreds of false differences. Normalize both sides to one format first, then decide how close is close enough for each type of field.',
        },
        {
          type: 'table',
          caption: 'Illustrative normalization and tolerance rules by field type',
          head: ['Field type', 'Normalize', 'Tolerance', 'Example'],
          rows: [
            ['Status or picklist', 'Translate through a mapping table, one row per value on each side', 'Exact after mapping; an unmapped value is its own exception', 'Billing "canceled" maps to CRM "Churned"'],
            ['Money', 'Same currency and minor unit; same tax treatment', 'Exact in the original currency; never compare after converting with different rates', 'Seats × price before tax on both sides'],
            ['Quantity', 'Same measure on both sides', 'Exact', 'Store "available to sell" compared with inventory "available", not "on hand"'],
            ['Dates and times', 'Convert to UTC', 'Within a stated window, such as one day for renewal dates set in different time zones', 'Renewal on the 14th in one system, the 13th in the other'],
            ['Text', 'Trim spaces; lower-case emails and domains', 'Exact after normalizing', '"Billing@Acme.com " equals "billing@acme.com"'],
          ],
        },
        {
          type: 'p',
          text: 'Keep tolerances tight and written down. A loose tolerance hides real problems. An undocumented one means the next person does not know why a difference was ignored.',
        },
      ],
    },
    {
      heading: 'Classify every difference before anyone fixes it',
      blocks: [
        {
          type: 'p',
          text: 'A list of 300 differences is unworkable. Grouped by cause, it is usually a handful of problems, each with an obvious owner. Give each difference a class, then route it.',
        },
        {
          type: 'table',
          caption: 'Illustrative exception classes, likely causes and default actions',
          head: ['Class', 'Likely cause', 'Default owner', 'Default action'],
          rows: [
            ['Missing in target', 'Missed or failed create event; import that bypassed the sync', 'Integration owner', 'Re-send from the owning system once the cause is known'],
            ['Missing in source', 'Record created by hand in the wrong system', 'Team that owns the object', 'Create it properly in the owning system, or close it'],
            ['No link, or broken link', 'Cross-reference ID never stored, or points to a merged or deleted record', 'Operations for the object', 'Confirm the right partner and store the ID'],
            ['Two records, one partner', 'Duplicate created on one side', 'Object owner', 'Resolve the duplicate first, then re-run'],
            ['Value differs, owner side newer', 'Missed or out-of-order update', 'Automatic, within agreed classes', 'Copy from the owning system and log it'],
            ['Value differs, edited on the wrong side', 'Manual change in the non-owning system', 'Person who made the edit, or their manager', 'Ask whether the change should be made in the owning system'],
            ['Unmapped value', 'New plan, status or product with no mapping', 'Integration owner', 'Add the mapping; affected records clear on the next run'],
            ['In transit', 'Changed inside the settle window', 'Nobody yet', 'Re-check on the next run'],
          ],
        },
        {
          type: 'p',
          text: 'The cause column matters as much as the fix. Ten "missing in target" exceptions from the same hour usually point to one outage, not ten problems. Fix the integration, then let the next run confirm the records have cleared.',
        },
      ],
    },
    {
      heading: 'Repair differences without making things worse',
      blocks: [
        {
          type: 'p',
          text: 'A repair is a write into a live business system, so it carries the same risks as the integration that caused the difference. Five rules keep repairs safe.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Repair from the owning system.** Copy the owner’s value to the other side. Never "fix" the owner from a copy.',
            '**Make every repair safe to repeat.** AWS describes an idempotent operation as one that "can be retransmitted or retried with no additional side effects" ([AWS Builders’ Library](' +
              AWS_IDEMPOTENCY +
              ')). Where an API supports idempotency keys, use them. Stripe’s let you "safely repeat the request without risk of creating a second object or performing the update twice" ([Stripe](' +
              STRIPE_IDEMPOTENCY +
              ')).',
            '**Separate the data fix from what normally follows it.** Correcting a status to "active" must not send a welcome email or create a sales task. WorkOS gives the same warning about replaying events ([WorkOS](' +
              WORKOS +
              ')). Use a repair path that updates the field without firing the usual automations, or tag repairs so workflows skip them.',
            '**Ask a person before anything touching money, consent or access.** Creating a subscription, changing a price, re-enabling a contact who opted out or restoring a user’s access stays with a person, however confident the rule.',
            '**Log the before and after.** NIST’s audit record control lists what a record should establish: what happened, when, where, the source, the outcome and the identity of those involved ([NIST SP 800-53 AU-3](' +
              NIST_AU3 +
              ')). For a repair, that is the record, the field, both values, the rule or person that approved it and the result.',
          ],
        },
        {
          type: 'p',
          text: 'Start in report-only mode. Let the job find and classify differences for a few weeks before any class is allowed to repair automatically, and only allow classes whose fixes people have approved by hand many times without surprises.',
        },
        {
          type: 'p',
          text: 'Reconciliation also supports data protection duties. UK GDPR requires personal data to be "accurate and, where necessary, kept up to date" ([UK GDPR Article 5(1)(d)](' +
            UK_GDPR_5 +
            ')). Two systems holding different contact details for one person can be a sign that one of them is out of date. Extract only the fields you compare, keep reconciliation snapshots for a short, stated period and limit who can read the exception list.',
        },
      ],
    },
    {
      heading: 'Automated data reconciliation, step by step',
      blocks: [
        {
          type: 'p',
          text: 'Once the specification, classes and repair rules are agreed, the routine can run without anyone starting it. A typical scheduled job looks like this.',
        },
        {
          type: 'figure',
          src: `${IMG}/reconciliation-job-1920.webp`,
          srcSet: srcSet('reconciliation-job'),
          alt: 'An automated reconciliation job in eight steps: extract both systems as of one cutoff using changed-since queries plus a periodic full ID list; normalize values and map statuses; compare counts, totals, presence and fields; hold records inside the settle window for the next run; classify each difference; repair approved classes from the owning system with idempotent, logged writes; send everything else to an exception queue with an owner; report match rate, open exceptions by age and recurring causes.',
          width: 1920,
          height: 1761,
          caption: 'A scheduled reconciliation job. Only approved classes are repaired automatically; everything else reaches a named person.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Extract** the records in scope from both systems as of one cutoff, with only the fields in the specification.',
            '**Normalize** formats and translate statuses and plans through the mapping tables.',
            '**Compare** counts and totals, then join on cross-reference IDs for the presence and field checks.',
            '**Hold** anything changed inside the settle window for the next run.',
            '**Classify** each remaining difference using the exception classes.',
            '**Repair** only the approved classes, from the owning system, with idempotent writes and a log entry.',
            '**Queue** the rest with its class, both values, the owner and the date first seen. Close an item automatically when a later run finds the systems agree.',
            '**Report** the results and alert an owner when something new or large appears.',
          ],
        },
        {
          type: 'p',
          text: 'The queue and approvals are workflow steps like any other. Our [AI workflow automation service](/services/ai-workflow-automation) builds that routing, with a person approving the repairs that need one. The daily summary is a scheduled report. Our guide on [how to automate business reporting](/blog/how-to-automate-business-reporting) explains the checks that should hold a report back when its own data is incomplete.',
        },
      ],
      subsections: [
        {
          heading: 'Build options, from spreadsheet to script',
          blocks: [
            {
              type: 'p',
              text: 'You do not need a dedicated reconciliation product to start.',
            },
            {
              type: 'list',
              items: [
                '**Export and compare.** Two exports and a lookup in a spreadsheet, run weekly. Fine for one pair and a few hundred records. It proves which checks matter before anything is built.',
                '**A scheduled flow.** [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services) can read both systems on a timer, compare and write differences to a table. It suits modest volumes. Large comparisons can hit task, operation or API limits, which our [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make) comparison covers.',
                '**A small script or service.** Code calling both APIs handles pagination, large volumes, full ID comparisons and idempotent repairs most directly. It needs an owner who maintains it.',
                '**Features already in your apps.** Some sync connectors include their own error lists or resync options. Use them, but check what they compare. A connector’s view of its own runs is not an independent check.',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Where AI helps, and where it should stop',
      blocks: [
        {
          type: 'p',
          text: 'The comparison itself should be deterministic: the same inputs give the same result every run, and anyone can see why a record was flagged. AI earns its place around that core, as an assistant to the person working the queue.',
        },
        {
          type: 'list',
          items: [
            '**Suggest links for unlinked records.** Proposing which billing customer an unlinked CRM account probably belongs to, from names, domains and notes, with its reasons. A person confirms; the confirmed ID is stored.',
            '**Explain a cluster.** Summarizing a batch of exceptions ("40 records, all changed between 14:00 and 15:10, all missing the new plan code") so the owner starts from the likely cause.',
            '**Read free text.** Pulling a cancellation date or seat count out of an email or a note when the structured field is empty, as a proposal for review.',
          ],
        },
        {
          type: 'p',
          text: 'AI should not decide which system is right, change prices, statuses or consent fields, or close exceptions on its own. Those follow the ownership rules and the approvals above.',
        },
      ],
    },
    {
      heading: 'Metrics that show whether two systems agree',
      blocks: [
        {
          type: 'p',
          text: 'Keep the definitions fixed so trends mean something. If you change the records in scope or the fields compared, start a new series.',
        },
        {
          type: 'table',
          caption: 'Reconciliation metrics, formulas and limits',
          head: ['Metric', 'Formula', 'What it shows', 'Limitation'],
          rows: [
            ['Match rate', 'Matched pairs with all compared fields agreeing ÷ records in scope on the owning side, excluding in-transit records × 100', 'How far the two systems agree overall', 'Only as good as the fields you compare'],
            ['Open exceptions by age', 'Count of open exceptions in age bands (under 1 day, 1–7 days, over 7 days)', 'Whether the queue is being worked', 'A small, old backlog can matter more than a large new one'],
            ['Recurrence by cause', 'Exceptions this period in a class already seen ÷ all exceptions this period × 100', 'Whether root causes are being fixed', 'Needs consistent classification'],
            ['Time to resolve', 'Median time from first seen to agreement confirmed by a later run', 'Speed of the people and repair steps', 'Medians hide a few very old items; report both'],
            ['Automatic repair share', 'Differences repaired automatically ÷ all differences found × 100', 'How much routine work is handled', 'Should rise only for approved classes'],
            ['Re-break rate', 'Repaired records that differ again within 30 days ÷ repaired records × 100', 'Whether repairs hold, or the sync undoes them', 'Needs the repair log to link the two events'],
          ],
        },
        {
          type: 'p',
          text: 'The first two belong on an operations dashboard. Recurrence and re-break rate belong in a monthly review with whoever owns the integration, because they show the fixes that need to happen upstream. Our [AI reporting automation](/services/ai-reporting-automation) service builds these reports from the queue and both systems. The [reporting automation](/solutions/reporting-automation) page shows how such dashboards are delivered. For rules, anomaly checks and issue tracking across every connected system, not only two, see our guide to [automated data quality monitoring](/blog/automated-data-quality-monitoring).',
        },
      ],
    },
    {
      heading: 'Hypothetical example: CRM and billing disagree',
      blocks: [
        {
          type: 'p',
          text: 'A hypothetical 40-person software company sells subscriptions. Its CRM and its billing system are connected by webhooks. Finance notices that the CRM shows more active customers than billing. These figures are illustrative.',
        },
        {
          type: 'list',
          items: [
            '**Count check:** CRM 412 active customers, billing 405. A difference of 7.',
            '**Presence and field checks** on 403 matched pairs that are active in both systems, plus the leftovers, find four groups.',
          ],
        },
        {
          type: 'table',
          caption: 'Illustrative findings: how a difference of 7 breaks down',
          head: ['Finding', 'Records', 'Effect on the count', 'Class and action'],
          rows: [
            ['Active in CRM, canceled in billing', '6', 'CRM +6', 'Cancellation events missed during an outage; status copied from billing automatically and logged'],
            ['Active in CRM with no billing ID', '3', 'CRM +3', 'Two were closed in the 20 minutes before the cutoff, inside the 30-minute settle window (in transit, re-checked next run); one deal never got a subscription, sent to sales operations'],
            ['Active in billing with no CRM link', '2', 'Billing +2', 'Created directly in billing by finance; sent to sales operations to link or create accounts'],
            ['Matched and active in both', '403', 'None', 'Field check below'],
          ],
        },
        {
          type: 'p',
          text: 'The arithmetic reconciles: 403 + 6 + 3 = 412 in the CRM, and 403 + 2 = 405 in billing. The field check on the 403 matched pairs then finds 14 seat-count differences. In 11, billing was higher after mid-month upgrades that never reached the CRM, so they are copied from billing automatically. In 3, the CRM was higher because a rep edited seats by hand, so they go to the account owners. Two more records carry a new plan with no mapping, so the integration owner adds the mapping and they clear on the next run.',
        },
        {
          type: 'p',
          text: 'Of 27 differences, 17 are repaired automatically (6 statuses and 11 seat counts), 2 are in transit and 8 reach a person: 1 deal with no subscription, 2 billing-only customers, 3 hand-edited seat counts and 2 records waiting for the plan mapping. The six cancellations all date from the same afternoon, so the integration owner checks why the endpoint was still failing when the billing system’s retry window ran out. That is the fix that stops the next six.',
        },
      ],
    },
    {
      heading: 'Rolling out data reconciliation between systems in five phases',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Choose one pair and write its specification.** Records in scope, match key, fields, owner per field, cutoff, tolerance and who acts.',
            '**Backfill cross-reference IDs.** Link existing records, with people confirming suggested matches.',
            '**Run in report-only mode.** Classify differences for a few weeks. Fix causes upstream as you find them.',
            '**Turn on automatic repair for approved classes.** Start with the lowest-risk class, keep logs, watch the re-break rate.',
            '**Add the next pair.** Reuse the same queue, classes and metrics, so the second pair takes less work than the first.',
          ],
        },
        {
          type: 'p',
          text: 'This follows the same pattern as any well-run automation: map the process, agree the rules and exceptions, run alongside the manual check, then hand over. Our step-by-step guide on [how to automate a business process](/blog/how-to-automate-a-business-process) covers that method in general.',
        },
      ],
    },
    {
      heading: 'Common mistakes',
      blocks: [
        {
          type: 'list',
          items: [
            '**Trusting the run status.** "Succeeded" means the run finished, not that the systems agree.',
            '**Matching on names or emails.** They change and collide. Store IDs.',
            '**Comparing at different times.** Two extracts taken an hour apart produce differences that are not real.',
            '**No settle window.** Records in transit flood the report, and people stop reading it.',
            '**Comparing raw values.** Without normalization and mapping tables, formatting differences hide real ones.',
            '**Repairing in both directions.** Without an owner per field, a repair can overwrite the correct value.',
            '**Repairs that trigger workflows.** A fixed status sends a customer a duplicate email.',
            '**Fixing records, not causes.** If the same class returns every week, the integration needs fixing.',
            '**Reconciling everything at once.** Start with one pair and a few fields that matter.',
          ],
        },
        {
          type: 'callout',
          title: 'Not sure where your systems disagree?',
          text: 'Our [data integration services](/services/data-and-integration) connect business systems and keep them in step after launch, including the checks that tell you when they drift. The [free automation audit](/free-automation-audit) is a 30-minute call: we map one workflow with you and give you a straight answer on whether it is worth automating. If your CRM is part of the problem, see how we approach [CRM automation](/solutions/crm-automation).',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is data reconciliation between systems?',
      answer:
        'It is a scheduled comparison of what two connected systems hold about the same records, such as customers in a CRM and a billing tool. It lists the differences, decides which side is right using agreed ownership rules, and repairs or routes each one.',
    },
    {
      question: 'How do you reconcile data between two systems?',
      answer:
        'Agree the records in scope, a match key and an owner for each field. Extract both sides as of one cutoff, normalize values, then compare counts, totals, records present on only one side and field values on matched pairs. Classify each difference and repair it from the owning system.',
    },
    {
      question: 'What is the difference between data reconciliation and data validation?',
      answer:
        'Validation checks that a single value is allowed and correctly formed when it is entered. Reconciliation compares two systems with each other. A value can pass validation and still disagree with the other system.',
    },
    {
      question: 'If our integration syncs in real time, do we still need reconciliation?',
      answer:
        'Yes. Event-based syncs can miss events when retries run out, receive them out of order or twice, and never see edits made outside the integration. Vendors such as Shopify recommend periodic reconciliation jobs alongside webhooks for this reason.',
    },
    {
      question: 'How often should systems be reconciled?',
      answer:
        'Match the cadence to the cost of a difference. Stock available to sell may need hourly checks, CRM and billing usually daily, and slower-moving reference data weekly. Run a full comparison of IDs less often, because some changed-since queries miss hard deletes or only look back a fixed period.',
    },
    {
      question: 'What tolerance should we allow when comparing values?',
      answer:
        'Usually none for statuses, quantities and amounts in the same currency, once both sides are normalized. Allow a stated window only where systems legitimately differ, such as dates set in different time zones, and write the reason down.',
    },
    {
      question: 'Can reconciliation fix differences automatically?',
      answer:
        'For approved, low-risk classes, yes: for example copying a status the owning system holds to the other side. Anything touching money, consent or access should go to a person. Start in report-only mode before allowing any automatic repair.',
    },
    {
      question: 'Do we need special software for data reconciliation?',
      answer:
        'Not to start. A spreadsheet comparison proves which checks matter, a scheduled flow in an automation platform handles modest volumes, and a small script suits larger volumes and safe repairs. Dedicated tools help most at high volume or with many system pairs.',
    },
  ],
  related: [
    { href: '/services/data-and-integration', label: 'Data integration services' },
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/services/ai-reporting-automation', label: 'AI reporting automation' },
    { href: '/blog/crm-erp-integration', label: 'CRM and ERP integration guide' },
    { href: '/blog/ai-automation-monitoring', label: 'AI automation monitoring guide' },
  ],
  sources: [
    { label: 'IBM, What is data reconciliation?', url: IBM, checked: '2026-12-18' },
    { label: 'GOV.UK, The Government Data Quality Framework (dimensions)', url: UK_DQF, checked: '2026-12-18' },
    { label: 'Shopify Dev, webhook best practices (reconciliation jobs, ordering)', url: SHOPIFY, checked: '2026-12-18' },
    { label: 'Stripe Docs, receive events in your webhook endpoint (retries, ordering, duplicates)', url: STRIPE_WEBHOOKS, checked: '2026-12-18' },
    { label: 'HubSpot Developers, webhooks guide 2026-03 (retries)', url: HUBSPOT_WEBHOOKS, checked: '2026-12-18' },
    { label: 'GitHub Docs, handling failed webhook deliveries', url: GITHUB_FAILED, checked: '2026-12-18' },
    { label: 'WorkOS Docs, data reconciliation', url: WORKOS, checked: '2026-12-18' },
    { label: 'Microsoft Learn, Microsoft Graph delta query overview', url: GRAPH_DELTA, checked: '2026-12-18' },
    { label: 'Intuit developer docs, QuickBooks Online change data capture (static docs)', url: QBO_CDC, checked: '2026-12-18' },
    { label: 'Xero Accounting API OpenAPI specification (If-Modified-Since)', url: XERO_SPEC, checked: '2026-12-18' },
    { label: 'AWS Builders’ Library, making retries safe with idempotent APIs', url: AWS_IDEMPOTENCY, checked: '2026-12-18' },
    { label: 'Stripe API reference, idempotent requests', url: STRIPE_IDEMPOTENCY, checked: '2026-12-18' },
    { label: 'NIST SP 800-53 Rev. 5, AU-3 content of audit records', url: NIST_AU3, checked: '2026-12-18' },
    { label: 'UK GDPR Article 5 (legislation.gov.uk)', url: UK_GDPR_5, checked: '2026-12-18' },
  ],
};
