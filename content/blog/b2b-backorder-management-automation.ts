// content/blog/b2b-backorder-management-automation.ts
// Research, keyword ownership and sources: content/seo-content/blog-b2b-backorder-management-automation-seo/
// (README report and score, 02 competitors and SERP, 03 keywords with autocomplete and Trends data, 06 evidence, 10 images).
// Owns "backorder management" (+ backorder management process, backorder processing workflow, backorder tracking,
// available to promise inventory / ATP calculation, customer order allocation under shortage, partial order fulfillment).
// Subject: accepted B2B order quantities that cannot ship from available stock, from detection to closure.
// Boundaries: forecasting and replenishment decisions belong to /blog/ai-demand-forecasting; order amendments to
// /blog/sales-order-change-management-automation; post-shipment problems to /blog/shipment-exception-management-automation;
// returns to /blog/returned-inventory-management; ecommerce channel stock and oversell to the AI inventory product page.
// Link, do not repeat. Vendor-neutral: no claim of prebuilt Clickmasters integrations. Product behavior is attributed to
// the named product (Business Central, D365 Supply Chain Management, NetSuite, Oracle GOP), per 06-evidence.md. SAP pages
// were unreadable: never described. The FTC mail order rule does not state whether it covers B2B buyers: used only as a
// model for delay notices, never as a B2B obligation. UCC 2-307 quoted as the default rule, not legal advice.
// Every name and number in the example is hypothetical. No backorder, fill-rate or cost statistics (none verified).
// Company facts (founded 2022, 1,000+ projects) owner-confirmed. No links in FAQ answers.
import type { BlogArticle } from './types';

const D365_ATP = 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/sales-marketing/delivery-dates-available-promise-calculations';
const ORACLE_GOP_GLOSSARY = 'https://docs.oracle.com/cd/E18727_01/doc.121/e13378/T474179T478108.htm';
const ORACLE_GOP_OVERVIEW = 'https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/fascp/overview-of-global-order-promising.html';
const BC_PROMISING = 'https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-to-calculate-order-promising-dates';
const BC_RESERVE = 'https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-to-reserve-items';
const BC_PARTIAL = 'https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-send-partial-shipments';
const NS_PREFS = 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_3765927337.html';
const NS_COMMIT = 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_3765928460.html';
const NS_REALLOCATE = 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N2263567.html';
const NS_BACKORDERS = 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N2263962.html';
const NS_ALLOCATION = 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_156433189079.html';
const UCC_2307 = 'https://www.law.cornell.edu/ucc/2/2-307';
const CFR_435_2 = 'https://www.law.cornell.edu/cfr/text/16/435.2';
const FTC_ALERT = 'https://www.ftc.gov/system/files/documents/plain-language/alt051-selling-internet-prompt-delivery-rules.pdf';

const IMG = '/images/blog/b2b-backorder-management-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const b2bBackorderManagementAutomation: BlogArticle = {
  slug: 'b2b-backorder-management-automation',
  title: 'B2B Backorder Management Automation | Clickmasters',
  metaDescription:
    'Backorder management for B2B distributors: available-to-promise, approved allocation rules, partial shipments, supply-backed dates and clear closure.',
  keywords:
    'backorder management, backorder management automation, backorder management process, backorder processing workflow, available to promise inventory, ATP calculation, inventory allocation, partial order fulfillment, backorder tracking, backorder report, B2B order allocation',
  h1: 'B2B Backorder Management Automation: From Shortage to Resolution',
  excerpt:
    'How B2B manufacturers, wholesalers and distributors can manage order lines they cannot ship yet: calculate available-to-promise, allocate scarce stock by an approved policy, track backorder lines, promise only supply-backed dates, handle partial shipments and close every line with proof.',
  ogImage: `${IMG}/og.webp`,
  category: 'Data and Integration',
  datePublished: '2026-12-23',
  dateModified: '2026-12-28',
  readMinutes: 23,
  intro: [
    'Backorder management starts the moment accepted demand is larger than the stock you can ship. Four customers order the same valve this week. You have 580 on the shelf, but 30 are on quality hold, 200 are already promised to earlier orders and 50 are protected for a contract customer. A purchase order is due next week, and another has no confirmed date at all.',
    'Someone now has to decide which orders ship today, which quantities wait, who gets the limited stock, whether a partial shipment is acceptable and what date to give each customer. If that happens in spreadsheets and email, the same units get promised twice, dates are quoted from purchase orders nobody confirmed, and open backorder lines sit for weeks without an owner.',
    'This guide is for US distributors, wholesalers and manufacturers, and for the inventory, order management, customer service and ERP teams who run the process. It explains **backorder management automation**: available-to-promise, allocation policies, backorder lines, replenishment dates, partial shipments, customer commitments, exceptions, integrations and KPIs. Every example is hypothetical.',
  ],
  keyTakeaways: [
    'An inventory count is not a promise. Promise from **available-to-promise**: on hand minus holds, reservations, commitments and protected stock, plus only the incoming supply your rules accept.',
    'Allocate scarce stock by a **written, approved policy**. The policy does not change the shortage. It decides which customers carry it.',
    'Every backorder line needs a **quantity, a supply source, a date the customer was told and an owner**.',
    'Count incoming supply only when it is **confirmed enough** under your rules. An open purchase order is not a receipt date.',
    'Ship partially only where the customer and contract allow it. The default under the UCC is a single delivery **unless otherwise agreed**.',
    'Rules allocate and reserve; people approve exceptions. **AI summarizes and flags patterns but never sets customer priority.**',
  ],
  sections: [
    {
      heading: 'What is backorder management?',
      blocks: [
        {
          type: 'p',
          text: 'Backorder management is the process of handling accepted order quantities that cannot be shipped from available stock: deciding what ships now, recording what waits, linking each waiting quantity to future supply, giving the customer a date you can support and closing the line when it is shipped, canceled or otherwise resolved.',
        },
        {
          type: 'p',
          text: 'In B2B, a backorder is rarely a whole order. It is usually part of a line: 150 of 200 units ship now and 50 wait for a receipt. One customer has several open orders, contracts set priorities, and some customers refuse partial shipments. That is why B2B backorder management is about **order lines, policies and commitments**, not a "back in stock" email.',
        },
        {
          type: 'p',
          text: 'This guide starts after a shortage exists. Deciding how much to buy and when belongs to forecasting and replenishment, covered in our guide to [AI demand forecasting for inventory](/blog/ai-demand-forecasting). Changes a customer requests to an existing order are covered in [sales order change management](/blog/sales-order-change-management-automation).',
        },
      ],
    },
    {
      heading: 'Backorders, stockouts, preorders, replenishment and forecasts',
      blocks: [
        {
          type: 'p',
          text: 'These terms are often used as if they meant the same thing. They do not, and an automated workflow needs to treat each one differently.',
        },
        {
          type: 'table',
          caption: 'Five related concepts that a backorder workflow must keep apart',
          head: ['Concept', 'What it is', 'What the workflow does with it'],
          rows: [
            ['Stockout', 'An inventory condition: no eligible stock of the item at the location', 'Triggers the shortage check; it is not a customer commitment by itself'],
            ['Backorder', 'An accepted order quantity that remains unfulfilled pending future supply', 'Tracked as an open line with quantity, supply source, promised date and owner'],
            ['Preorder', 'An order placed before the product is available, under a defined commercial arrangement such as a release date', 'Follows its own release rules; not counted as a shortage of current stock'],
            ['Purchase-order replenishment', 'The process of obtaining more supply from suppliers, transfers or production', 'Provides supply records and dates that backorders can be linked to'],
            ['Inventory forecast', 'An estimate of future demand or supply requirements', 'Informs buying; never used as the basis for a customer delivery date'],
          ],
        },
        {
          type: 'p',
          text: 'One more term needs care. In many guides, **inventory allocation** means placing stock across warehouses and sales channels. In this guide it means dividing limited stock among competing customer order lines. Both are valid uses, but the second one is what a backorder workflow decides.',
        },
      ],
    },
    {
      heading: 'Why backorders occur in B2B',
      blocks: [
        {
          type: 'list',
          items: [
            '**Supplier delays.** A purchase order arrives late, short or not at all.',
            '**Demand above plan.** Several customers order more than expected in the same window.',
            '**Inventory discrepancies.** The system shows stock that cannot be found or is damaged.',
            '**Quality holds.** Received stock waits for inspection; our guide to [supplier corrective action requests](/blog/supplier-quality-incident-scar-automation) covers what happens when a supplier lot fails.',
            '**Transfer delays.** Stock moving between warehouses arrives later than planned.',
            '**Production delays.** A manufactured item misses its scheduled completion.',
            '**Protected allocations.** Stock reserved for contract customers or projects is not available to other orders.',
            '**Order changes.** An increase on one order consumes stock that another order expected.',
          ],
        },
      ],
    },
    {
      heading: 'Available-to-promise: what you can actually promise',
      blocks: [
        {
          type: 'p',
          text: 'Available-to-promise (ATP) is the quantity you can still commit to new demand on a given date. Microsoft describes ATP as "the quantity of an item that is available and can be promised to a customer on a specific date", and notes that the calculation includes "uncommitted inventory, lead times, planned receipts, and issues" ([Dynamics 365 Supply Chain Management](' +
            D365_ATP +
            ')). Oracle’s Global Order Promising glossary defines it as "The quantity of current on-hand stock, outstanding receipts and planned production which has not been committed through a reservation or placing demand" ([Oracle](' +
            ORACLE_GOP_GLOSSARY +
            ')).',
        },
        {
          type: 'p',
          text: 'There is no single universal formula. Each ERP calculates ATP its own way, and Dynamics 365 Supply Chain Management, for example, uses a cumulative method that looks ahead to future periods and sets a negative result to zero. What matters is that everyone in your business uses the same definitions. Terms vary by system, so this guide uses the following:',
        },
        {
          type: 'table',
          caption: 'Stock positions used in this guide (your ERP may name them differently)',
          head: ['Position', 'Meaning', 'Promiseable?'],
          rows: [
            ['Physical on hand', 'Units counted at the location', 'Not by itself'],
            ['Unavailable', 'On hand but blocked: quality hold, damaged, quarantined, in returns inspection', 'No'],
            ['Reserved', 'Specific units held for specific order lines, often picked or released', 'No, already taken'],
            ['Committed', 'Quantity promised to open orders but not yet tied to specific units', 'No, already promised'],
            ['Protected', 'Quantity set aside by policy for a contract, project or channel', 'Only to the protected demand'],
            ['Available', 'On hand minus unavailable, reserved, committed and protected', 'Yes, now'],
            ['Incoming supply', 'Purchase orders, transfers and production orders not yet received', 'Only if confirmed under your rules'],
            ['Available-to-promise', 'Available now plus accepted incoming supply, by date', 'Yes, from each date'],
            ['Projected availability', 'Future position including unconfirmed supply and forecasts', 'No, planning only'],
          ],
        },
        {
          type: 'p',
          text: 'An inventory count alone cannot support a delivery date. It ignores units already promised, units that cannot ship and the time it takes to receive, inspect and put away incoming stock. Business Central, for example, adds outbound warehouse handling time and shipping time to the shipment date to calculate the planned delivery date ([Business Central](' +
            BC_PROMISING +
            ')).',
        },
        {
          type: 'figure',
          src: `${IMG}/atp-1920.webp`,
          srcSet: srcSet('atp'),
          alt: 'Illustrative available-to-promise calculation: 580 units physically on hand, minus 30 on quality hold, 120 reserved for released orders, 80 committed to earlier open orders and 50 protected for a contract customer, leaves 300 units available to promise now. Incoming supply: a warehouse transfer of 60 units in transit, arriving March 13, counts from March 14; a supplier-confirmed purchase order of 400 units, expected March 18, counts from March 19; a purchase order of 300 units with no supplier confirmation is not promised. Projected available-to-promise is 300 now, 360 from March 14 and 760 from March 19.',
          width: 1920,
          height: 2039,
          caption: 'An illustrative ATP calculation. Only confirmed incoming supply counts, and only from the date it can ship.',
        },
      ],
      subsections: [
        {
          heading: 'An illustrative ATP calculation',
          blocks: [
            {
              type: 'table',
              caption: 'Illustrative ATP for one item at one warehouse (hypothetical figures)',
              head: ['Line', 'Quantity', 'Running ATP'],
              rows: [
                ['Physical on hand', '580', '580'],
                ['Less quality hold', '−30', '550'],
                ['Less reserved for released orders', '−120', '430'],
                ['Less committed to earlier open orders', '−80', '350'],
                ['Less protected for a contract customer', '−50', '300 (ATP now)'],
                ['Plus transfer in transit, arrives March 13, counts from March 14', '+60', '360 from March 14'],
                ['Plus supplier-confirmed purchase order, expected March 18, counts from March 19', '+400', '760 from March 19'],
                ['Purchase order with no supplier confirmation, buyer estimate March 30', 'Not counted', '760'],
              ],
            },
            {
              type: 'p',
              text: 'Each receipt counts from the day after it arrives because this business allows one day to receive and put away stock. Safety stock, if your policy protects it, would be subtracted the same way as the contract allocation.',
            },
          ],
        },
        {
          heading: 'Which incoming supply can back a customer date',
          blocks: [
            {
              type: 'p',
              text: 'Incoming supply is not equally reliable. Decide in advance which supply states may support a promise, and record the state on every backorder line.',
            },
            {
              type: 'table',
              caption: 'Supply states and whether they can support a customer promise (an illustrative policy)',
              head: ['Supply state', 'Typical evidence', 'Use for a customer date?'],
              rows: [
                ['Forecast or planned order', 'Planning output only', 'No'],
                ['Purchase order placed', 'PO sent; no supplier response', 'No, internal estimate only'],
                ['Supplier-acknowledged purchase order', 'Supplier confirmed quantity and ship date', 'Yes, if your policy accepts it, with a buffer'],
                ['Shipped by supplier', 'Advance ship notice or carrier tracking', 'Yes'],
                ['Transfer in transit', 'Transfer shipped from the sending warehouse', 'Yes'],
                ['Production order released', 'Scheduled completion date', 'Only if production confirms the date'],
                ['Received, awaiting inspection', 'Receipt posted; quality check pending', 'Yes, after the inspection time'],
                ['Received and released', 'Available to pick', 'Yes, now'],
              ],
            },
            {
              type: 'p',
              text: 'ERPs differ in what they count. NetSuite’s Supply Allocation feature, for example, can include future inventory that is "on-order and in-transit, but not yet received" ([NetSuite](' +
                NS_ALLOCATION +
                ')). Whether your business should promise from that supply is a policy decision, not a system default.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Inventory allocation policies for scarce stock',
      blocks: [
        {
          type: 'p',
          text: 'When demand exceeds ATP, an allocation policy decides who gets what. Every policy has trade-offs, and none is best for every business.',
        },
        {
          type: 'table',
          caption: 'Allocation policies for limited stock and their trade-offs',
          head: ['Allocation policy', 'How it works', 'Advantages', 'Risks and trade-offs'],
          rows: [
            ['First-in-first-out (order date)', 'Oldest accepted order lines are filled first', 'Simple, easy to explain and audit', 'Ignores contracts, urgency and order value'],
            ['Contractual customer priority', 'Customers with supply agreements are filled first, up to the agreed quantity', 'Honors legal and commercial commitments', 'Other customers wait longer; contracts must be current in the system'],
            ['Customer service-level agreements', 'Lines are ranked by the fill or lead time each customer’s agreement requires', 'Protects agreed service', 'Needs accurate agreement data; can starve customers without one'],
            ['Requested delivery date', 'Lines needed soonest are filled first', 'Minimizes the number of late lines', 'Customers can request early dates to jump the queue'],
            ['Critical customer or project', 'Named projects or critical uses, such as safety or outage work, are filled first', 'Serves the highest-impact need', 'Needs a clear, approved definition of "critical"'],
            ['Fair share (pro rata)', 'Stock is divided in proportion to each line’s open quantity', 'Spreads the shortage evenly', 'Every customer is short; rounding and pack sizes complicate it'],
            ['Minimum shipment quantity', 'A line is filled only if it can receive at least a set quantity or value', 'Avoids uneconomic small shipments', 'Small orders can wait repeatedly'],
            ['Complete-order preference', 'Orders that can ship complete are filled first', 'Fewer split shipments and freight costs', 'Large orders can wait behind many small ones'],
            ['Expiry and lot constraints', 'Lots are assigned by expiry date or customer lot rules', 'Meets shelf-life and traceability requirements', 'Eligible stock may be smaller than on hand'],
            ['Channel-specific reservations', 'Set quantities are held for a channel, such as distributors or ecommerce', 'Protects strategic channels', 'Stock can sit idle in one channel while another is short'],
          ],
        },
        {
          type: 'p',
          text: 'Most businesses combine policies in a fixed order: contract quantities first, then requested date, then order date as a tie-breaker, for example. ERPs support several of these. Business Central’s Reservation Worksheet offers allocation policies including "Equally" and "By Customer Priority", where "In cases of low inventory quantities, Business Central supplies higher-priority customers first" ([Business Central](' +
            BC_RESERVE +
            ')). NetSuite can commit orders by order priority, ship date or transaction date ([NetSuite](' +
            NS_PREFS +
            ')).',
        },
      ],
      subsections: [
        {
          heading: 'Write down and approve the policy',
          blocks: [
            {
              type: 'list',
              items: [
                '**Written and versioned.** The policy states the order of rules, tie-breakers, rounding to pack sizes and how protected stock is used. Each version has an effective date.',
                '**Approved by the business.** Sales, operations, finance and, where contracts are involved, legal agree it. The workflow applies the approved version and records which version decided each allocation.',
                '**Customer priority comes from data, not judgment.** Priority tiers and contract quantities are fields on the customer or agreement, maintained by named owners.',
                '**AI never invents priority.** It can show which customers a shortage affects, but it must not rank customers, override a contract or change an allocation.',
                '**Exceptions are recorded.** A manager who moves stock outside the policy does so through an approval with a reason, not by editing the allocation.',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'The backorder management workflow, step by step',
      blocks: [
        {
          type: 'p',
          text: 'The workflow below runs every time an order is accepted and every time supply or commitments change. Rules allocate, integrations move data, the warehouse ships and people decide exceptions.',
        },
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: 'Backorder management workflow in sixteen steps: an accepted sales order is checked against inventory; on-hand, reserved, committed, unavailable and incoming stock are retrieved; available-to-promise is calculated by configured rules; the line is evaluated by product, warehouse, requested date and customer; available quantity is allocated by the approved policy; the remaining quantity becomes a tracked backorder line; alternative warehouses and approved substitutes are checked; replenishment dates are retrieved; a realistic date is calculated; customer service and operations are alerted; the customer receives a verified status; allocation is re-evaluated when supply or commitments change; stock is reserved for the right lines; partial or complete shipments follow policy; ERP, order management, warehouse and reporting records are reconciled; and the backorder is closed only when shipped, canceled or otherwise resolved. AI assists with patterns, summaries and reports but never allocates stock or sets priority. People decide priority exceptions, substitutions outside the rules, conflicting commitments and unreliable supplier dates.',
          width: 1920,
          height: 3290,
          caption: 'Sixteen steps from shortage to resolution, and who or what performs each one.',
        },
      ],
      subsections: [
        {
          heading: 'Steps 1 to 4: check the order and calculate ATP',
          blocks: [
            {
              type: 'p',
              text: 'When an order is accepted, the workflow reads the current stock positions for each line: on hand, unavailable, reserved, committed, protected and incoming supply with its state and date. It calculates ATP with your configured rules, then evaluates the line by item, shipping warehouse, requested date and customer, including the customer’s partial-shipment setting and any contract allocation.',
            },
          ],
        },
        {
          heading: 'Steps 5 to 7: allocate, create backorder lines and check alternatives',
          blocks: [
            {
              type: 'p',
              text: 'Available quantity is allocated by the approved policy. Whatever remains becomes a **backorder line**, a tracked record with the open quantity, the allocation decision and the policy version that made it. The workflow then checks other warehouses and approved substitute items. Oracle’s order promising, for example, can split a line "according to location, time, substitution" when one location cannot fill it ([Oracle](' +
                ORACLE_GOP_OVERVIEW +
                ')). Substitutes outside a pre-approved list go to a person.',
            },
          ],
        },
        {
          heading: 'Steps 8 to 11: find supply, set a date and tell people',
          blocks: [
            {
              type: 'p',
              text: 'The workflow links each backorder line to the earliest eligible supply that is not already claimed by an earlier line: a purchase order, a transfer or a production order. It reads that supply’s state and date, adds receiving and handling time and sets an estimated ship date. Customer service and operations see the shortage, the affected customers and the date. The customer then receives a status through the approved channel, built from the verified order and supply data.',
            },
          ],
        },
        {
          heading: 'Steps 12 to 14: re-evaluate, reserve and ship',
          blocks: [
            {
              type: 'p',
              text: 'Allocation runs again when supply arrives, a supply date changes, an order is canceled or reduced, or stock is found or lost in a count. NetSuite, for example, notes that when you receive items from vendors, inventory can be automatically committed to fill backorders ([NetSuite](' +
                NS_REALLOCATE +
                ')). Units are then reserved for the chosen lines, and the warehouse ships partial or complete quantities according to each customer’s rule.',
            },
          ],
        },
        {
          heading: 'Steps 15 and 16: reconcile and close',
          blocks: [
            {
              type: 'p',
              text: 'After each shipment, the workflow checks that the ERP, order management, warehouse and reporting records agree: ordered quantity equals shipped plus canceled plus still open. A backorder line closes only when its open quantity is zero because the units shipped, the customer canceled them, an approved substitute shipped, or the quantity was reduced under your policy. Each closure records the reason.',
            },
          ],
        },
        {
          heading: 'How the workflow avoids allocating the same unit twice',
          blocks: [
            {
              type: 'list',
              items: [
                '**One owner for allocation.** One system, usually the ERP or order management system, owns reservations and commitments. Others read them and request changes.',
                '**One allocation run at a time per item and location.** Runs are queued, so two processes never divide the same stock at once.',
                '**Hard limits.** Committed quantity can never exceed eligible quantity. NetSuite states the rule plainly: "The total Quantity Committed of all orders cannot exceed the Quantity On Hand" ([NetSuite](' +
                  NS_REALLOCATE +
                  ')).',
                '**Firm lines stay firm.** Lines already picked or firmed are not reallocated by the system. In NetSuite, "Quantities on lines that are firmed cannot be reallocated to other orders" ([NetSuite](' +
                  NS_COMMIT +
                  ')).',
                '**Supply is claimed once.** Each incoming quantity is linked to specific backorder lines, so two customers are never promised the same receipt.',
                '**Idempotent updates.** Every allocation event carries an ID. A retried message updates the same record instead of reserving again.',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Coordinating replenishment with open backorders',
      blocks: [
        {
          type: 'p',
          text: 'Backorders and purchasing must see the same picture. The buyer needs to know which customer lines depend on each purchase order. Customer service needs to know when that purchase order moves.',
        },
        {
          type: 'list',
          items: [
            '**Demand linked to supply.** Each backorder line shows which purchase order, transfer or production order is expected to fill it.',
            '**Expedite signals.** When backordered quantity against a supply line is high or aging, the buyer receives a request to expedite or find another source.',
            '**Supplier confirmations.** A supplier acknowledgment or ship notice moves the supply to a promiseable state. A missing confirmation keeps it out of customer dates. How to check each acknowledgement against the PO before it counts is covered in our guide to [supplier purchase order acknowledgements](/blog/supplier-purchase-order-acknowledgement-automation).',
            '**Re-promise on slip.** When a supplier moves a date, the workflow recalculates every affected line in policy order, updates the estimated dates and tells customer service which customers need a new date.',
            '**Short receipts.** When fewer units arrive than expected, the allocation runs again in policy order, not in the order lines happen to be processed.',
          ],
        },
        {
          type: 'p',
          text: 'Deciding how much to reorder and when is a forecasting and planning task, covered in our [AI demand forecasting guide](/blog/ai-demand-forecasting). Coordinating the handoffs between purchasing, the warehouse and customer service, including expedite requests and approvals, is the work of our [business process automation services](/services/business-process-automation).',
        },
      ],
    },
    {
      heading: 'Partial fulfillment and ship-complete rules',
      blocks: [
        {
          type: 'p',
          text: 'Whether you may split a shipment is a commercial question before it is a system setting. Under the Uniform Commercial Code’s default rule, "Unless otherwise agreed all goods called for by a contract for sale must be tendered in a single delivery" ([UCC § 2-307](' +
            UCC_2307 +
            ')). Contracts, terms of sale and customer agreements usually set the actual rule, so record each customer’s preference and follow your contracts. This is general information, not legal advice.',
        },
        {
          type: 'p',
          text: 'ERPs store this preference. In Business Central, the Shipping Advice field on the customer card defaults to Partial, and setting it to Complete blocks partial quantities on that customer’s sales orders ([Business Central](' +
            BC_PARTIAL +
            ')). NetSuite offers commit settings that ship what is available and backorder the rest, ship only when everything is committed, or hold commitment altogether ([NetSuite](' +
            NS_PREFS +
            ')).',
        },
        {
          type: 'table',
          caption: 'Partial fulfillment scenarios and how to handle them',
          head: ['Scenario', 'Automated action', 'Human decision or approval', 'Customer communication'],
          rows: [
            ['Order can be partially shipped', 'Ship available quantity; create a backorder line for the rest', 'None if within policy', 'Shipped quantity now; date for the rest, based on confirmed supply'],
            ['Order must ship complete', 'Hold the line; do not reserve stock others could use unless policy says so', 'Approve holding reserved stock for a complete order', 'One date for the complete order'],
            ['Customer rejects a partial shipment', 'Change the line to ship-complete and re-run allocation', 'None, unless it conflicts with a contract', 'Confirm the change and the new single date'],
            ['Fulfillment from several warehouses', 'Propose a split by location with freight cost', 'Approve if extra freight exceeds a threshold', 'Each shipment and its date'],
            ['Split shipments within one order', 'Group lines that can ship together', 'None if allowed', 'Which lines ship now and which wait'],
            ['Revised delivery date', 'Recalculate from confirmed supply; flag affected lines', 'Customer service reviews before sending', 'New date, reason and options'],
            ['Product substitution', 'Offer only pre-approved substitutes', 'Approve any other substitute; customer agrees in writing', 'Substitute details and request for agreement'],
            ['Canceled backorder quantity', 'Release the allocation and claimed supply; re-run allocation', 'None if the customer canceled', 'Confirmation of the canceled quantity'],
            ['Long-running backorder', 'Escalate at the age threshold', 'Decide to expedite, substitute or offer cancellation', 'Proactive update with options'],
            ['Customer with contractual priority', 'Apply the contract allocation first', 'Resolve conflicts between contracts', 'Dates consistent with the contract terms'],
          ],
        },
      ],
    },
    {
      heading: 'Keeping customers informed with verified dates',
      blocks: [
        {
          type: 'p',
          text: 'The customer-facing date is a commitment. Send it only when it is backed by stock or by supply in a state your policy accepts. Never send a delivery promise based only on an unconfirmed replenishment estimate. If no supported date exists, say so and give the date you will next update the customer.',
        },
        {
          type: 'p',
          text: 'The FTC’s Mail, Internet, or Telephone Order Merchandise Rule is a useful model. It requires a seller to have a reasonable basis for any revised shipping date and, when it cannot ship on time, to offer the buyer the option to consent to the delay or cancel for a prompt refund ([16 CFR 435.2](' +
            CFR_435_2 +
            ')). The rule does not define "buyer" or expressly exclude business buyers, so confirm with counsel whether it applies to your order channels. Either way, the structure is sound: a supported date, a clear choice and a record. An FTC business alert adds: "It’s a good idea to keep a record of what your notice states, when you provide it, and the customer’s response" ([FTC](' +
            FTC_ALERT +
            ')).',
        },
        {
          type: 'list',
          items: [
            '**One source of status.** Notifications, the customer portal and order acknowledgments all read the same backorder line, so a customer never sees two dates.',
            '**Update B2B acknowledgments.** Where customers receive order acknowledgments electronically, send a revised acknowledgment when quantities or dates change.',
            '**Record every promise.** Store the date sent, the supply it relied on, the channel and the customer’s response.',
            '**Route replies.** Customer responses, such as accepting a split or canceling a quantity, come back to a tracked queue. Our guide to [turning a shared mailbox into tracked requests](/blog/shared-inbox-automation) covers that step.',
          ],
        },
      ],
    },
    {
      heading: 'Worked example: four customers, one short item',
      blocks: [
        {
          type: 'callout',
          title: 'Illustrative example. Not a Clickmasters client project.',
          text: 'A wholesale distributor stocks a 2-inch brass ball valve at one warehouse. On March 6 it holds the stock positions from the ATP calculation above: **300 units available to promise now**, plus **50 protected** for Customer D under a supply agreement. A transfer of 60 units arrives March 13 and a supplier-confirmed purchase order of 400 units is expected March 18. Each receipt can ship the next day. A further purchase order of 300 units has no supplier confirmation and is not used for promises.',
        },
        {
          type: 'table',
          caption: 'Accepted order lines competing for the item',
          head: ['Customer', 'Ordered', 'Order date', 'Requested ship date', 'Partial shipments'],
          rows: [
            ['A', '200', 'March 2', 'March 10', 'Allowed'],
            ['B', '150', 'March 3', 'March 9', 'Ship complete only'],
            ['C', '100', 'March 4', 'March 12', 'Allowed'],
            ['D (supply agreement, 50 protected)', '120', 'March 5', 'March 11', 'Allowed'],
            ['Total', '570', '', '', ''],
          ],
        },
        {
          type: 'p',
          text: 'Total demand is 570. Stock usable now is 350: the 300 ATP plus D’s 50 protected units. So **220 units must be backordered** whatever policy is used. The policy decides who waits.',
        },
        {
          type: 'table',
          caption: 'Policy 1: contract quantity first, then order date; ship-complete lines wait until they can ship whole',
          head: ['Step', 'Calculation', 'Result'],
          rows: [
            ['Protected stock', 'D receives its 50 protected units', 'D: 50 now, 70 open'],
            ['A (oldest order)', '300 − 200 = 100 left', 'A: 200 now, complete'],
            ['B (ship complete)', 'Needs 150, only 100 left, so it waits', 'B: 150 backordered'],
            ['C', '100 − 100 = 0 left', 'C: 100 now, complete'],
            ['D remainder', 'Nothing left for the other 70', 'D: 70 backordered'],
            ['Shipped now', '200 + 100 + 50 = 350', '220 on backorder (B 150, D 70)'],
            ['Transfer, ships March 14', 'B still cannot ship complete from 60; D takes 60', 'D: 10 open'],
            ['Purchase order, ships March 19', 'B 150 + D 10 = 160 of 400; 50 restores D’s protection', '190 units available to promise'],
          ],
        },
        {
          type: 'p',
          text: 'On March 6 the customers are told: B, complete shipment estimated March 19; D, 50 now, 60 on March 14 and 10 on March 19. Each date names the supply it depends on. The unconfirmed purchase order plays no part. If the supplier later moved the 400-unit order to March 23, the workflow would recalculate B and D in policy order, move their dates to March 24 and route both updates to customer service before sending.',
        },
        {
          type: 'table',
          caption: 'Policy 2: contract quantity first, then earliest requested date',
          head: ['Step', 'Calculation', 'Result'],
          rows: [
            ['Protected stock', 'D receives its 50 protected units', 'D: 50 now, 70 open'],
            ['B (requested March 9)', '300 − 150 = 150 left', 'B: 150 now, complete'],
            ['A (requested March 10)', 'Needs 200, receives 150; 0 left', 'A: 150 now, 50 backordered'],
            ['D (requested March 11)', 'Nothing left for the other 70', 'D: 70 backordered'],
            ['C (requested March 12)', 'Nothing left', 'C: 100 backordered'],
            ['Shipped now', '150 + 150 + 50 = 350', '220 on backorder (A 50, D 70, C 100)'],
            ['Transfer, ships March 14', 'A 50 first, then D 10', 'A complete; D: 60 open'],
            ['Purchase order, ships March 19', 'D 60 + C 100 = 160 of 400; 50 restores D’s protection', '190 units available to promise'],
          ],
        },
        {
          type: 'table',
          caption: 'The same shortage under two approved policies',
          head: ['Customer', 'Requested', 'Policy 1: shipped (date complete)', 'Policy 2: shipped (date complete)'],
          rows: [
            ['A', 'March 10', '200 now (on time)', '150 now, 50 March 14 (4 days late)'],
            ['B', 'March 9', '150 March 19 (10 days late)', '150 now (on time)'],
            ['C', 'March 12', '100 now (on time)', '100 March 19 (7 days late)'],
            ['D', 'March 11', '50 now, 60 March 14, 10 March 19', '50 now, 10 March 14, 60 March 19'],
            ['Backordered now', '', '220 units on 2 lines', '220 units on 3 lines'],
          ],
        },
        {
          type: 'p',
          text: 'Neither result is right in general. Policy 1 rewards the oldest orders and leaves B, who asked for a complete shipment, waiting longest. Policy 2 meets the most urgent request but splits A and delays C. The business chooses, approves and records the policy before the shortage, not during it.',
        },
        {
          type: 'table',
          caption: 'Final reconciliation (both policies)',
          head: ['Check', 'Calculation', 'Result'],
          rows: [
            ['Demand fulfilled', '350 now + 60 March 14 + 160 March 19 = 570', 'Equals ordered quantity'],
            ['Supply used', '50 protected + 300 ATP + 60 transfer + 160 of the purchase order = 570', 'No unit used twice'],
            ['Purchase order remainder', '400 − 160 = 240: 50 protected again, 190 available', 'Matches the ERP'],
            ['Open backorder lines', 'Ordered − shipped − canceled = 0 for every line', 'All lines closed as shipped'],
            ['Quality hold', '30 units remain on hold, not promised', 'Unchanged'],
          ],
        },
      ],
    },
    {
      heading: 'Where AI helps, where rules decide and where people approve',
      blocks: [
        {
          type: 'p',
          text: 'Allocation is a policy decision that has to give the same answer every time. That makes it a job for deterministic rules, not AI. AI is useful around the edges: reading, grouping and summarizing.',
        },
        {
          type: 'table',
          caption: 'AI, rules and human responsibilities in backorder management',
          head: ['Task', 'Who or what does it', 'Control'],
          rows: [
            ['Identify recurring shortage patterns by item, supplier or location', 'AI', 'Reported for review; changes nothing'],
            ['Summarize backorder causes for a period', 'AI', 'Summary links to the underlying lines'],
            ['Categorize shortage-related customer messages', 'AI', 'Low confidence goes to a person'],
            ['Flag unusual changes in supplier lead times', 'AI', 'Buyer reviews; no automatic date change'],
            ['Prepare operational reports and commentary', 'AI', 'Figures come from the rules engine; a person approves the commentary'],
            ['Suggest alternative fulfillment options', 'AI', 'Suggestions only; a person decides'],
            ['Calculate eligible inventory and ATP', 'Rules', 'Configured, tested definitions'],
            ['Apply the allocation policy', 'Rules', 'Approved policy version recorded on each line'],
            ['Check reservations and prevent duplicate allocation', 'Rules', 'Hard limits and one run at a time'],
            ['Create backorder records and update order status', 'Rules', 'Every change logged with a reason'],
            ['Apply approved replenishment and re-promise rules', 'Rules', 'Only accepted supply states count'],
            ['Trigger notifications', 'Rules', 'Templates fed by verified data'],
            ['Reconcile system updates', 'Integration', 'Read back and compare'],
            ['Approve priority exceptions', 'People', 'Named approver and reason'],
            ['Resolve conflicting customer commitments', 'People', 'Sales and operations decide together'],
            ['Authorize substitutions outside predefined rules', 'People', 'Customer agreement recorded'],
            ['Handle contractual disputes', 'People', 'Contract owner or legal'],
            ['Approve exceptional allocation decisions', 'People', 'Recorded as a policy exception'],
            ['Resolve unreliable supplier commitments', 'People', 'Buyer decides which dates count'],
          ],
        },
        {
          type: 'p',
          text: 'The principle is simple: **rules allocate, people approve exceptions, AI informs.** AI is not an inventory allocation authority.',
        },
      ],
    },
    {
      heading: 'Handling backorder exceptions',
      blocks: [
        {
          type: 'p',
          text: 'Every exception needs a detection rule, an owner, a permitted automated action, an escalation path and a closure condition. Nothing waits in an inbox without one.',
        },
        {
          type: 'table',
          caption: 'Backorder exceptions: detection, ownership and closure',
          head: ['Exception', 'Detection and data', 'Owner', 'Automated action', 'Escalation', 'Closed when'],
          rows: [
            ['Supplier delivery delay', 'New supplier date later than the linked lines need; PO, lines, dates', 'Buyer', 'Recalculate dates; flag affected customers', 'Purchasing manager if no new date in a set time', 'New date confirmed and customers updated'],
            ['PO with uncertain receipt date', 'No acknowledgment by a set day; PO, supplier', 'Buyer', 'Keep supply out of promises; request confirmation', 'Purchasing manager', 'Supplier confirms or PO is replaced'],
            ['Inventory discrepancy', 'Count or pick shortage against system stock; location, item, count', 'Inventory control', 'Block the difference; re-run allocation', 'Warehouse manager', 'Count corrected and allocation re-run'],
            ['Reserved stock no longer available', 'Pick fails for reserved units; reservation, location', 'Warehouse supervisor', 'Release the reservation; reallocate by policy', 'Inventory control', 'Line re-reserved or backordered with a date'],
            ['Warehouse transfer delay', 'Transfer not received by its date; transfer, carrier status', 'Logistics coordinator', 'Move dependent lines to the next supply', 'Operations manager', 'Transfer received or lines re-promised'],
            ['Conflicting allocation rules', 'Two rules give different results; policy version, lines', 'Policy owner', 'Stop the run for the item; keep current allocations', 'Operations director', 'Rule corrected and approved'],
            ['Product discontinued', 'Item status changes with open backorders; item, lines', 'Product manager', 'Stop new promises; list affected lines', 'Sales manager', 'Each line substituted or canceled with the customer'],
            ['Substitution unavailable', 'Approved substitute has no ATP; substitute item', 'Customer service', 'Keep the original backorder; flag the line', 'Product manager', 'Original supply arrives or customer chooses'],
            ['Multiple orders competing for limited stock', 'Demand exceeds ATP; lines, policy', 'Order management', 'Allocate by policy; create backorder lines', 'Sales and operations for priority disputes', 'All lines allocated or backordered with dates'],
            ['Customer rejects partial fulfillment', 'Reply or flag on the order; customer rule', 'Customer service', 'Switch to ship-complete; re-run allocation', 'Account manager if it conflicts with a contract', 'New date confirmed to the customer'],
            ['Failed ERP synchronization', 'Write not acknowledged or read-back mismatch; event ID', 'Integration owner', 'Retry with the same event ID; hold notifications', 'IT on repeated failure', 'All systems match'],
            ['Duplicate allocation event', 'Same event ID or committed quantity above eligible; event log', 'Integration owner', 'Ignore the duplicate; reverse any excess', 'Inventory control', 'Commitments within eligible stock'],
            ['Backorder over the age threshold', 'Open line older than your threshold; line age, supply', 'Customer service lead', 'Notify owner; offer options per policy', 'Operations director', 'Line shipped, substituted or canceled'],
          ],
        },
        {
          type: 'p',
          text: 'Problems after a shipment leaves, such as carrier delays or failed deliveries, belong to a different process, covered in [shipment exception management](/blog/shipment-exception-management-automation). Confirming that backordered quantities actually reached the customer is covered in [proof of delivery automation](/blog/proof-of-delivery-automation).',
        },
      ],
    },
    {
      heading: 'Integrating ERP, warehouse and order systems',
      blocks: [
        {
          type: 'p',
          text: 'A backorder workflow reads from and writes to many systems. The design starts with ownership: which system holds the authoritative value for each piece of data.',
        },
        {
          type: 'table',
          caption: 'Systems in a backorder workflow (typical ownership; yours may differ)',
          head: ['System', 'Role in backorder management', 'Usually authoritative for'],
          rows: [
            ['ERP', 'Holds orders, purchase orders and the financial inventory record', 'Order lines, commitments, purchase orders, item and customer data'],
            ['Order management system, where used', 'Calculates ATP and allocates across locations', 'Reservations and promised dates, if it owns them'],
            ['Warehouse management system', 'Picks, ships and counts', 'Physical location stock, picks and shipments'],
            ['Inventory platform', 'Consolidates stock across locations', 'Network availability view'],
            ['Purchasing and procurement', 'Issues and tracks purchase orders', 'Supply quantities, dates and confirmation state'],
            ['Supplier systems or portals', 'Send acknowledgments and ship notices', 'Supplier-confirmed dates'],
            ['Production planning', 'Schedules manufactured supply, and [reschedules it after a disruption](/blog/manufacturing-production-rescheduling-automation)', 'Planned completion dates'],
            ['CRM', 'Shows account context to sales', 'Account owner and relationship notes, not stock'],
            ['Customer service platform', 'Handles customer messages and cases', 'The conversation and case status'],
            ['Reporting and analytics', 'Measures backorders and fulfillment', 'Nothing; reads only'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Authoritative balance.** One system owns the inventory balance per location, usually the WMS for physical stock and the ERP for the financial record. The workflow reads the same source every time.',
            '**Reservations and commitments.** One system owns them. Others receive events when they change and never edit them directly.',
            '**Incoming supply.** Each supply line carries its quantity, date and confirmation state, so the ATP rules can decide what counts.',
            '**Order-line status.** Each line has a status, such as allocated, backordered, partially shipped, shipped or canceled, with the open quantity and promised date.',
            '**Allocation history.** Every allocation, reallocation and release is logged with the policy version, the trigger and the user or rule.',
            '**Safe retries.** Updates carry an event ID. A retry after a timeout updates the same record instead of creating a second reservation.',
            '**Consistent customer status.** The portal, notifications and acknowledgments read the backorder line, never a copy.',
            '**Data quality checks.** Negative stock, commitments above on hand and supply lines without dates are caught early. Our guide to [automated data quality monitoring](/blog/automated-data-quality-monitoring) shows how, and [reconciling data between two systems](/blog/data-reconciliation-between-systems) covers matching records afterward.',
          ],
        },
        {
          type: 'p',
          text: 'Connecting inventory, order, warehouse and replenishment data with these controls is the core of our [data and integration services](/services/data-and-integration). We do not assume a prebuilt connector: what is possible depends on each system’s APIs, permissions and configuration.',
        },
      ],
    },
    {
      heading: 'KPIs and backorder reporting',
      blocks: [
        {
          type: 'p',
          text: 'Measure the process with your own data over a fixed period, such as a month. We do not quote industry benchmarks; none were verified for this guide. Decide whether you measure by order, by line or by unit, and keep that choice consistent.',
        },
        {
          type: 'table',
          caption: 'Backorder KPIs: numerator, denominator and period',
          head: ['KPI', 'Numerator', 'Denominator', 'What it shows'],
          rows: [
            ['Backorder rate', 'Order lines with any backordered quantity in the period', 'Order lines accepted in the period', 'How often demand meets a shortage'],
            ['Backordered units share', 'Units backordered in the period', 'Units ordered in the period', 'Size of the shortage'],
            ['Average backorder age', 'Sum of days open for backorder lines open at period end', 'Backorder lines open at period end', 'How long customers are waiting now'],
            ['Backorder fulfillment cycle time', 'Sum of days from backorder creation to closure', 'Backorder lines closed in the period', 'How quickly shortages are resolved'],
            ['Backorder cancellation rate', 'Backordered units canceled in the period', 'Backordered units closed in the period', 'Demand lost while waiting'],
            ['Fill rate', 'Units shipped by the first planned shipment', 'Units ordered', 'Share of demand met from stock'],
            ['On-time fulfillment rate', 'Lines shipped complete by the first promised date', 'Lines due in the period', 'Reliability of commitments'],
            ['Partial shipment rate', 'Orders shipped in more than one shipment', 'Orders shipped in the period', 'Split shipments and their cost'],
            ['Supplier replenishment reliability', 'Supply lines received complete by the confirmed date', 'Supply lines due in the period', 'Which supplier dates can be trusted'],
            ['Estimated date accuracy', 'Backorder lines shipped by the first date given to the customer', 'Backorder lines closed as shipped', 'Quality of promises'],
            ['Allocation exception rate', 'Allocations changed by an approved exception', 'All allocations in the period', 'How often the policy is overridden'],
            ['Backorders with an owner', 'Open backorder lines with a named owner', 'All open backorder lines', 'Accountability (target: all)'],
          ],
        },
        {
          type: 'p',
          text: 'These figures are only useful if people see them in time. An aging report by customer and supplier, a daily list of lines with no supported date and a weekly summary of shortage causes are typical starting points. NetSuite, for example, provides backorder reports grouped by transaction and by item ([NetSuite](' +
            NS_BACKORDERS +
            ')). Building dashboards, threshold alerts and approved written summaries from these figures is what our [AI reporting automation services](/services/ai-reporting-automation) do.',
        },
      ],
    },
    {
      heading: 'How to implement backorder management automation in phases',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Agree the definitions.** On hand, unavailable, reserved, committed, protected and ATP, in your ERP’s terms.',
            '**Write the allocation policy** and the supply confirmation rules, and get them approved.',
            '**Record customer rules:** partial or complete shipments, contract quantities and priority tiers.',
            '**Make backorders visible first.** Build an open-backorder report with age, supply link and owner before changing any process.',
            '**Link backorder lines to supply** and add supplier confirmation states.',
            '**Automate date calculation** from accepted supply only, and review dates before sending for the first weeks.',
            '**Automate allocation on receipt** for one item group or warehouse, with one allocation run at a time.',
            '**Add customer notifications** fed by the backorder line, with replies routed to a tracked queue.',
            '**Add exception queues** with owners, thresholds and escalation.',
            '**Add reconciliation checks** across ERP, order management and warehouse records.',
            '**Extend** to more warehouses, substitutes and production supply.',
            '**Review KPIs and the policy** monthly, and change the policy only through approval.',
          ],
        },
      ],
    },
    {
      heading: 'From stock shortage to confirmed customer resolution',
      blocks: [
        {
          type: 'p',
          text: 'A backorder is a promise you have not yet kept. Managing it well means calculating what you can really promise, dividing scarce stock by a policy the business approved, giving dates only from confirmed supply and closing every line with proof. Rules do the allocation, people own the exceptions and AI helps everyone see the patterns.',
        },
        {
          type: 'p',
          text: 'Clickmasters was founded in 2022 and has delivered more than 1,000 projects across the wider business. If your team manages backorders across an ERP, spreadsheets and inboxes, start with a [free automation audit](/free-automation-audit). We will map your stock positions, allocation rules, supply data and customer communications before recommending what to automate.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is backorder management?',
      answer:
        'It is the process of handling accepted order quantities that cannot ship from available stock: deciding what ships now, tracking what waits, linking it to future supply, giving the customer a supported date and closing the line when it is shipped, canceled or resolved.',
    },
    {
      question: 'What is the difference between a backorder and a stockout?',
      answer:
        'A stockout is an inventory condition: no eligible stock is available. A backorder is a customer commitment: an accepted order quantity that waits for future supply. A stockout often causes backorders, but only accepted orders become backorders.',
    },
    {
      question: 'What is the difference between a backorder and a preorder?',
      answer:
        'A preorder is placed before a product is available, under a defined arrangement such as a release date. A backorder is an order for an available product that cannot be filled from current stock. They follow different rules and should be tracked separately.',
    },
    {
      question: 'How do you calculate available to promise?',
      answer:
        'Start with on-hand stock, subtract unavailable, reserved, committed and protected quantities, then add incoming supply from the date it can ship, counting only supply your rules accept as confirmed. Each ERP has its own exact method, so align your definitions with your system.',
    },
    {
      question: 'How should limited stock be allocated among customers?',
      answer:
        'By a written policy the business has approved, such as contract quantities first, then requested date, then order date. Common policies include first-in-first-out, contractual priority, requested date, fair share and complete-order preference. Each has trade-offs, and none is best for every business.',
    },
    {
      question: 'Should a backordered order ship partially or complete?',
      answer:
        'Follow the customer’s agreement and contract. The UCC default is a single delivery unless otherwise agreed, so record each customer’s partial-shipment preference and use it when allocating. Where partial shipments are allowed, ship what is available and track the rest.',
    },
    {
      question: 'Can an open purchase order be used to promise a delivery date?',
      answer:
        'Only if it meets your confirmation rules, for example a supplier acknowledgment with a ship date or a ship notice. A purchase order with no supplier confirmation is an internal estimate and should not support a customer promise.',
    },
    {
      question: 'Can AI allocate inventory to customer orders?',
      answer:
        'It should not. Allocation must follow an approved policy and give the same answer every time, so deterministic rules apply it. AI can summarize shortage causes, flag supplier lead-time changes, categorize customer messages and suggest options for a person to review.',
    },
    {
      question: 'When should a backorder be closed or canceled?',
      answer:
        'Close a backorder line when its open quantity is zero because the units shipped, the customer canceled them, an approved substitute shipped or the quantity was reduced under your policy. Lines over your age threshold should be escalated so someone offers options.',
    },
    {
      question: 'How do you track backorders?',
      answer:
        'Track each backorder line with its open quantity, age, linked supply, the date given to the customer and an owner. An open-backorder report by customer, item and supplier, plus a list of lines with no supported date, covers most daily needs.',
    },
    {
      question: 'What KPIs measure backorder performance?',
      answer:
        'Common ones are backorder rate, backordered units share, average backorder age, fulfillment cycle time, cancellation rate, fill rate, on-time fulfillment, partial shipment rate, supplier reliability, estimated date accuracy, allocation exception rate and the share of backorders with an owner.',
    },
  ],
  related: [
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/services/ai-reporting-automation', label: 'AI reporting automation services' },
    { href: '/blog/ai-demand-forecasting', label: 'AI demand forecasting for inventory' },
    { href: '/blog/shipment-exception-management-automation', label: 'Shipment exception management automation' },
    { href: '/free-automation-audit', label: 'Free automation audit' },
  ],
  sources: [
    { label: 'Microsoft Dynamics 365 Supply Chain Management: Order promising (ATP and CTP)', url: D365_ATP, checked: '2026-12-23' },
    { label: 'Oracle Global Order Promising 12.1: Glossary (available to promise)', url: ORACLE_GOP_GLOSSARY, checked: '2026-12-23' },
    { label: 'Oracle Fusion Cloud SCM: Overview of Global Order Promising', url: ORACLE_GOP_OVERVIEW, checked: '2026-12-23' },
    { label: 'Microsoft Business Central: Calculate order promising dates', url: BC_PROMISING, checked: '2026-12-23' },
    { label: 'Microsoft Business Central: Reserve items (allocation policies)', url: BC_RESERVE, checked: '2026-12-23' },
    { label: 'Microsoft Business Central: Process partial shipments', url: BC_PARTIAL, checked: '2026-12-23' },
    { label: 'Oracle NetSuite: Setting inventory allocation preferences', url: NS_PREFS, checked: '2026-12-23' },
    { label: 'Oracle NetSuite: Committing orders', url: NS_COMMIT, checked: '2026-12-23' },
    { label: 'Oracle NetSuite: Reallocating items', url: NS_REALLOCATE, checked: '2026-12-23' },
    { label: 'Oracle NetSuite: Handling backorders', url: NS_BACKORDERS, checked: '2026-12-23' },
    { label: 'Oracle NetSuite: Creating allocation strategies', url: NS_ALLOCATION, checked: '2026-12-23' },
    { label: 'Uniform Commercial Code § 2-307: Delivery in single lot or several lots (Cornell LII)', url: UCC_2307, checked: '2026-12-23' },
    { label: '16 CFR 435.2: Mail, Internet, or telephone order sales (Cornell LII)', url: CFR_435_2, checked: '2026-12-23' },
    { label: 'FTC Business Alert: Selling on the Internet, prompt delivery rules (2001)', url: FTC_ALERT, checked: '2026-12-23' },
  ],
};
