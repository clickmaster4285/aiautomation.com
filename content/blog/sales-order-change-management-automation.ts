// content/blog/sales-order-change-management-automation.ts
// Research, keyword ownership and sources: content/seo-content/blog-sales-order-change-management-automation-seo/
// (README report and score, 02 competitors and SERP, 03 keywords with autocomplete and Trends data, 06 evidence, 10 images).
// Owns "sales order change management" (+ sales order changes, order amendments, customer order change request,
// sales order cancellation, partial order cancellation, sales order revision, in-flight order changes, automate sales
// order changes). Subject: changes to ACCEPTED sales orders, by fulfillment state. Boundaries: new order intake and
// emailed PO reading belong to /products/ai-ecommerce-automation/ai-order-processing-automation; email triage to
// /blog/shared-inbox-automation; carrier problems after dispatch to /blog/shipment-exception-management-automation;
// returned stock to /blog/returned-inventory-management; construction change orders to
// /blog/construction-change-order-automation; general sync design to /blog/crm-erp-integration. Link, do not repeat.
// Vendor-neutral: no claim of prebuilt Clickmasters integrations. ERP behavior is cited as examples from Oracle Fusion,
// Business Central and NetSuite docs (06-evidence.md); SAP pages were unreadable, so SAP is never described.
// Every number in the example is hypothetical and labeled. No statistics about order changes (none verified).
// Company facts (founded 2022, 1,000+ projects) owner-confirmed. No links in FAQ answers.
import type { BlogArticle } from './types';

const ORACLE_CHANGE = 'https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/faiom/overview-of-managing-change-that-occurs-during-order-fulfillment.html';
const ORACLE_CONSTRAINTS = 'https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/faiom/processing-constraints.html';
const ORACLE_GUIDELINES = 'https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/faiom/guidelines-for-managing-change-that-occurs-during-order.html';
const ORACLE_REVISE = 'https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/fauom/revise-sales-orders-you-already-submitted.html';
const BC_RELEASE = 'https://learn.microsoft.com/en-us/dynamics365/business-central/release-reopen-documents';
const BC_UNDO = 'https://learn.microsoft.com/en-us/dynamics365/business-central/finance-how-reverse-journal-posting';
const BC_CORRECT_INVOICE = 'https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-correct-cancel-sales-invoice';
const BC_API_UPDATE = 'https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/api-reference/v2.0/api/dynamics_salesorder_update';
const NETSUITE_CLOSE_LINES = 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N1220357.html';
const X12_SETS = 'https://x12.org/products/transaction-sets';
const RFC_9110 = 'https://www.rfc-editor.org/rfc/rfc9110.html';
const AWS_IDEMPOTENCY = 'https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/';
const UCC_2_209 = 'https://www.law.cornell.edu/ucc/2/2-209';

const IMG = '/images/blog/sales-order-change-management-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const salesOrderChangeManagementAutomation: BlogArticle = {
  slug: 'sales-order-change-management-automation',
  title: 'Sales Order Change Management Automation | Clickmasters',
  metaDescription:
    'Sales order change management for B2B: match each amendment to the right order, check fulfillment state, approve, update ERP and WMS once, then confirm.',
  keywords:
    'sales order change management, sales order change management automation, sales order changes, order amendments, B2B order amendment, customer order change request, sales order cancellation, partial order cancellation, sales order revision, in-flight order changes, automate sales order changes, EDI 860 order change',
  h1: 'Sales Order Change Management: Amend Orders Without Fulfillment Errors',
  excerpt:
    'How B2B manufacturers and distributors can automate customer changes to accepted sales orders: match the request, check the fulfillment state, test inventory and warehouse impact, route approvals, update the ERP and warehouse once, and confirm only what the system confirms.',
  ogImage: `${IMG}/og.webp`,
  category: 'AI Workflow Automation',
  datePublished: '2026-12-23',
  dateModified: '2026-12-23',
  readMinutes: 26,
  intro: [
    'A customer emails on Tuesday: "Can you drop line 1 to 300, add 60 more brackets, push delivery to the 19th and ship to our Dayton warehouse instead?" The order was accepted last week. Stock is allocated. One line has already been picked.',
    'Entering a new order is one decision. Changing an accepted order is several. Someone has to find the right order, see what has already happened to it, and work out what each change does to stock, warehouse work, price, credit and the delivery promise. Then the change must reach every system that holds a copy of the order, and the customer must hear the real outcome.',
    'When this runs on email and memory, the usual failures follow. The warehouse ships the old quantity. The ERP and the warehouse disagree. A repeated email is applied twice. The customer is told "done" before anything changed.',
    '**Sales order change management** is the controlled process that prevents this. This guide is for order desk, customer service, operations and ERP teams at US manufacturers, distributors and wholesalers. It explains how to automate the process with your existing CRM, ERP, warehouse and email systems. All examples are hypothetical.',
  ],
  keyTakeaways: [
    'An amendment is checked against the order’s **current fulfillment state**. The same change can be routine before allocation and impossible after shipment.',
    'Match requests to orders by **stable identifiers**, and compare against the **current order version**, never a stale copy.',
    'Use AI to read and classify requests. Use **deterministic rules** for status, limits and thresholds. Leave **commercial exceptions to people**.',
    'Every change gets a **request ID** and is applied **once**, with version checks, so retries and repeated emails cannot double it.',
    'After shipment, a change becomes a **return, replacement, credit or new order**, not an edit.',
    'Confirm to the customer **only after the ERP and warehouse confirm** the update.',
  ],
  sections: [
    {
      heading: 'What is sales order change management?',
      blocks: [
        {
          type: 'p',
          text: 'Sales order change management is the process for handling customer-requested changes to a sales order after the business has accepted it. It covers intake, matching the request to the order, checking what the order’s current state allows, assessing the impact, approval, applying the change to every affected system, recording the new version and confirming the outcome.',
        },
        {
          type: 'p',
          text: 'It is not order entry. Reading a new purchase order and creating the sales order is a different job, covered in our page on [AI order processing automation](/products/ai-ecommerce-automation/ai-order-processing-automation). It is also not shipment exception handling or returns. This guide starts when an accepted order needs to change and ends when the change is applied, refused or turned into another document.',
        },
        {
          type: 'p',
          text: 'ERP vendors use different words. Oracle calls a change to a submitted order a "change order" and processes it as a new revision ([Oracle Order Management](' +
            ORACLE_CHANGE +
            ')). Others talk about order amendments, sales order revisions or modifications. The terms in this guide are generic, so the process works in any ERP.',
        },
      ],
    },
    {
      heading: 'Why accepted orders are harder to change than draft orders',
      blocks: [
        {
          type: 'p',
          text: 'A draft order is only a record. An accepted order has created commitments in other places. Each commitment has to be found and adjusted when the order changes:',
        },
        {
          type: 'list',
          items: [
            '**Inventory:** stock is reserved or allocated to the order, so other orders cannot use it.',
            '**Warehouse work:** pick lists, waves, cartons and labels may already exist.',
            '**Commercial terms:** price, discounts, freight and tax were calculated on the original lines.',
            '**Credit:** the order total was checked against the customer’s credit limit.',
            '**Promises:** the customer received an acknowledgment with dates and quantities.',
            '**Other copies:** the CRM, the warehouse system, the carrier and the customer portal may each hold a copy.',
          ],
        },
        {
          type: 'p',
          text: 'ERPs enforce some of this themselves. In Microsoft Dynamics 365 Business Central, releasing an order "makes it available for warehouse processing". You can reopen it to make changes, but "Reopening a document doesn’t remove warehouse restrictions." The item, location and unit of measure cannot change while related warehouse lines exist ([Business Central](' +
            BC_RELEASE +
            ')). Oracle lets administrators define processing constraints: rules for who can change an order, what can change and when. One predefined constraint blocks quantity updates on lines that are fulfilled, billed or shipped ([Oracle processing constraints](' +
            ORACLE_CONSTRAINTS +
            ')).',
        },
        {
          type: 'p',
          text: 'Those built-in rules are a floor, not a process. They stop some bad edits. They do not read the customer’s email, decide who approves a price change, tell the packer to stop or confirm to the customer. That is the work sales order change management automation covers.',
        },
      ],
    },
    {
      heading: 'Common customer order change requests and their impact',
      blocks: [
        {
          type: 'p',
          text: 'Each type of change touches different commitments. A quantity reduction frees stock. A ship-to change can alter freight, tax and the carrier. Treat each type as its own case with its own checks.',
        },
        {
          type: 'table',
          caption: 'Table A: Customer order change types and their operational impact',
          head: ['Change type', 'What it affects', 'Main check', 'Typical risk'],
          rows: [
            ['Quantity increase', 'Stock, allocation, price breaks, credit, carton count', 'Available stock at the shipping location; credit headroom', 'Promising stock that is committed elsewhere'],
            ['Quantity reduction', 'Allocation, picked stock, price breaks, minimums', 'How much is already picked or shipped', 'Warehouse ships the old quantity'],
            ['Delivery date change', 'Schedule, allocation priority, carrier booking', 'Capacity and stock on the new date', 'Stock released early goes to another order'],
            ['Ship-to address change', 'Freight, tax, carrier, route, labels', 'Address is valid and approved for the customer', 'Goods shipped to an unapproved or fraudulent address'],
            ['Product substitution', 'Stock, price, specification, customer approval', 'Substitute is approved and available', 'Wrong specification for a regulated or custom item'],
            ['Add an order line', 'Stock, credit, freight, picking', 'Same checks as a new line', 'Line added after the wave is built'],
            ['Remove an order line', 'Allocation, picked stock, minimums, freight', 'Line state; order minimums', 'Picked goods left in a packing area'],
            ['Partial cancellation', 'Open quantity, backorders, billing', 'Shipped + cancelled + open still equals the line quantity', 'Cancelling quantity that has shipped'],
            ['Full cancellation', 'Every line, reservations, invoices, prepayments', 'No line shipped or invoiced', 'Cancelling an order that is half on a truck'],
            ['Shipping instruction change', 'Packing, carrier service, delivery notes', 'Change reaches the packer and carrier in time', 'Instruction updated in the ERP only'],
          ],
        },
      ],
    },
    {
      heading: 'How fulfillment state decides what can change',
      blocks: [
        {
          type: 'p',
          text: 'The single most important input is the order line’s current state. Do not treat every stage alike. A change that is a field edit on an accepted order may need a physical stop, a putaway or a return once warehouse work starts.',
        },
        {
          type: 'figure',
          src: `${IMG}/state-window-1920.webp`,
          srcSet: srcSet('state-window'),
          alt: 'Sales order change window by fulfillment state: submitted and accepted orders can usually be edited with rules and validation; allocated or reserved orders need inventory rechecks and reallocation; once released to the warehouse, a change needs the warehouse to confirm it can stop or adjust the work; picked and packed orders need a hold, a physical stop and a putaway or repack, with approval; shipped and delivered orders cannot be edited and become a return, replacement, credit or new order; invoiced orders are corrected with a credit memo or corrective document, not by editing the invoice. The later the state, the fewer changes are possible and the more approval is needed.',
          width: 1920,
          height: 2616,
          caption: 'The change window narrows as the order moves through fulfillment.',
        },
        {
          type: 'table',
          caption: 'Table B: What can change at each fulfillment stage (a typical policy; your ERP and contracts set the real limits)',
          head: ['State', 'What has happened', 'Usually allowed', 'How the change is handled'],
          rows: [
            ['Submitted', 'Order received, not yet accepted', 'Any change', 'Edit and re-validate before acceptance'],
            ['Accepted or approved', 'Acknowledged to the customer; credit checked', 'Most changes', 'Apply with validation; re-check credit and price; send a revised acknowledgment'],
            ['Allocated or reserved', 'Stock reserved for the order', 'Most changes, with inventory checks', 'Release or reallocate stock; check availability for increases and substitutions'],
            ['Released to warehouse', 'Pick work created', 'Changes that the warehouse can still absorb', 'Hold the work; the warehouse confirms what it can stop before the ERP changes'],
            ['Picked', 'Goods taken from stock', 'Reductions and removals with putaway; some increases', 'Approval; putaway task for removed units; new pick for added units'],
            ['Packed', 'Goods in cartons, labels may exist', 'Narrow: stop, repack or ship as is', 'Physical stop at the pack station; approval; relabel if the address changes'],
            ['Shipped', 'Goods left the building', 'No edit to shipped quantity', 'Return, replacement, credit or a new order for extra quantity'],
            ['Delivered', 'Customer received the goods', 'No edit', 'Return or claim process; a new order for more'],
            ['Invoiced', 'Billed to the customer', 'No edit to the invoice', 'Credit memo, corrective document or supplementary invoice'],
          ],
        },
        {
          type: 'p',
          text: 'ERP documentation follows the same shape. Oracle says that once the fulfillment system has shipped the order, it is too late to accommodate the change, and the order entry specialist must create a return order instead ([Oracle](' +
            ORACLE_CHANGE +
            ')). In Business Central, a shipment that is posted but not invoiced can be undone with a corrective line, which keeps the original record ([Business Central undo](' +
            BC_UNDO +
            ')). After an invoice is partly or fully paid, you "must manually create a sales credit memo" ([Business Central invoices](' +
            BC_CORRECT_INVOICE +
            ')). NetSuite handles a remainder you will not fulfill by closing the line, which keeps a record of the original quantity ([NetSuite](' +
            NETSUITE_CLOSE_LINES +
            ')).',
        },
        {
          type: 'callout',
          title: 'Policy decisions to make before you automate',
          text: 'Software cannot choose these for you. Decide the **cutoff** after which changes are refused or charged. Decide when an **addition goes on a new order** instead of the existing one. Decide whether an unwanted remainder is **closed or cancelled**. Decide who may approve a change to **price, credit or a customer commitment**. Write the answers down; the rules engine enforces them.',
        },
      ],
    },
    {
      heading: 'Partial and full sales order cancellations',
      blocks: [
        {
          type: 'p',
          text: 'Cancellations need their own rules. They release stock, can reverse billing and often carry commercial terms. Treat a full cancellation and a partial cancellation as different requests.',
        },
        {
          type: 'list',
          items: [
            '**Full sales order cancellation** is only an edit while nothing on the order has shipped or been invoiced. Release every reservation, stop any warehouse work, and send deposits or prepayments to finance to refund under your terms.',
            '**Partial order cancellation** applies to the open remainder of a line, never to quantity that has shipped. After the change, the shipped, cancelled and open quantities must still add up to the ordered quantity.',
            '**Close or cancel.** Some ERPs let you close a line you will not fulfill. In NetSuite, closing a line manually keeps a record of the original order quantity ([NetSuite](' +
              NETSUITE_CLOSE_LINES +
              ')). Decide which one your business uses for an unwanted balance, and use it every time.',
            '**Cancel explicitly.** An integration should send a cancellation as its own instruction, not by leaving a line out of an update. Oracle states that it does not cancel order lines implicitly when a sales order is revised ([Oracle guidelines](' +
              ORACLE_GUIDELINES +
              ')).',
            '**Made-to-order and special items.** Cancelling goods built or bought for one customer is a commercial decision. Route it for approval, and apply cancellation charges only where your contract allows them.',
            '**Answer EDI partners.** If the request arrived as an 860, reply with an 865 that accepts or rejects each change.',
          ],
        },
        {
          type: 'callout',
          title: 'Hypothetical example: cancelling the rest of a partly shipped line',
          text: 'A line for 120 cartons has shipped 80. The customer asks to cancel "the rest of the order". The workflow cancels or closes the open 40, leaves the 80 shipped cartons and their invoice as they are, releases the 40 reserved cartons and confirms "80 shipped, 40 cancelled". If the customer also wants to send back some of the 80, that is a return, handled separately.',
        },
      ],
    },
    {
      heading: 'The sales order change management workflow, step by step',
      blocks: [
        {
          type: 'p',
          text: 'The automated workflow has fourteen steps. AI reads and classifies. Rules check status, limits and thresholds. Integrations move the change between systems. People decide the commercial exceptions.',
        },
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: 'Sales order change management workflow in fourteen steps: a customer sends a change by email, portal, sales rep, support or EDI 860; AI and rules classify it as a new order, amendment, cancellation or unrelated message; AI extracts the order number, customer reference, items, quantities and dates; rules match the order by stable ID and customer record; integration fetches the current order version and line states; rules compare requested values with current values line by line; rules check whether each change is allowed in the current state; rules and integration check inventory, warehouse work, price, credit and freight; a person approves exceptions and commercial decisions; integration applies the approved change once to the ERP with a request ID and version check; integration updates the warehouse, CRM and carrier; the new order version is recorded with the request and decision; the customer is confirmed only after the systems confirm; and anything rejected or incomplete stays in an exception queue with an owner and a reason. AI never overrides fulfillment rules and never says an order changed before the ERP confirms it.',
          width: 1920,
          height: 3243,
          caption: 'Fourteen steps from customer request to confirmed change, and who does each one.',
        },
      ],
      subsections: [
        {
          heading: '1. Capture the request from every channel',
          blocks: [
            {
              type: 'p',
              text: 'Changes arrive by email, through a customer portal, from a sales rep after a call, through customer service, and from EDI partners. In X12 EDI, a buyer sends an 860 "Purchase Order Change Request - Buyer Initiated", and the seller replies with an 865 to accept or reject the change ([X12](' +
                X12_SETS +
                ')). Put every channel into one queue, so a portal edit and an email about the same order are seen together.',
            },
            {
              type: 'p',
              text: 'Give each request its own **request ID** at intake, and keep the original message or file. Phone requests should be logged by the person who took the call, with the same fields as an email.',
            },
          ],
        },
        {
          heading: '2. Classify the request',
          blocks: [
            {
              type: 'p',
              text: 'A message about an order can be a new order, an amendment, a cancellation, a status question or something unrelated. AI is good at this first sort. Use a fixed list of request types, and let the model answer "unclear" rather than guess. Our guide to [automating a shared inbox](/blog/shared-inbox-automation) covers classification against a fixed list and how to split one email that asks for two things.',
            },
          ],
        },
        {
          heading: '3. Extract the change details',
          blocks: [
            {
              type: 'p',
              text: 'Extract the customer, the order number or customer PO, the affected lines, the requested values and any dates. Also extract what is missing. "Quantity change, no line identified" is a useful result: it tells the workflow to ask. Keep the extracted values next to the source text, so a reviewer can see where each value came from. To measure how often extracted values are right, see [how to test document extraction accuracy](/blog/document-extraction-accuracy).',
            },
          ],
        },
        {
          heading: '4. Match the request to the order',
          blocks: [
            {
              type: 'p',
              text: 'Match on stable identifiers: the sales order number, the customer account and the customer PO number. Then match lines by line number or item code, not by description. Names and descriptions are only supporting evidence.',
            },
            {
              type: 'list',
              items: [
                '**One open order matches:** continue.',
                '**Several open orders share the PO or item:** send to a person with the candidates listed.',
                '**No valid reference** ("last week’s order"): look for open orders for that customer, propose the likely one, and ask the customer or a rep to confirm. Never pick one silently.',
                '**The sender is not a known contact for the account:** hold for review, especially for ship-to changes.',
              ],
            },
          ],
        },
        {
          heading: '5. Retrieve the current order version and state',
          blocks: [
            {
              type: 'p',
              text: 'Read the order from the system that owns it, at the moment of processing. Record its version number or change token and the state of every line: allocated, released, picked, packed, shipped or invoiced. A copy in the CRM or a spreadsheet may be hours old.',
            },
          ],
        },
        {
          heading: '6. Compare requested values with current values',
          blocks: [
            {
              type: 'p',
              text: 'Build a line-by-line difference: field, current value, requested value, change. This makes vague requests concrete. "Make it 300" becomes "line 1 quantity 400 → 300, a reduction of 100". It also catches requests that change nothing, which often signal a repeated email.',
            },
          ],
        },
        {
          heading: '7. Check whether the change is allowed in this state',
          blocks: [
            {
              type: 'p',
              text: 'Apply your change policy as rules, per line: the state, the change type, the cutoff and the customer’s terms. The result for each line is one of four outcomes: **apply automatically**, **apply after warehouse confirmation**, **send for approval**, or **refuse and offer an alternative** (a return, a new order or a backorder).',
            },
          ],
        },
        {
          heading: '8. Check inventory, warehouse, price, credit and freight impact',
          blocks: [
            {
              type: 'p',
              text: 'For each line that may proceed, check what it affects:',
            },
            {
              type: 'list',
              items: [
                '**Inventory:** available-to-promise at the shipping location for increases, additions and substitutions. Reductions release stock.',
                '**Warehouse:** whether pick, pack or load work exists, and whether the warehouse can still stop or adjust it.',
                '**Price:** price breaks, contract prices and discounts recalculated on the new quantities.',
                '**Credit:** the new order total against the customer’s limit. An increase can cross it. Our guide to [automating credit limit reviews](/blog/customer-credit-limit-review-automation) covers the limits themselves, and our guide to [credit hold management](/blog/b2b-credit-hold-management-automation) covers investigating and releasing a held order.',
                '**Freight and tax:** a new ship-to or weight can change both.',
                '**Dates:** whether the new date is achievable, and whether delaying lets stock go to another order.',
              ],
            },
          ],
        },
        {
          heading: '9. Route to a person when judgment is required',
          blocks: [
            {
              type: 'p',
              text: 'Send the case to the right owner with everything assembled: the request, the difference, the line states, the impact checks and the rule that stopped it. The reviewer should not need to open three systems. Typical owners are the order desk for routine exceptions, the warehouse lead for released work, sales for price, finance for credit and the account manager for customer commitments.',
            },
          ],
        },
        {
          heading: '10. Apply the approved change to the order system',
          blocks: [
            {
              type: 'p',
              text: 'Write the change to the system that owns the order, using its supported interface, with the request ID and the version read in step 5. If the order changed in the meantime, the write must fail rather than overwrite. Business Central’s sales order API, for example, requires an If-Match header and will not update the order if the eTag does not match ([Business Central API](' +
                BC_API_UPDATE +
                ')). Send complete, deliberate payloads. Oracle warns that a revision imported through a channel sets line attributes it does not send to empty, and that cancellations must be requested explicitly ([Oracle guidelines](' +
                ORACLE_GUIDELINES +
                ')).',
            },
          ],
        },
        {
          heading: '11. Update dependent systems',
          blocks: [
            {
              type: 'p',
              text: 'Push the permitted changes to the warehouse system, the CRM, the carrier booking and the customer portal. Each update is tracked separately, so you know which ones succeeded. A warehouse that has not acknowledged the change has not made it.',
            },
          ],
        },
        {
          heading: '12. Record the sales order revision',
          blocks: [
            {
              type: 'p',
              text: 'Store the new version with the original request, the difference, the checks, the approver and the system responses. Keep the old version. When a customer asks why line 1 shipped 300, the answer should be one click away.',
            },
          ],
        },
        {
          heading: '13. Confirm to the customer after the update is verified',
          blocks: [
            {
              type: 'p',
              text: 'Send the confirmation only after the order system and the warehouse confirm. State exactly what changed, what did not and why, and the revised dates. For EDI partners, the 865 carries the acceptance or rejection. AI can draft the message; the facts in it come from the systems.',
            },
          ],
        },
        {
          heading: '14. Keep rejected and incomplete requests in an exception queue',
          blocks: [
            {
              type: 'p',
              text: 'Nothing disappears. A request that cannot be matched, is refused, fails an update or waits for the customer stays in a queue with an **owner**, a **reason**, a **due time** and the **next action**. The queue is how you know no change is lost in an inbox.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Automated checks before an amendment is accepted',
      blocks: [
        {
          type: 'p',
          text: 'These checks run before any change reaches the order system. Most are deterministic. Each failed check produces a reason the reviewer and the customer can understand.',
        },
        {
          type: 'table',
          caption: 'Table C: Automated checks before an amendment is accepted',
          head: ['Check', 'Question it answers', 'Source of truth', 'If it fails'],
          rows: [
            ['Sender authority', 'Is the sender a known contact allowed to change this account’s orders?', 'CRM contacts, customer master', 'Hold; verify with a known contact'],
            ['Order match', 'Does exactly one open order and line match?', 'ERP', 'Ask the customer or a rep to confirm'],
            ['Duplicate request', 'Has this request, or the same change, already been processed?', 'Change request log', 'Link to the earlier request; do not apply again'],
            ['Current version', 'Is the order still at the version the request was compared against?', 'ERP version or change token', 'Re-read and compare again'],
            ['State permission', 'Does this state allow this change type?', 'Change policy rules, ERP state', 'Approval, alternative or refusal'],
            ['Quantity limits', 'Is the new quantity at least what has shipped, and within minimums and pack sizes?', 'ERP lines, item master', 'Adjust or refuse with the reason'],
            ['Availability', 'Is the added quantity available on the date at the location?', 'ERP or inventory system', 'Offer partial, backorder or a later date'],
            ['Warehouse work', 'Can the warehouse still stop or adjust the work?', 'Warehouse system', 'Warehouse lead decides'],
            ['Price and discount', 'Does the change alter price beyond the approved terms?', 'Price lists, contracts', 'Sales approval'],
            ['Credit', 'Does the new total stay within the credit limit?', 'ERP or credit system', 'Finance review'],
            ['Address', 'Is the new ship-to valid and approved for this customer?', 'Customer master, address validation', 'Verify with the customer by a known channel'],
            ['Cutoff', 'Is the request inside the change window?', 'Change policy', 'Apply the late-change policy'],
          ],
        },
        {
          type: 'p',
          text: 'Ship-to changes deserve extra care. Changing to a ship-to already on the customer record is routine. A new address, especially one sent from an unfamiliar email address, should be treated as a risk and verified through a contact you already know, before any goods move.',
        },
      ],
    },
    {
      heading: 'Preventing duplicate, conflicting and outdated order amendments',
      blocks: [
        {
          type: 'p',
          text: 'The riskiest failures in automated amendments are applying a change twice and applying it to the wrong version of the order. Plan for each case:',
        },
        {
          type: 'list',
          items: [
            '**Repeated emails.** Customers resend when they do not hear back. Fingerprint each request (customer, order, lines, requested values) and link repeats to the original request instead of creating a new one.',
            '**Retries after a timeout.** If the ERP call times out, you do not know whether it succeeded. Send the same request ID again. An idempotent operation is one where a request can be retried "with no additional side effects" ([AWS Builders’ Library](' +
              AWS_IDEMPOTENCY +
              ')). If your ERP cannot detect a repeated request, read the order back before retrying.',
            '**Resubmitting a revision.** Oracle advises against resubmitting when a submission is not confirmed, because a resubmission creates another revision ([Oracle](' +
              ORACLE_REVISE +
              ')). Check the outcome first; retry second.',
            '**Outdated versions.** The rep changed the date while your workflow was checking stock. A version check makes the second write fail instead of overwriting the first. In HTTP APIs this is the If-Match header with a 412 Precondition Failed response, designed to prevent the "lost update" problem ([RFC 9110](' +
              RFC_9110 +
              ')).',
            '**Conflicting amendments.** Two requests for the same line with different values ("make it 300", then "make it 250") are not merged automatically. The later request does not silently win: a person confirms the intended value with the customer.',
          ],
        },
        {
          type: 'p',
          text: 'Our [guide to connecting a CRM and an ERP](/blog/crm-erp-integration) covers retries, duplicates and rate limits for syncs in general. Change requests need the same discipline at the level of each request.',
        },
      ],
    },
    {
      heading: 'Coordinating in-flight order changes with the warehouse',
      blocks: [
        {
          type: 'p',
          text: 'An in-flight order change, one made while the order is moving through the warehouse, is both a data change and a physical change. They are not the same thing. The ERP can show 300 units in seconds. The 100 units already picked are still on a cart until someone puts them away.',
        },
        {
          type: 'list',
          items: [
            '**Hold first, then change.** For released lines, put the warehouse work on hold before changing the order. Oracle describes pausing the current fulfillment task so the shipping system does not ship without the change ([Oracle](' +
              ORACLE_CHANGE +
              ')).',
            '**Let the warehouse confirm.** The warehouse system or lead confirms what it can still stop. A timeout is not a confirmation: the original work stands until the warehouse says otherwise.',
            '**Create the physical tasks.** A reduction after picking needs a putaway task. An increase needs a new pick. A ship-to change after packing needs a relabel.',
            '**Release stock you no longer need.** Reductions and cancellations should free the reservation, so other orders can use it.',
            '**Watch for late changes.** Track changes received after release. They show where your cutoff and your customers’ habits do not match.',
          ],
        },
        {
          type: 'p',
          text: 'Once goods have left the building, the problem changes owner. Delivery problems belong to [shipment exception handling](/blog/shipment-exception-management-automation). Goods coming back belong to [returned inventory management](/blog/returned-inventory-management).',
        },
      ],
    },
    {
      heading: 'Common exceptions and how to handle them',
      blocks: [
        {
          type: 'table',
          caption: 'Table D: Common exceptions, their causes and recommended handling',
          head: ['Exception', 'Likely cause', 'Recommended handling', 'Owner'],
          rows: [
            ['No valid order reference', 'Customer quoted their own reference or "last week’s order"', 'Propose candidates; confirm with the customer', 'Order desk'],
            ['Several matching orders', 'Same PO used on several orders', 'Show candidates; confirm the line', 'Order desk'],
            ['Duplicate request', 'Resent email; same change by portal and email', 'Link to the original; no second write', 'Automatic, logged'],
            ['Conflicting amendments', 'Customer changed their mind; two buyers', 'Hold both; confirm the intended value', 'Order desk'],
            ['Outdated order version', 'Another change landed first', 'Re-read; compare again; re-check', 'Automatic, then reviewer'],
            ['Change during picking or packing', 'Late request', 'Hold the work; warehouse confirms; approval', 'Warehouse lead'],
            ['Change after dispatch', 'Goods already shipped', 'Offer a return, credit, replacement or new order', 'Customer service'],
            ['Insufficient stock for an increase', 'Stock committed elsewhere', 'Offer partial, backorder or a later date', 'Order desk'],
            ['ERP update failed', 'Validation error, lock or timeout', 'Read back; retry once with the same request ID; escalate', 'Integration owner'],
            ['Warehouse update failed', 'Timeout or rejected message', 'Original work stands; reconcile; escalate', 'Warehouse lead'],
            ['Partial cancellation of a partly shipped line', 'Only the open remainder can be cancelled', 'Cancel or close the remainder; keep the shipped quantity', 'Order desk'],
            ['Change affects an issued invoice', 'Line already billed', 'Credit memo or corrective document; never edit the invoice', 'Finance'],
          ],
        },
      ],
    },
    {
      heading: 'Hypothetical example: a distributor amends an accepted order',
      blocks: [
        {
          type: 'callout',
          title: 'Hypothetical example. Not a Clickmasters client implementation.',
          text: 'A US industrial distributor accepted sales order **SO-48217** (customer PO 7731) for three lines, delivery March 12, ship to the customer’s Columbus site. Line 1: 400 hex bolts, **picked**. Line 2: 200 mounting brackets, **allocated**, with 40 more available at the shipping warehouse. Line 3: 50 anchor kits, **allocated**. The order is at version 1.',
        },
        {
          type: 'p',
          text: 'On March 8 the buyer emails: reduce bolts to 300, increase brackets to 260, deliver on March 19 instead, and ship to the Dayton warehouse.',
        },
        {
          type: 'table',
          caption: 'How the hypothetical request moves through the workflow',
          head: ['Step', 'What happens', 'Result'],
          rows: [
            ['Intake', 'Email logged as request CR-1093; sender is a known buyer for the account', 'One request, original kept'],
            ['Classification', 'AI classifies it as an amendment with four changes', 'Amendment, not a new order'],
            ['Matching', 'PO 7731 and the account match one open order, SO-48217', 'Order matched'],
            ['Version comparison', 'Current version 1 read from the ERP; line-by-line difference built', 'L1 −100, L2 +60, date +7 days, new ship-to'],
            ['State check', 'L1 is picked; L2 and L3 are allocated; nothing has shipped', 'L1 needs warehouse confirmation and approval'],
            ['Inventory check', 'Only 40 more brackets available; the remaining 20 arrive March 22', 'L2 can be 240 by March 19, not 260'],
            ['Address check', 'Dayton is already an approved ship-to on the customer record', 'Allowed; freight recalculated'],
            ['Human review', 'Order desk sees the summary; the warehouse confirms 100 bolts can go back to stock', 'Approves L1 and the date and address; offers two options for L2'],
            ['Customer decision', 'The buyer chooses 240 now and 20 on a backorder', 'Final scope agreed'],
            ['ERP update', 'Change applied once with CR-1093 and a version check', 'SO-48217 version 2'],
            ['Warehouse', 'Putaway task for 100 bolts; ship-to and date updated; hold released', 'Warehouse acknowledges'],
            ['Confirmation', 'Revised acknowledgment sent after both systems confirm', 'Customer told exactly what changed'],
          ],
        },
        {
          type: 'p',
          text: 'The step that matters is the bracket increase. The workflow did not tell the customer "done" and did not promise 260. It found the shortfall, a person offered real options, and the confirmation stated the agreed result: 240 on March 19, 20 on backorder for March 22. If the buyer had needed all 260 by March 19, the reviewer could have checked another warehouse or refused that part, and the other three changes would still have gone ahead. Tracking the 20 units until they ship, and deciding who gets stock when several orders compete for it, is covered in our guide to [backorder management for B2B orders](/blog/b2b-backorder-management-automation).',
        },
        {
          type: 'p',
          text: 'Had the bolts already shipped, the reduction would not be an order edit at all. It would become a return or a credit, handled through those processes.',
        },
      ],
    },
    {
      heading: 'AI versus rules versus people in sales order changes',
      blocks: [
        {
          type: 'p',
          text: 'AI is useful at the messy front of the process: reading free text and attachments. It is the wrong tool for deciding whether a change is allowed. That decision depends on facts in your systems and on your policy, so it should be made by rules that give the same answer every time. This split, AI for intake and rules for decisions, is how we approach [AI workflow automation](/services/ai-workflow-automation) for order desks.',
        },
        {
          type: 'table',
          caption: 'Table E: AI versus rules versus human decisions',
          head: ['Task', 'Who or what does it', 'Why', 'Control'],
          rows: [
            ['Understand a free-text request', 'AI', 'Customers write in their own words', 'Fixed request types; "unclear" allowed'],
            ['Extract details from emails and attachments', 'AI', 'Layouts and wording vary', 'Values shown next to source text'],
            ['Classify the amendment type', 'AI with rules', 'Wording varies; types are fixed', 'Low confidence goes to a person'],
            ['Summarize the differences for a reviewer', 'AI', 'Saves reading time', 'Summary links to the line-by-line difference'],
            ['Flag ambiguous requests', 'AI', 'Spots missing or vague references', 'Ambiguity always stops for a person'],
            ['Match stable order identifiers', 'Rules', 'IDs either match or they do not', 'Multiple matches go to a person'],
            ['Check current order status', 'Rules and integration', 'The ERP is the fact', 'Read at processing time'],
            ['Validate quantity limits and change windows', 'Rules', 'Policy must give the same answer every time', 'Tested rule set, versioned'],
            ['Apply approval thresholds', 'Rules', 'Thresholds are policy', 'Thresholds owned by a named manager'],
            ['Prevent duplicates', 'Rules', 'Request IDs and fingerprints are exact', 'Request log checked before every write'],
            ['Update authorized fields and verify responses', 'Integration', 'Only supported fields, only confirmed results', 'Version check; read-back'],
            ['Approve commercial exceptions', 'People', 'Price, margin and customer relationship', 'Named approver by threshold'],
            ['Resolve conflicting requests', 'People', 'Needs the customer’s real intent', 'Customer confirmation recorded'],
            ['Authorize unusual cancellations', 'People', 'Costs, contracts and stock exposure', 'Reason and approver recorded'],
            ['Decide disputed charges or contract consequences', 'People', 'Contract and relationship judgment', 'Decision recorded with the request'],
          ],
        },
        {
          type: 'p',
          text: 'Two rules are absolute. **AI never overrides a fulfillment restriction**, however confident it is. And **no message says an order changed until the order system confirms it.** A drafted confirmation waits for the system response.',
        },
        {
          type: 'p',
          text: 'Changes that alter what was agreed, such as price, delivery terms or cancellation of made-to-order items, are also commercial and contractual decisions. Under UCC Article 2, a modification to a contract for the sale of goods needs no new consideration to be binding, and a signed agreement can require modifications to be in a signed writing ([UCC § 2-209](' +
            UCC_2_209 +
            ')). States adopt the UCC with variations. This is general information, not legal advice: ask counsel how your terms apply.',
        },
      ],
    },
    {
      heading: 'Integration architecture for sales order changes',
      blocks: [
        {
          type: 'p',
          text: 'The workflow connects the systems you already run. Clickmasters builds on your existing platforms. We do not assume a prebuilt connector: what is possible depends on each system’s APIs, permissions and data quality.',
        },
        {
          type: 'table',
          caption: 'Systems in a sales order change workflow and what each one owns',
          head: ['System', 'Role in a change', 'Owns'],
          rows: [
            ['ERP or order management system', 'Applies the change; returns the new version', 'The authoritative sales order, line states, prices, invoices'],
            ['Warehouse management system', 'Holds, stops, re-picks, puts away', 'Physical work and its status'],
            ['Inventory platform', 'Answers availability and reallocates', 'Available-to-promise by location'],
            ['Shipping or transportation platform', 'Rebooks carrier and service; relabels', 'Shipment bookings'],
            ['CRM', 'Shows the change to sales; holds contacts', 'Customer contacts and account relationships'],
            ['Shared inbox and customer service platform', 'Intake and customer replies', 'Conversation history'],
            ['EDI translator', 'Receives 860s; sends 865s', 'Trading partner messages'],
            ['Accounting or invoicing system', 'Credits and corrective documents', 'Invoices and payments'],
            ['Change request log', 'Request IDs, differences, decisions, responses', 'The audit trail of the change process'],
          ],
        },
        {
          type: 'list',
          items: [
            '**One owner for the order.** The ERP or order management system holds the authoritative order. Other systems receive changes from it, and do not edit their own copies.',
            '**Preserve IDs and versions.** Every message carries the sales order number, line numbers, the request ID and the version the change was based on.',
            '**Decide what propagates.** Quantity and ship-to changes reach the warehouse and carrier. Price changes reach invoicing. Not every system needs every field.',
            '**Retry safely.** Use the same request ID on a retry, and read back the result before trying again if the target cannot detect repeats.',
            '**Detect conflicts.** A version mismatch stops the write and sends the case back to step 5.',
            '**Reconcile.** Compare order versions between the ERP and the warehouse on a schedule, so a missed update is found before it ships. Our guide to [reconciling data between two systems](/blog/data-reconciliation-between-systems) shows the checks.',
            '**Monitor the workflow itself.** Failed calls and growing queues should alert someone. See [how to monitor automations in production](/blog/ai-automation-monitoring).',
          ],
        },
        {
          type: 'p',
          text: 'Connecting the ERP, warehouse, CRM and EDI with version checks and safe retries is the core of our [data and integration services](/services/data-and-integration).',
        },
      ],
    },
    {
      heading: 'Version control and the audit trail',
      blocks: [
        {
          type: 'p',
          text: 'Never overwrite the original order without trace. Each change creates a new version, and the change record links the request to the result:',
        },
        {
          type: 'list',
          items: [
            'The original message or EDI file, as received.',
            'The request ID, the matched order and the version it was compared against.',
            'The line-by-line difference: field, old value, requested value, applied value.',
            'The checks run and their results, including the rule that stopped any line.',
            'The approver, the decision and the reason.',
            'Each system’s response, with timestamps.',
            'The confirmation sent to the customer.',
          ],
        },
        {
          type: 'p',
          text: 'With this record, a dispute can be answered from one place: what the customer asked for, what the business agreed to and when each system changed.',
        },
      ],
    },
    {
      heading: 'KPIs for sales order change management',
      blocks: [
        {
          type: 'p',
          text: 'Measure the process, not only the volume. These definitions use your own data. We do not quote industry benchmarks; none were verified for this guide. Compare against your own baseline before and after automation.',
        },
        {
          type: 'table',
          caption: 'Table F: Key performance indicators',
          head: ['KPI', 'How to calculate it', 'What it shows'],
          rows: [
            ['Average amendment processing time', 'Sum of (confirmation time − request received time) ÷ number of completed requests', 'How long customers wait for a real answer'],
            ['Automatic match rate', 'Requests matched to one order without a person ÷ all change requests', 'Quality of references and matching rules'],
            ['First-pass validation rate', 'Requests that pass every check the first time ÷ all matched requests', 'How often requests are complete and feasible'],
            ['Duplicate amendment rate', 'Requests identified as duplicates ÷ all change requests', 'Resends and multi-channel requests'],
            ['Manual review rate', 'Requests routed to a person ÷ all change requests', 'Where policy or data forces judgment'],
            ['Failed ERP update rate', 'Change writes that fail ÷ all change writes attempted', 'Integration reliability'],
            ['Changes after warehouse release', 'Changes received for lines already released ÷ all changes', 'Fit between your cutoff and customer behavior'],
            ['Incorrect shipments from outdated order data', 'Shipments that did not match the latest confirmed version ÷ all shipments with changes', 'Whether changes really reach the warehouse'],
            ['Customer confirmation delay', 'Average of (confirmation sent − final system update)', 'Whether customers hear promptly once the change is real'],
          ],
        },
      ],
    },
    {
      heading: 'How to implement sales order change management automation',
      blocks: [
        {
          type: 'p',
          text: 'Do not try to automate sales order changes for every channel and change type at once. Build in this order:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Map the current process.** Collect a few weeks of real change requests. Note the channels, the change types and the states they arrive in.',
            '**Write the change policy.** Cutoffs, the allowed changes per state, approval thresholds, new order versus amendment, close versus cancel.',
            '**Name the source of truth** for orders, stock, warehouse work, contacts and prices.',
            '**Standardize identifiers.** Order, line, customer and PO numbers that every system shares.',
            '**Start with one channel and two change types**, such as email requests for quantity and date changes.',
            '**Build intake, classification and matching**, with "unclear" and "ask" as normal outcomes.',
            '**Add the rule checks and the exception queue** before any automatic write.',
            '**Connect the ERP write** with request IDs, version checks and read-back. Then connect the warehouse.',
            '**Run in suggestion mode.** The workflow proposes; the order desk applies. Compare its proposals with what people did.',
            '**Turn on automatic apply** for the lowest-risk cases, such as date changes on allocated lines within the window.',
            '**Add channels and change types** one at a time: portal, EDI 860/865, substitutions, cancellations.',
            '**Review the KPIs monthly**, and adjust the policy where late changes or manual reviews cluster.',
          ],
        },
        {
          type: 'p',
          text: 'Coordinating the approvals, exception queues and handoffs between the order desk, warehouse, sales and finance is what our [business process automation services](/services/business-process-automation) cover. To estimate the return before you build, see [how to calculate workflow automation ROI](/blog/workflow-automation-roi).',
        },
      ],
    },
    {
      heading: 'Bringing order changes under control',
      blocks: [
        {
          type: 'p',
          text: 'Sales order change management automation is not about editing orders faster. It is about making sure that every customer change is matched to the right order, tested against what has already happened, decided by the right person when needed, applied once to every system and confirmed truthfully.',
        },
        {
          type: 'p',
          text: 'Start small. Pick one channel and two change types, write the policy for them, and run the workflow beside your order desk before you trust it to apply changes. Clickmasters was founded in 2022 and has delivered more than 1,000 projects across the wider business. If you want help mapping your order change process and the systems it touches, start with a [free automation audit](/free-automation-audit).',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is sales order change management?',
      answer:
        'It is the process for handling customer-requested changes to a sales order after the business has accepted it: capturing the request, matching it to the order, checking what the current fulfillment state allows, assessing the impact on stock, warehouse work, price and credit, approving exceptions, applying the change to every system and confirming the result.',
    },
    {
      question: 'What is an in-flight order change?',
      answer:
        'It is a change to an order that is already moving through fulfillment: allocated, released to the warehouse, picked or packed, but not yet shipped. The warehouse must confirm what it can still stop or adjust before the order is updated, and the change usually needs approval.',
    },
    {
      question: 'Can an accepted sales order be changed?',
      answer:
        'Usually, yes, but what can change depends on the order’s state. Before allocation most changes are simple edits. After release to the warehouse, the warehouse must confirm it can stop or adjust the work. After shipment, the shipped quantity cannot be edited; the change becomes a return, replacement, credit or new order.',
    },
    {
      question: 'What happens if a customer changes an order after picking has started?',
      answer:
        'The work should be put on hold before the order changes. The warehouse confirms what it can still adjust. A reduction needs a putaway task for the removed units, an increase needs a new pick, and the change usually needs approval because it creates extra handling.',
    },
    {
      question: 'Can I cancel a sales order that has partially shipped?',
      answer:
        'You can usually cancel or close the open remainder, but not the quantity that has shipped. The shipped quantity, the cancelled quantity and the open quantity should still add up to the original line quantity. A change to shipped goods goes through a return or credit.',
    },
    {
      question: 'Should I close or cancel an unwanted order balance?',
      answer:
        'It depends on your ERP and your policy. Many systems let you close a line or order, which keeps the original quantity on record and stops further fulfillment, while cancelling may reverse more of the order. Decide the rule once, write it down and apply it consistently.',
    },
    {
      question: 'When should a change become a new order instead of an amendment?',
      answer:
        'Many businesses put additions on a new order once the original has been released to the warehouse, so the existing pick, pack and shipment are not disturbed. Extra quantity after shipment is always a new order. Set the rule in your change policy so the order desk and the workflow apply it the same way.',
    },
    {
      question: 'How do order amendments affect inventory allocation?',
      answer:
        'Increases, added lines and substitutions need available stock at the shipping location on the requested date. Reductions and cancellations should release the reservation so other orders can use it. Delivery date changes can also shift allocation priority, so they need an availability check too.',
    },
    {
      question: 'Which order changes need approval?',
      answer:
        'Typically changes outside policy: price or discount changes beyond agreed terms, increases that exceed the credit limit, changes after warehouse release, cancellations of custom or made-to-order items, new ship-to addresses, and anything that alters a commitment to the customer. Set the thresholds and name the approver for each.',
    },
    {
      question: 'How does automation avoid applying the same change twice?',
      answer:
        'Each request gets a unique request ID, and repeated messages are linked to the original request. The write to the ERP carries that ID and the order version it was based on. A retry uses the same ID, and if the version has changed the write fails instead of overwriting.',
    },
    {
      question: 'Can AI change sales orders automatically?',
      answer:
        'AI can read requests, extract details, classify the change and draft summaries and replies. Whether a change is allowed should be decided by rules based on the order’s status and your policy, and commercial exceptions by people. AI should never override fulfillment restrictions or confirm a change before the ERP does.',
    },
    {
      question: 'How do EDI order changes work?',
      answer:
        'In X12 EDI, a buyer sends an 860 Purchase Order Change Request to change a previously submitted purchase order, and the seller can reply with an 865 to accept or reject the changes. These messages should enter the same change workflow and checks as email or portal requests.',
    },
    {
      question: 'How do amendments affect invoices?',
      answer:
        'Before invoicing, the change flows into the invoice normally. After invoicing, the invoice is not edited: the correction is made with a credit memo, a corrective document or a supplementary invoice, depending on your ERP, so the original stays in the audit trail.',
    },
  ],
  related: [
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/blog/shared-inbox-automation', label: 'Shared inbox automation' },
    { href: '/blog/crm-erp-integration', label: 'CRM and ERP integration' },
    { href: '/free-automation-audit', label: 'Free automation audit' },
  ],
  sources: [
    { label: 'Oracle Fusion Order Management 26A: Overview of managing change during order fulfillment', url: ORACLE_CHANGE, checked: '2026-12-23' },
    { label: 'Oracle Fusion Order Management 26A: Processing constraints', url: ORACLE_CONSTRAINTS, checked: '2026-12-23' },
    { label: 'Oracle Fusion Order Management 26A: Guidelines for managing change during order fulfillment', url: ORACLE_GUIDELINES, checked: '2026-12-23' },
    { label: 'Oracle Fusion Order Management 26A: Revise sales orders you already submitted', url: ORACLE_REVISE, checked: '2026-12-23' },
    { label: 'Microsoft Business Central: Release and reopen sales and purchase documents', url: BC_RELEASE, checked: '2026-12-23' },
    { label: 'Microsoft Business Central: Undo a posting (shipments)', url: BC_UNDO, checked: '2026-12-23' },
    { label: 'Microsoft Business Central: Correct or cancel a posted sales invoice', url: BC_CORRECT_INVOICE, checked: '2026-12-23' },
    { label: 'Microsoft Business Central API v2.0: Update salesOrders (If-Match)', url: BC_API_UPDATE, checked: '2026-12-23' },
    { label: 'Oracle NetSuite: Closing line items on sales orders', url: NETSUITE_CLOSE_LINES, checked: '2026-12-23' },
    { label: 'X12: Transaction sets 860 and 865', url: X12_SETS, checked: '2026-12-23' },
    { label: 'RFC 9110 HTTP Semantics: If-Match and 412 Precondition Failed', url: RFC_9110, checked: '2026-12-23' },
    { label: 'AWS Builders’ Library: Making retries safe with idempotent APIs', url: AWS_IDEMPOTENCY, checked: '2026-12-23' },
    { label: 'Cornell LII: UCC § 2-209 Modification, rescission and waiver', url: UCC_2_209, checked: '2026-12-23' },
  ],
};
