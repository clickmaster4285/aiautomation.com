// content/blog/shipment-exception-management-automation.ts
// Research, keyword ownership and sources: content/seo-content/blog-shipment-exception-management-automation-seo/
// (README report and score, 02 competitors, 03 keywords, 06 evidence, 10 images).
// Uniqueness gate (19 Dec 2026): no page covers parcel exceptions after dispatch. Mentions elsewhere are one routing row in
// blog/shared-inbox-automation, one three-line example card on solutions/ai-workflow-automation, and freight-office
// exception alerts on products/industry-specific-ai-automation/ai-logistics-automation (loads, EDI 214, TMS; that page
// owns "AI logistics automation" and "logistics exception alerts": link it, don't compete).
// Primary keyword: "shipment exception management automation" (title, H1, slug, intro). Head term "shipment exception
// management" in the intro and one H2. Body: delivery exception management, shipping exception management, delivery
// exception (plain definition only), stalled shipment, failed delivery attempt, carrier tracking events, normalizing
// carrier statuses, proactive delay notification, delivered but not received.
// Keyword boundaries (never in title, H1, H2s or keywords): consumer "what is a delivery exception" / "UPS/FedEx delivery
// exception", "… software" and "best tools" lists, "AI shipment tracking", order tracking and WISMO, shipping notification
// templates, returns and RMA (blog/ecommerce-returns-automation), freight/TMS/EDI (logistics product page), ticket triage
// (blog/support-ticket-triage-automation), chargebacks (blog/chargeback-dispute-automation), delay prediction or
// forecasting (blog/ai-demand-forecasting), "NDR" / "non-delivery report" (email bounce meaning, India courier term).
// Facts: platform behavior only from UPS (OpenAPI specs on GitHub), FedEx developer docs, Shopify developer docs, USPS
// (PTR event descriptions PDF, Hold for Pickup FAQ), AfterShip help center, FTC and Microsoft pages read on 19 Dec 2026
// (06-evidence.md). Not used: UPS exception-code appendix (403), FedEx DE/SE/... event-code table (not seen on an opened
// page), FedEx AIV signature/ordering details, carrier claim deadlines, every failure rate, cost or recovery statistic.
// The worked example is fictional and labeled; it is not a client case or a benchmark. Clickmasters does not provide
// tracking software, labels or carrier services. No statistics, prices, durations, clients or results. No links in FAQs.
import type { BlogArticle } from './types';

const IMG = '/images/blog/shipment-exception-management-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const shipmentExceptionManagementAutomation: BlogArticle = {
  slug: 'shipment-exception-management-automation',
  title: 'Shipment Exception Management Automation | Clickmasters',
  metaDescription:
    'Shipment exception management automation for online retailers: detect real delays and failed deliveries, give each case an owner, send verified updates.',
  keywords:
    'shipment exception management automation, shipment exception management, delivery exception management, shipping exception management, failed delivery attempt, stalled shipment, carrier tracking events, proactive delay notification',
  h1: 'Shipment Exception Management Automation: From Alert to Resolution',
  excerpt:
    'How online retailers can automate the work after a parcel runs into trouble: detect the exceptions that matter, match carrier events to orders, route each case to an owner, take permitted actions, and tell customers only what the carrier has confirmed.',
  ogImage: `${IMG}/og.webp`,
  category: 'AI Workflow Automation',
  datePublished: '2026-12-19',
  dateModified: '2026-12-19',
  readMinutes: 15,
  intro: [
    'A customer emails to ask where their order is. Support opens the carrier site and finds that a delivery was attempted two days ago and a notice was left. Nobody in the business knew. By the time anyone acts, the hold period is running out and the parcel is on its way to being returned to sender.',
    'Tracking told the business where the package was. It did not tell anyone what to do. Shipment exception management is that second job: noticing when a parcel stops going to plan, working out why, deciding who acts, taking the action the carrier allows, and keeping the customer informed until the problem is actually resolved. Shipment exception management automation runs that process reliably across carriers. Rules handle detection, deadlines and routing, AI helps read messy carrier and customer text, and people approve anything that costs money. This guide covers parcel shipments from online stores. Freight and truckload exceptions follow different rules and are covered on our [AI logistics automation](/products/industry-specific-ai-automation/ai-logistics-automation) page.',
  ],
  keyTakeaways: [
    'Tracking shows **where a package is**. Exception management decides **what happens next**, and keeps a case open until the outcome is verified.',
    'Not every gap in scans is a problem. **Thresholds should depend on carrier, service, route and calendar**, not one number for everything.',
    'Map carrier statuses to your own categories, but **keep the raw carrier event and its timestamp**.',
    'Separate **carrier-confirmed delays** from **delays you predict**. Never present a prediction as a carrier commitment.',
    'Let **rules control thresholds, deduplication, deadlines and permissions**; let **AI read, classify and draft**; let **people approve refunds, replacements and claims**.',
    'Expect **duplicate and out-of-order events**. One package and one problem should always mean one case.',
  ],
  sections: [
    {
      heading: 'Why tracking notifications are not enough',
      blocks: [
        {
          type: 'p',
          text: 'Most stores already send shipped, out-for-delivery and delivered emails. Those messages are useful when everything goes to plan. When something goes wrong, the same setup usually leaves gaps:',
        },
        {
          type: 'list',
          items: [
            'Teams find out about delays when customers complain, not when the carrier reports them.',
            'Each carrier has its own portal, status names and codes, so nobody sees all problem shipments in one place.',
            'Operations staff check tracking pages one by one to understand what happened.',
            'Support answers "where is my order?" without the latest carrier events in front of them.',
            'Failed delivery attempts, address problems and customs holds wait until someone happens to notice.',
            'Parcels go back to the sender while a simple fix, such as a corrected address, was still possible.',
          ],
        },
        {
          type: 'p',
          text: 'Sending another tracking email does not fix any of these. The work is operational: someone has to own each problem, act within the carrier’s limits and close it properly.',
        },
      ],
    },
    {
      heading: 'What is shipment exception management?',
      blocks: [
        {
          type: 'p',
          text: 'FedEx’s [tracking API documentation](https://developer.fedex.com/api/en-us/catalog/track/docs.html) describes a delivery exception as "unexpected events that could possibly interrupt package movement or delivery". A shipment exception is any such event, or any condition you detect yourself, such as a parcel that has stopped moving. Shipment exception management, sometimes called delivery exception management, is the process of handling those events from detection to a verified outcome. It has several parts that are often confused:',
        },
        {
          type: 'table',
          caption: 'The parts of shipment exception management',
          head: ['Part', 'What it does', 'Typical owner'],
          rows: [
            ['Shipment tracking', 'Records carrier events for each package', 'Carrier and tracking feed'],
            ['Shipment notifications', 'Tells the customer about routine milestones', 'Store or notification tool'],
            ['Exception detection', 'Decides which events or silences need action', 'Rules'],
            ['Exception investigation', 'Gathers the history and finds the likely cause', 'Workflow, AI, operations'],
            ['Exception resolution', 'Takes a permitted action and confirms the outcome', 'Operations, warehouse'],
            ['Customer communication', 'Sends verified updates and next steps', 'Support, with drafts from the workflow'],
            ['Carrier escalation', 'Opens a trace, claim or service request', 'Operations'],
          ],
        },
        {
          type: 'p',
          text: 'A tracking dashboard covers the first two. Exception management needs a case for each problem, with an owner, a deadline, a history and a closing reason.',
        },
      ],
    },
    {
      heading: 'Types of shipment exceptions',
      blocks: [
        {
          type: 'table',
          caption: 'Common parcel exceptions and possible responses',
          head: ['Exception', 'Typical trigger', 'Possible response'],
          rows: [
            ['Shipment delay', 'The delivery date moves, or an expected milestone is missed', 'Investigate and update the customer'],
            ['Stalled shipment', 'No tracking movement beyond a defined threshold', 'Verify carrier status and escalate'],
            ['Failed delivery attempt', 'The carrier records an unsuccessful attempt', 'Check permitted redelivery or pickup options'],
            ['Address problem', 'The carrier reports a missing or invalid address', 'Request a verified correction'],
            ['Damaged shipment', 'The carrier or recipient reports damage', 'Preserve evidence and start a claim workflow'],
            ['Customs hold', 'Clearance needs information or action', 'Identify the missing documents or payment'],
            ['Possibly lost', 'The shipment passes an investigation threshold', 'Check the full history and open a carrier trace'],
            ['Returned to sender', 'The carrier starts or completes a return', 'Alert operations and agree next steps'],
            ['Delivered, not received', 'The customer reports non-receipt after a delivered event', 'Investigate proof of delivery'],
          ],
        },
        {
          type: 'p',
          text: 'The same exception can need different responses. Options depend on the carrier, the service, the destination country and your own policy. USPS, for example, holds a Hold for Pickup item for a set period and then, in its words, "If not picked up within 15 days (5 days for Priority Mail Express), the item is returned to sender". Other carriers and services have their own rules, so a workflow should look up the options for each shipment rather than assume them.',
        },
      ],
    },
    {
      heading: 'The shipment exception management automation workflow',
      blocks: [
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: 'Shipment exception management automation workflow: fourteen steps from a carrier tracking event to a verified, closed case, each tagged workflow, rules, AI with rules or person, with exception types such as a failed delivery attempt, address problem, customs hold, damage, a possibly lost parcel or delivered but not received routed to an exception queue and back to the action step. Nothing is promised that the carrier has not confirmed.',
          width: 1920,
          height: 3366,
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Receive the carrier event,** by webhook where the carrier offers one, or by scheduled polling.',
            '**Match it to the order,** customer and package. One order can have several packages.',
            '**Normalize the status** into your own category, and keep the original event.',
            '**Detect a real exception** using thresholds for that carrier, service and route.',
            '**Check for an open case,** so a repeated event updates the case instead of creating a new one.',
            '**Gather the context:** order, items, tracking history, address, delivery instructions and recent customer messages.',
            '**Find the likely cause,** with AI reading free-text carrier messages and citing the events it used.',
            '**Set severity and a response deadline** from the category, order value and your policy.',
            '**Route the case to an owner:** operations, support or the warehouse.',
            '**Take a permitted action,** such as a redelivery request, address correction or carrier escalation. A person approves anything that costs money.',
            '**Send the customer a verified update** with a clear next step.',
            '**Watch the next carrier events** to see whether the action worked.',
            '**Escalate if unresolved,** when the deadline passes or the package stops moving again.',
            '**Close the case** only on a verified outcome, with a closing reason.',
          ],
        },
        {
          type: 'p',
          text: 'Steps 2 to 5, 8, 9, 12 and 13 are rules. AI helps in steps 7 and 11. Steps 10 and 14 need a person whenever money, a replacement or a carrier claim is involved. Our [AI workflow automation services](/services/ai-workflow-automation) build flows like this one around the tools you already use.',
        },
      ],
    },
    {
      heading: 'A data model for each exception case',
      blocks: [
        {
          type: 'table',
          caption: 'Fields to store for every exception case',
          head: ['Field group', 'Fields', 'Why it matters'],
          rows: [
            ['Identity', 'Exception ID, order ID, shipment ID, tracking number, customer ID', 'Links the case to the order and prevents duplicates'],
            ['Shipment', 'Carrier, carrier service, fulfillment location', 'Thresholds and options depend on them'],
            ['Dates', 'Original and current estimated delivery date', 'Shows whether the carrier moved the date'],
            ['Latest event', 'Raw carrier event, carrier code, event timestamp', 'The evidence behind every decision'],
            ['Classification', 'Normalized category, severity', 'Drives routing and deadlines'],
            ['Timing', 'First detected, last event, time since last movement', 'Measures detection delay and stalls'],
            ['Ownership', 'Case owner, required action, response deadline', 'Makes someone accountable'],
            ['Communication', 'Customer messages sent and received', 'Stops repeated or conflicting updates'],
            ['Carrier', 'Escalation or trace reference, proof of delivery reference', 'Supports claims and non-receipt cases'],
            ['Outcome', 'Resolution status, closure reason', 'Feeds metrics and prevention'],
          ],
        },
        {
          type: 'p',
          text: 'Store the carrier’s original message and timestamps alongside your own category. Carrier text can change: UPS notes that its status description "will be translated based on the locale provided in the request". Carriers also keep data for a limited time. UPS’s Tracking API specification says "Data is rolled off after the 120 day retention period". If a claim or dispute comes later, your own copy may be the only record.',
        },
      ],
    },
    {
      heading: 'Worked example: a delay that becomes a failed delivery',
      blocks: [
        {
          type: 'callout',
          title: 'Fictional example, not a client case or a benchmark',
          text: 'A home goods store ships order 4417 to a customer named Dana with a ground service. All names, dates, times and order details are invented to show the method.',
        },
        {
          type: 'table',
          caption: 'Timeline of one exception case (fictional)',
          head: ['When', 'Carrier event or action', 'What the system does'],
          rows: [
            ['Mon 10:00', 'Picked up and in transit', 'Nothing; normal movement'],
            ['Tue 18:00', 'Arrived at regional facility', 'Nothing; within expected gaps'],
            ['Wed 07:00', 'Carrier moves the delivery date from Wed to Thu', 'Opens a delay case, low severity; sends one update quoting the carrier’s new date'],
            ['Thu 14:30', 'Delivery attempted, notice left', 'Raises severity, routes to operations, drafts a message to Dana'],
            ['Thu 15:10', 'Agent approves the message', 'Dana is told what the carrier recorded and asked to choose redelivery or pickup'],
            ['Thu 19:00', 'Dana chooses pickup at the local location', 'Operations requests it through the carrier’s permitted option'],
            ['Fri 09:00', 'Carrier confirms the package is held for pickup', 'Updates the case and Dana; keeps it open'],
            ['Sat 11:20', 'Carrier records delivery to recipient at pickup point', 'Closes the case: "collected", with the event as evidence'],
          ],
        },
        {
          type: 'p',
          text: 'Two details matter. The first message quotes the carrier’s revised date and does not promise anything the carrier has not stated. And the case stays open after the pickup request, because a request is not an outcome. It closes only when the carrier confirms the package was collected.',
        },
      ],
    },
    {
      heading: 'Detecting stalled shipments and meaningful delays',
      blocks: [
        {
          type: 'p',
          text: 'Flagging every parcel without a new scan for a few hours creates noise and teaches people to ignore alerts. Normal gaps vary with:',
        },
        {
          type: 'list',
          items: [
            'The expected transit time of the service, from overnight to economy.',
            'How often each carrier scans on each route.',
            'Weekends and public holidays, when some services do not move.',
            'Customs processing on international shipments.',
            'The age of the shipment and how close it is to its estimated date.',
            'Whether the carrier has already revised the date.',
          ],
        },
        {
          type: 'p',
          text: 'Set thresholds from your own history: for each carrier, service and lane, look at the usual gap between scans and alert well beyond it. Start conservative, then tune using the false alert rate below.',
        },
        {
          type: 'p',
          text: 'Keep two kinds of delay apart. A **carrier-confirmed delay** is a fact: UPS distinguishes a Scheduled Delivery Date from a Rescheduled Delivery Date, and FedEx’s Track API can return a DELAYED status with a reason category such as weather. An **internally detected risk** is your own inference, for example "no scan for longer than usual on this lane". Both deserve a case, but only the first can be passed on to a customer as the carrier’s information. FedEx’s own estimated delivery time window is, in its words, "based on historical data", which is a reminder that even carrier estimates are estimates.',
        },
      ],
    },
    {
      heading: 'Normalizing carrier events without losing them',
      blocks: [
        {
          type: 'p',
          text: 'Carriers describe the same situation in different ways, so a workflow needs its own categories. Keep the mapping in a configuration table, review it when carriers update their documentation, and treat unknown codes as "needs review" rather than guessing.',
        },
        {
          type: 'table',
          caption: 'Illustrative mapping from carrier data to internal categories (validate against current carrier documentation)',
          head: ['Source and raw value', 'Internal category', 'Severity', 'First response'],
          rows: [
            ['UPS Track Alert status type X, "Package Exception"', 'Needs classification', 'Medium until read', 'AI reads the description; rules route by result'],
            ['UPS Track Alert status type U, "Updated Delivery Date or Time"', 'Carrier-confirmed delay', 'Low', 'Update the case; one customer update'],
            ['Shopify fulfillment event ATTEMPTED_DELIVERY, "A delivery was attempted."', 'Failed delivery attempt', 'High', 'Route to operations; contact the customer'],
            ['FedEx delay detail DELAYED, category WEATHER', 'Carrier-confirmed delay', 'Low', 'Update the case; watch the next events'],
            ['USPS event "Notice Left"', 'Failed delivery attempt', 'High', 'Share pickup or redelivery options'],
            ['No event beyond your lane threshold', 'Internally detected risk', 'Medium', 'Check the carrier; escalate if still silent'],
          ],
        },
        {
          type: 'p',
          text: 'Keep the original event next to the internal status. A broad carrier status such as "Package Exception" can cover very different situations, and the detail lives in the description. Retaining the source also lets you re-map history when you change categories.',
        },
      ],
    },
    {
      heading: 'Investigating and resolving exceptions',
      blocks: [
        {
          type: 'p',
          text: 'Before anyone acts, the case should already hold the tracking history, the carrier’s exception message, fulfillment details, delivery instructions, the shipping address, earlier attempts, proof of delivery where the carrier provides it, and recent support conversations. With that context, the resolution paths are:',
        },
        {
          type: 'list',
          items: [
            '**Address correction,** confirmed with the customer, sent through the carrier’s change process where one exists.',
            '**Redelivery or hold for pickup,** using the options the carrier offers for that service. The USPS "Notice Left" event, for example, tells recipients they "may arrange redelivery" or collect the item, and that "If this item is unclaimed by RETURN DATE then it will be returned to sender."',
            '**Carrier escalation,** with a summary of events and references attached.',
            '**Customs documents,** requested from the right person with the deadline the carrier gives.',
            '**Damage claim preparation:** photos, packaging details and the carrier’s record, kept with the case. What happens after that is covered in our guide to [freight claims management from damage report to carrier recovery](/blog/freight-claims-management-automation).',
            '**Lost shipment investigation,** started only after the threshold for that service has passed.',
            '**Replacement or refund,** referred to your approval workflow, never issued automatically by the exception workflow.',
          ],
        },
        {
          type: 'p',
          text: 'Not every carrier allows every action on every service. The workflow should only offer the options available for that shipment. For "delivered, not received" cases, collect the proof of delivery and the customer’s account first; if the customer goes to their bank instead, the case becomes a card dispute, covered in our guide to [chargeback dispute automation](/blog/chargeback-dispute-automation). Items that do arrive but come back are a different process again, covered in [ecommerce returns automation](/blog/ecommerce-returns-automation).',
        },
      ],
    },
    {
      heading: 'Where AI helps, and where rules are better',
      blocks: [
        {
          type: 'table',
          caption: 'Division of work in shipment exception management',
          head: ['Task', 'Best handled by', 'Why'],
          rows: [
            ['Monitoring intervals and thresholds', 'Rules', 'Must be predictable and tunable'],
            ['Case deduplication and status transitions', 'Rules', 'One package, one problem, one case'],
            ['Deadlines, ownership and retry limits', 'Rules', 'Accountability needs consistency'],
            ['Classifying free-text carrier messages', 'AI, with "needs review" for low confidence', 'Wording varies by carrier and language'],
            ['Summarizing shipment history for the owner', 'AI, citing events', 'Saves reading time'],
            ['Extracting details from customer replies', 'AI, checked against the order', 'Addresses and preferences arrive as free text'],
            ['Drafting customer updates and carrier escalations', 'AI, from confirmed events only', 'Saves writing; risky if unchecked'],
            ['Spotting repeated patterns for investigation', 'AI, reviewed by a person', 'A lead, not a conclusion'],
            ['Approvals for refunds, replacements and claims', 'A person', 'Money and accountability'],
          ],
        },
        {
          type: 'p',
          text: 'AI must never invent carrier events, promise a date the carrier has not given, or tell a customer a package is lost before the investigation says so. Language models can be wrong in convincing ways: Microsoft’s [Azure OpenAI transparency note](https://learn.microsoft.com/en-us/azure/ai-foundry/responsible-ai/openai/transparency-note) warns that they can "fabricate content that might sound reasonable but is inaccurate". Commercial tools take a cautious line too. AfterShip says its exception agent currently "operates entirely in Copilot mode. Every action requires manual review and approval before execution." Where an AI agent gathers records across systems, keep it read-only and let people approve actions, the approach behind our [AI agents and assistants](/services/ai-agents-and-assistants) work.',
        },
      ],
    },
    {
      heading: 'Customer communication and escalation',
      blocks: [
        {
          type: 'p',
          text: 'Proactive delay notification works when it is accurate and rare. Match the message to the exception: a delay notice quotes the carrier’s new date or says no date is confirmed yet; a failed delivery message explains the options and the deadline; an address request asks for one specific correction; a customs message says what is needed and from whom; a damage message explains what evidence to keep; a non-receipt message explains the check you are running; and a resolution message confirms what happened.',
        },
        {
          type: 'list',
          items: [
            '**Only verified information.** Say what the carrier recorded and what you are doing about it.',
            '**One clear next step,** with a deadline where there is one.',
            '**No message for every scan.** Send on changes that matter to the customer.',
            '**Respect channel preferences,** and log every message on the case.',
            '**Escalate silence.** If an address request gets no reply before the carrier’s deadline, the case goes to a person.',
          ],
        },
        {
          type: 'p',
          text: 'One legal point applies before dispatch rather than after it. In the US, the FTC’s [Mail, Internet, or Telephone Order Merchandise Rule](https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule) covers sellers who cannot ship on time: "you must seek the customer’s consent to the delay." It concerns your ability to ship, not carrier delays in transit, but the same workflow can handle both notices.',
        },
      ],
    },
    {
      heading: 'Duplicate events and unreliable data',
      blocks: [
        {
          type: 'p',
          text: 'Tracking data arrives late, twice or in the wrong order, and the workflow must cope:',
        },
        {
          type: 'list',
          items: [
            '**Duplicates.** Shopify warns that "your app might receive the same webhook more than once". Record each event ID and ignore repeats. Processing the same event twice should change nothing; this is what idempotent means.',
            '**Out-of-order events.** Shopify also says it "doesn’t guarantee ordering within a topic". Sort by the carrier’s event time, not arrival time, and never let an older event overwrite a newer status.',
            '**Several packages per order.** Shopify notes that "Multiple fulfillments can exist for a single order when items either ship separately or from different locations." Keep one case per package, grouped by order.',
            '**Wrong or missing tracking numbers.** Flag shipments with no carrier data after a set time; AfterShip’s statuses include "Pending" for tracking numbers with no information yet.',
            '**Missing fields.** UPS warns that "not every field will have a value in each message."',
            '**Conflicts.** When the carrier says delivered and the customer says not received, keep both and investigate; neither silently wins.',
            '**Events after closure.** A later event reopens the case or starts a new one, by rule.',
          ],
        },
        {
          type: 'p',
          text: 'Decide in advance which source wins for each field: the carrier for movement, the store for order details, the customer for delivery preferences. Retries should be limited and logged. Our guide to [AI automation monitoring](/blog/ai-automation-monitoring) covers how to watch these failures in production.',
        },
      ],
    },
    {
      heading: 'Integrations and architecture',
      blocks: [
        {
          type: 'p',
          text: 'A typical setup reads from carrier tracking APIs, the e-commerce platform, the order management or warehouse system, and the help desk, and writes to a case store, a notification service and a reporting table. Carriers differ in how they deliver data:',
        },
        {
          type: 'list',
          items: [
            '**UPS** offers a pull-based [Tracking API](https://github.com/UPS-API/api-documentation/blob/main/Tracking.yaml), where "Activities are returned in chronological order, with the most recent activity first", and a subscription service, [Track Alert](https://github.com/UPS-API/api-documentation/blob/main/UPSTrackAlert.yaml), where "Updates are pushed to the user as soon as available with no constant polling required".',
            '**FedEx** offers a Track API and a separate, paid [Advanced Integrated Visibility webhook](https://developer.fedex.com/api/en-us/catalog/shipment-visibility-webhook/docs.html) for eligible US and Canada domestic shipments, with a retry mechanism to retrieve missed data "within 7 days".',
            '**Shopify** records [fulfillment events](https://shopify.dev/docs/api/admin-graphql/latest/objects/FulfillmentEvent) with statuses such as ATTEMPTED_DELIVERY, DELAYED and FAILURE, each with a happenedAt time, and can send them by webhook.',
          ],
        },
        {
          type: 'p',
          text: 'Webhooks bring speed; scheduled polling catches what webhooks miss. Put incoming events on a queue so a slow step does not lose data. If a carrier API is down, the workflow should retry with limits, mark affected cases as "data delayed" rather than "no problem", and reconcile on the next successful pull. Our [data and integration services](/services/data-and-integration) build these connections, and [business process automation services](/services/business-process-automation) cover the approval steps around them.',
        },
      ],
    },
    {
      heading: 'Metrics for shipment exception management',
      blocks: [
        {
          type: 'table',
          caption: 'Metrics, formulas and their limits',
          head: ['Metric', 'Formula', 'Limitation'],
          rows: [
            ['Detection delay', 'Case opened − first carrier event showing the problem', 'Depends on how fast carriers report'],
            ['Time to assignment', 'Owner assigned − case opened', 'Fast assignment is not fast resolution'],
            ['Resolution time', 'Average of case closed − case opened', 'Mixes easy and hard categories; report by type'],
            ['Resolved within target', 'Cases closed by deadline ÷ cases closed', 'Only as good as the deadlines you set'],
            ['Failed delivery recovery rate', 'Failed attempts later delivered or collected ÷ failed attempts', 'Some customers simply cancel'],
            ['Redelivery success rate', 'Successful second attempts ÷ second attempts', 'Depends on carrier and service'],
            ['Return-to-sender rate', 'Shipments returned to sender ÷ shipments', 'Includes refusals you cannot prevent'],
            ['Contacts per exception', 'Customer messages received ÷ exception cases', 'Low can mean silence, not satisfaction'],
            ['False alert rate', 'Cases closed as "no problem" ÷ cases opened', 'Tune thresholds with it'],
            ['Unowned exceptions', 'Open cases without an owner ÷ open cases', 'Should be close to zero'],
          ],
        },
        {
          type: 'p',
          text: 'Read the metrics together. A falling false alert rate is good only if detection delay is not rising at the same time. There are no reliable industry benchmarks here; compare against your own baseline before and after each change.',
        },
      ],
    },
    {
      heading: 'Implementation roadmap',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Map how exceptions are handled today:** who notices, where they look and how cases end.',
            '**List your data sources:** carriers, services, store, warehouse and help desk.',
            '**Agree internal categories** and the raw fields you will keep.',
            '**Pick one high-volume exception type,** often failed delivery attempts.',
            '**Define thresholds and owners** for that type.',
            '**Connect carrier events to orders,** including multi-package orders.',
            '**Build deduplication and event validation** before any alert goes out.',
            '**Add routing and notification rules.**',
            '**Add AI** for classification, summaries and drafts where wording varies.',
            '**Test** on past tracking history and simulated exceptions.',
            '**Run in shadow mode:** the system opens cases but people act as before, so you can compare.',
            '**Measure** false alerts, message accuracy and resolution time.',
            '**Expand** to the next exception type.',
          ],
        },
        {
          type: 'p',
          text: 'Automating every exception type on day one multiplies the thresholds, messages and carrier differences you must get right at once. One well-run category teaches you more than nine noisy ones.',
        },
      ],
    },
    {
      heading: 'When to automate, and when to wait',
      blocks: [
        {
          type: 'p',
          text: 'Shipment exception management automation pays off when you ship regularly across several carriers or services, tracking numbers are reliably attached to orders, staff spend real time investigating problem parcels, escalation responsibilities are clear, and you have enough tracking history to set thresholds.',
        },
        {
          type: 'p',
          text: 'It is premature when tracking numbers are often missing or wrong, carriers are not yet connected, or nobody owns the decision on a failed delivery. Fix those first. Customer-facing questions arriving by email are a separate job, covered in [support ticket triage automation](/blog/support-ticket-triage-automation); the two work best when the support team can see the exception case. More online-store workflows are on our [AI automation for ecommerce](/industries/ai-automation-for-ecommerce) page.',
        },
      ],
    },
    {
      heading: 'From knowing where a parcel is to knowing what happens next',
      blocks: [
        {
          type: 'p',
          text: 'Tracking tells you what happened to a package. Shipment exception management decides what happens next: accurate detection, a named owner, verified communication and a case that closes only when the outcome is confirmed. Automation makes that process consistent; it does not make carrier problems disappear.',
        },
        {
          type: 'callout',
          title: 'Map your exception process with us',
          text: 'If your team checks carrier portals by hand and hears about failed deliveries from customers, our [AI workflow automation services](/services/ai-workflow-automation) can connect your carriers, store, warehouse and help desk around your own rules. Start with a [free automation audit](/free-automation-audit): a 30-minute call with no obligation. We map one workflow with you and tell you plainly whether automation fits. We send a proposal only if it does.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'How long should we wait before treating a shipment as stalled?',
      answer:
        'There is no single number. Base it on the usual gap between scans for each carrier, service and route in your own tracking history, allow for weekends, holidays and customs, and alert only well beyond the normal gap. Review the threshold using your false alert rate.',
    },
    {
      question: 'Should customers be told about every tracking update?',
      answer:
        'No. Send messages when something changes for the customer: a confirmed new date, a failed attempt, an action they need to take, or a resolution. Repeating minor scans adds noise and leads to more support contacts, not fewer.',
    },
    {
      question: 'Can AI predict that a shipment will be late?',
      answer:
        'A model can flag shipments that look at risk based on past patterns, but that is an internal estimate, not a carrier commitment. Use it to open a case and investigate, and tell customers only what the carrier has confirmed.',
    },
    {
      question: 'What can we do after a failed delivery attempt?',
      answer:
        'It depends on the carrier and service. Common options include redelivery, holding the parcel for pickup, or correcting the address, each within the carrier’s time limits. The workflow should check which options apply to that shipment before offering them to the customer.',
    },
  ],
  related: [
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/blog/support-ticket-triage-automation', label: 'Support ticket triage automation' },
    { href: '/blog/ai-automation-monitoring', label: 'AI automation monitoring' },
    { href: '/free-automation-audit', label: 'Free automation audit' },
  ],
  sources: [
    { label: 'UPS API documentation: Tracking API (OpenAPI specification)', url: 'https://github.com/UPS-API/api-documentation/blob/main/Tracking.yaml', checked: '2026-12-19' },
    { label: 'UPS API documentation: Track Alert API (OpenAPI specification)', url: 'https://github.com/UPS-API/api-documentation/blob/main/UPSTrackAlert.yaml', checked: '2026-12-19' },
    { label: 'FedEx Developer Portal: Track API documentation', url: 'https://developer.fedex.com/api/en-us/catalog/track/docs.html', checked: '2026-12-19' },
    { label: 'FedEx Developer Portal: Advanced Integrated Visibility (shipment visibility webhook)', url: 'https://developer.fedex.com/api/en-us/catalog/shipment-visibility-webhook/docs.html', checked: '2026-12-19' },
    { label: 'Shopify Admin GraphQL API: FulfillmentEvent', url: 'https://shopify.dev/docs/api/admin-graphql/latest/objects/FulfillmentEvent', checked: '2026-12-19' },
    { label: 'Shopify Admin GraphQL API: FulfillmentEventStatus', url: 'https://shopify.dev/docs/api/admin-graphql/latest/enums/FulfillmentEventStatus', checked: '2026-12-19' },
    { label: 'Shopify Admin GraphQL API: Fulfillment', url: 'https://shopify.dev/docs/api/admin-graphql/latest/objects/Fulfillment', checked: '2026-12-19' },
    { label: 'Shopify: Ignore duplicate webhooks', url: 'https://shopify.dev/docs/apps/build/webhooks/ignore-duplicates', checked: '2026-12-19' },
    { label: 'Shopify: Webhook best practices', url: 'https://shopify.dev/docs/apps/build/webhooks/best-practices', checked: '2026-12-19' },
    { label: 'USPS PostalPro: Product Tracking and Reporting event descriptions (PDF, April 2026)', url: 'https://postalpro.usps.com/mnt/glusterfs/2026-04/PTR%20Event%20Descriptions_April%202026.pdf', checked: '2026-12-19' },
    { label: 'USPS FAQ: Hold for Pickup service', url: 'https://faq.usps.com/articles/Knowledge/Hold-for-Pickup-Service', checked: '2026-12-19' },
    { label: 'AfterShip Help Center: Learn about delivery status', url: 'https://support.aftership.com/en/article/learn-about-delivery-status-w8k45x', checked: '2026-12-19' },
    { label: 'AfterShip Help Center: Handle exception shipments with AfterShip Agent', url: 'https://support.aftership.com/en/tracking/articles/15441341-handle-exception-shipments-with-aftership-agent', checked: '2026-12-19' },
    { label: 'FTC: Business guide to the Mail, Internet, or Telephone Order Merchandise Rule', url: 'https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule', checked: '2026-12-19' },
    { label: 'Microsoft Learn: Azure OpenAI transparency note (limitations of generated content)', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/responsible-ai/openai/transparency-note', checked: '2026-12-19' },
  ],
};
