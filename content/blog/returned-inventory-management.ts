// content/blog/returned-inventory-management.ts
// Research, keyword ownership and sources: content/seo-content/blog-returned-inventory-management-seo/
// (README report and score, 02 competitors and SERP, 03 keywords, 06 evidence, 10 images).
// Uniqueness gate (21 Dec 2026): the brief asked for "ecommerce returns automation" at /blog/ecommerce-returns-automation.
// That exact URL is live (16 Dec 2026) and covers the customer-facing return: intake, eligibility rules, RMA, labels,
// inspection and disposition at a high level, refund/exchange/store credit, fraud approval matrix, webhook and refund
// idempotency, metrics and phases. A second post would cannibalize it. The open gap is what happens after the parcel
// arrives: inventory states, inspection-to-sellable release, restock location, storefront/WMS/3PL/ERP sync, the ERP and
// accounting records a return creates, and matching refunds to returned stock. Primary "returned inventory management"
// (US SERP: vendor and ERP pages only, no neutral guide). "Ecommerce returns automation", RMA and return eligibility stay
// out of the title, H1, H2s and keywords; the earlier stages are linked, not repeated.
// Supports /services/business-process-automation, /services/ai-workflow-automation, /services/data-and-integration.
// Search volume and difficulty: unavailable (no keyword tool in session); nothing estimated.
// Facts only from primary pages read 21 Dec 2026 (see 06-evidence.md). Accounting is described as the records each system
// creates, not as advice on how to book them. The worked example is fictional and labeled. No links in FAQ answers.
import type { BlogArticle } from './types';

const SHOP_STATES = 'https://shopify.dev/docs/apps/build/orders-fulfillment/inventory-management-apps/manage-quantities-states';
const SHOP_BINS = 'https://shopify.dev/docs/apps/build/inventory-management-apps/migrate-from-inventory-levels-and-states-to-bins';
const SHOP_REFUNDING = 'https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders';
const SHOP_PROCESSING = 'https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/processing-returns';
const SHOP_DISPOSITION = 'https://shopify.dev/docs/api/admin-graphql/latest/enums/ReverseFulfillmentOrderDispositionType';
const SHOP_WEBHOOKS = 'https://shopify.dev/docs/apps/build/webhooks';
const WOO_REFUNDS = 'https://woocommerce.com/document/woocommerce-refunds/';
const STRIPE_REFUNDS = 'https://docs.stripe.com/refunds';
const BC_RETURNS = 'https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-process-sales-returns-orders';
const FASB_606 = 'https://storage.fasb.org/ASU%202014-09_Section%20A.pdf';
const ECFR_211_204 = 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-C/part-211/subpart-K/section-211.204';

const IMG = '/images/blog/returned-inventory-management';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const returnedInventoryManagement: BlogArticle = {
  slug: 'returned-inventory-management',
  title: 'Returned Inventory Management: A Guide | Clickmasters',
  metaDescription:
    'Returned inventory management for online stores: stock states, inspection before restocking, the right location, ERP credit memos and matching refunds.',
  keywords:
    'returned inventory management, returns inventory management, restocking returned items, Shopify returns inventory sync, returns ERP integration, returns inventory reconciliation, refund reconciliation',
  h1: 'Returned Inventory Management: From the Dock to Stock and Books',
  excerpt:
    'What should happen to a returned item after it reaches your warehouse: the stock states it moves through, when it can be sold again, which location gets it, the ERP and accounting records it creates, and how to match each refund to the goods that came back.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Process Automation',
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
  readMinutes: 14,
  intro: [
    'A customer returns a jacket. The carrier marks the parcel delivered on Monday, the storefront shows the jacket back in stock on Monday afternoon, and someone buys it on Tuesday. On Wednesday the warehouse opens the parcel and finds a torn lining. Now there is an order for a jacket nobody can ship, a refund that has already gone out, and a stock count that is wrong in three systems.',
    'Returned inventory management is the part of the returns process that decides what happens to the goods once they are back: whether each unit is sellable, which location holds it, what the ERP and accounting records say, and whether the refund matches what actually arrived. Most returns guides stop at the refund. This one starts at the dock.',
    'It is written for online retailers that sell through Shopify or a similar platform and use a warehouse, a 3PL, an ERP or an accounting system alongside it. The customer-facing steps that come first, such as return requests, eligibility rules and labels, are covered in our guide to [ecommerce returns automation](/blog/ecommerce-returns-automation).',
  ],
  keyTakeaways: [
    'A delivered parcel is **not sellable stock**. Hold returned units as unavailable until a person records their condition.',
    'Give every returned unit **one disposition, once**: sellable, refurbish, quarantine, damaged, return to vendor or write off.',
    'Restock at **the location that physically received the item**, then transfer separately if needed.',
    'Decide **which system owns each fact**: the warehouse owns condition, the store owns availability, the ERP owns the books.',
    'Match every refund to a **received and inspected return line**, and check the gaps every day.',
    'Use AI to read notes and flag patterns. **Rules and people** move stock and money.',
  ],
  sections: [
    {
      heading: 'Why returned stock goes wrong as a store grows',
      blocks: [
        {
          type: 'p',
          text: 'At low volume, one person opens each parcel, decides what to do and updates the store. As returns grow, the work spreads across support, the warehouse or 3PL, and finance, and the systems stop agreeing:',
        },
        {
          type: 'list',
          items: [
            '**Stock goes live too early.** A carrier “delivered” event or a received scan puts the item back on sale before anyone has looked at it.',
            '**The wrong location is restocked.** The item lands in one warehouse and the stock is added to another, so one location oversells and the other has a phantom unit.',
            '**Refunds and receipts drift apart.** Refunds go out for parcels that never arrived, and received parcels wait weeks for a refund.',
            '**Damaged units are sold again.** Nothing separates “received” from “sellable”, so a faulty item goes back on the shelf.',
            '**The ERP and the store disagree.** Stock is adjusted in the storefront but not in the ERP, or twice in one of them.',
            '**Nobody owns the quarantine shelf.** Items waiting for a decision pile up with no owner, no age and no value attached.',
          ],
        },
        {
          type: 'p',
          text: 'Each problem looks small. Together they make stock counts unreliable, refunds hard to explain and month-end close slower than it should be.',
        },
      ],
    },
    {
      heading: 'What returned inventory management covers',
      blocks: [
        {
          type: 'p',
          text: 'Several related terms get mixed together. They describe different parts of the same journey:',
        },
        {
          type: 'table',
          caption: 'Where returned inventory management fits',
          head: ['Term', 'What it covers', 'Main question'],
          rows: [
            ['Returns workflow', 'Request, eligibility, approval, label, refund or exchange decision', 'Should we accept this return, and what does the customer get?'],
            ['Reverse logistics', 'Moving goods back from the customer through carriers, hubs and warehouses', 'How does the item physically get back, and where to?'],
            ['Returned inventory management', 'Receipt, inspection, stock states, disposition, location, system sync and records', 'What is this unit now, where is it, and do all records agree?'],
            ['Inventory management', 'Stock levels, reorder points and forecasting for all stock', 'How much should we hold and buy?'],
          ],
        },
        {
          type: 'p',
          text: 'Returned inventory management sits between the warehouse and the books. It depends on good returns data coming in, and it feeds the stock figures your [AI inventory management software](/products/ai-ecommerce-automation/ai-inventory-management-software) and buyers rely on. Our [ecommerce industry page](/industries/ai-automation-for-ecommerce) shows where returns sit among the other jobs in an online store.',
        },
      ],
    },
    {
      heading: 'How returned inventory management works, stage by stage',
      blocks: [
        {
          type: 'figure',
          src: `${IMG}/lifecycle-1920.webp`,
          srcSet: srcSet('lifecycle'),
          alt: 'Returned inventory management in eight stages: receive at the dock, match to the return, hold as uninspected, inspect each unit, set the disposition once, update stock at one location, post ERP records, and match the refund, with the end states a unit can reach and the records that must agree.',
          width: 1920,
          height: 2481,
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Receive** the parcel at one named location and scan it.',
            '**Match** it to the open return by order line, SKU and quantity. Anything that does not match goes to an exceptions queue.',
            '**Hold** the units as on hand but not available to sell.',
            '**Inspect** each unit: condition, missing parts, tags, serial number where you track one.',
            '**Set the disposition** for each unit, once, with a reason code.',
            '**Update stock** at the receiving location, in a single adjustment per unit.',
            '**Post the ERP and accounting records** the return creates, such as a return order, item receipt or credit memo.',
            '**Match the refund** to the return line in the store, the payment processor and the books.',
          ],
        },
        {
          type: 'p',
          text: 'Steps 1, 4 and 5 are physical and belong to the warehouse or 3PL. Steps 2, 3, 6 and 7 are data moves that a workflow can run reliably once the rules are written. Step 8 is a reconciliation that runs every day and sends gaps to finance. Running these hand-offs between teams as one process, with an owner for each step, is what our [business process automation services](/services/business-process-automation) set up.',
        },
      ],
    },
    {
      heading: 'The inventory states a returned unit moves through',
      blocks: [
        {
          type: 'p',
          text: 'Platforms count returned stock in different ways. Shopify, for example, tracks [incoming, on hand, available and committed quantities](' + SHOP_STATES + ') for each item at each location. For stock that cannot be sold, its developer documentation now says: “To take stock out of sale, such as damaged stock, move it to a bin that isn’t for sale.” Shopify has [deprecated adjusting](' + SHOP_BINS + ') the older “damaged” and “quality_control” quantities by name, and its own example describes “two not-for-sale bins for damaged stock, one at the returns desk and one in the stockroom.” Whatever your platform calls them, you need the same states in practice:',
        },
        {
          type: 'table',
          caption: 'Inventory states for returned units (names vary by system)',
          head: ['State', 'Counted on hand?', 'Can be sold?', 'Who moves it on'],
          rows: [
            ['In transit back', 'No', 'No', 'Carrier scan, then warehouse receipt'],
            ['Received, uninspected', 'Yes', 'No', 'Warehouse inspection'],
            ['Sellable', 'Yes', 'Yes', 'Released by the inspection result'],
            ['Refurbish or repair', 'Yes', 'No', 'Repair team, then re-inspection'],
            ['Quarantine', 'Yes', 'No', 'Named reviewer: quality, safety or fraud'],
            ['Damaged', 'Yes, until written off', 'No, or only as seconds', 'Finance approves the write-off'],
            ['Return to vendor', 'Yes, until shipped', 'No', 'Buyer or purchasing, against a vendor credit'],
            ['Written off or disposed', 'No', 'No', 'Finance, with a reason and value'],
          ],
        },
      ],
      subsections: [
        {
          heading: 'Why “delivered” must not mean “available”',
          blocks: [
            {
              type: 'p',
              text: 'A carrier event says a parcel reached your address. It says nothing about what is inside, and a parcel can sit unopened at the dock for days. Even a warehouse receipt only proves the box arrived. Release units to available stock only when the inspection result says they are sellable, and make that release a separate, logged event. Check your platform’s defaults too. On Shopify’s [refund screen](' + SHOP_REFUNDING + '), the option to restock items “is selected by default” when you track inventory, so refunding before inspection can put the item back on sale anyway. WooCommerce has a similar [“Restock refunded items”](' + WOO_REFUNDS + ') box. Decide which step restocks, and switch the other off.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Inspection and disposition: deciding what each unit becomes',
      blocks: [
        {
          type: 'p',
          text: 'Inspection turns a parcel into data. Record the result per unit, not per parcel, because one return can contain a sellable item and a damaged one. Use a short, fixed list of condition codes so that reports mean something:',
        },
        {
          type: 'table',
          caption: 'Example condition codes and what they trigger (each store sets its own)',
          head: ['Condition found', 'Disposition', 'Stock effect', 'Approval'],
          rows: [
            ['Unused, tags and packaging intact', 'Sellable', 'Back to available at this location', 'Warehouse, by rule'],
            ['Opened, complete, resellable as new by your policy', 'Sellable or open box', 'Available, possibly as a separate SKU', 'Warehouse lead'],
            ['Minor fault, worth repairing', 'Refurbish', 'Held until repaired and re-inspected', 'Warehouse lead'],
            ['Safety, hygiene or recall concern', 'Quarantine', 'Held, not sellable', 'Named reviewer'],
            ['Damaged beyond repair', 'Damaged', 'Held for write-off', 'Finance above a set value'],
            ['Faulty, covered by the supplier', 'Return to vendor', 'Held until shipped to the supplier', 'Buyer'],
            ['Wrong item or empty box', 'Exception', 'No stock change', 'Returns or risk reviewer'],
          ],
        },
        {
          type: 'p',
          text: 'Record each disposition once, with who made it and why. Shopify’s returns API, for instance, records outcomes such as restocked, not restocked and processing required, the last meaning [“an item that requires further processing before being restocked or discarded.”](' + SHOP_DISPOSITION + ') If a decision changes later, record a new, logged decision rather than editing the old one, so the stock history still adds up.',
        },
        {
          type: 'p',
          text: 'Some products need stricter holds by law. For finished drugs, for example, the FDA’s manufacturing rule [21 CFR 211.204](' + ECFR_211_204 + ') states: “Returned drug products shall be identified as such and held.” If you sell regulated or recalled products, check the rules that apply to them before setting their default disposition, and make quarantine the default rather than the exception.',
        },
        {
          type: 'p',
          text: 'Supplier-covered faults often become warranty or vendor claims; our guide to [warranty claim automation](/blog/warranty-claim-automation) covers that path. Vendor credits for returned goods then show up on supplier statements, which is where [supplier statement reconciliation](/blog/supplier-statement-reconciliation-automation) catches the ones that never arrived.',
        },
      ],
    },
    {
      heading: 'Restocking returned items at the right location',
      blocks: [
        {
          type: 'p',
          text: 'Stores with one warehouse can skip this section. Once you have two locations, a 3PL, or retail stores that accept online returns, every restock needs a location, and it must be the one where the item physically is.',
        },
        {
          type: 'list',
          items: [
            '**Restock where it was received.** If a customer drops an online order at a retail store, the unit is in that store, not the warehouse that shipped it.',
            '**Move stock with transfers, not edits.** If the item should go back to the main warehouse, record a transfer, so both locations stay correct while it travels.',
            '**Keep 3PL receipts as the record.** When a 3PL receives returns, its receipt and condition report should drive your stock update, not your own guess about what was in the box.',
            '**Use one location code everywhere.** The same warehouse must have the same identifier in the store, the 3PL portal and the ERP, or updates will land in the wrong place.',
          ],
        },
        {
          type: 'p',
          text: 'Platforms usually ask for the location explicitly. When processing a return in Shopify, you [select “Restock at” and choose a location](' + SHOP_PROCESSING + '). Integration code that restocks returns should always pass the location it received, never fall back to a default.',
        },
      ],
    },
    {
      heading: 'Keeping the storefront, warehouse and ERP in step',
      blocks: [
        {
          type: 'p',
          text: 'Most stock errors after a return are not wrong decisions; they are two systems disagreeing about the same unit. Start by deciding which system owns each fact. Everything else reads from that owner.',
        },
        {
          type: 'table',
          caption: 'Example source-of-truth map for returned stock',
          head: ['Fact', 'System that owns it', 'Systems that read it'],
          rows: [
            ['What the customer ordered and paid', 'Ecommerce platform or order management system', 'Returns app, ERP, help desk'],
            ['What came back, and its condition', 'Warehouse system or 3PL', 'Ecommerce platform, ERP'],
            ['Available to sell, per location', 'Ecommerce platform or inventory system (choose one)', 'Marketplaces, storefronts'],
            ['Refund issued and settled', 'Payment processor', 'Ecommerce platform, accounting'],
            ['Credit memo, inventory value, write-offs', 'ERP or accounting system', 'Reporting'],
          ],
        },
        {
          type: 'p',
          text: 'Connecting these systems is integration work: APIs where the systems offer them, event notifications, scheduled syncs, and sometimes files from a 3PL that has no API. Not every platform has a ready-made connector for every other, so what is possible depends on the systems and their APIs. Our [data and integration](/services/data-and-integration) service maps the owners, builds the connections and adds the checks. A few rules matter more than the tools:',
        },
        {
          type: 'list',
          items: [
            '**One adjustment per unit.** Key every stock update to the return line and unit, so a retried message cannot restock the same item twice. Duplicate-event handling on the customer side is covered in our [ecommerce returns automation](/blog/ecommerce-returns-automation) guide.',
            '**Stable identifiers.** Link records by order, line and SKU IDs, never by product names.',
            '**Failures are visible.** A sync that fails is retried safely, logged, and raised to a person after a set number of attempts. Our guide to [AI automation monitoring](/blog/ai-automation-monitoring) covers alerts.',
            '**Daily comparison.** Compare returned units by state across the store, warehouse and ERP every day. Differences go to a named owner, as described in [data reconciliation between systems](/blog/data-reconciliation-between-systems).',
          ],
        },
        {
          type: 'p',
          text: 'If your CRM also holds order and customer history, the same ownership rules apply; our [CRM and ERP integration](/blog/crm-erp-integration) guide covers that side.',
        },
      ],
    },
    {
      heading: 'What a return creates in your ERP and accounting system',
      blocks: [
        {
          type: 'p',
          text: 'A return is also a financial event. The exact records depend on your system, but most follow the same pattern: an authorization, a receipt of goods, and a credit to the customer.',
        },
        {
          type: 'table',
          caption: 'Typical return records by system type (check your own system’s documentation)',
          head: ['Event', 'Typical record', 'What it changes'],
          rows: [
            ['Return approved', 'Return authorization or sales return order', 'Nothing in stock or the books yet'],
            ['Goods received', 'Item receipt or return receipt', 'Stock on hand at a location'],
            ['Customer credited', 'Credit memo, refund receipt or refund', 'Revenue, the customer balance and cash'],
            ['Unit not resellable', 'Inventory adjustment or write-off', 'Stock quantity and inventory value'],
            ['Sent back to supplier', 'Vendor return and vendor credit', 'Stock, and what you owe the supplier'],
          ],
        },
        {
          type: 'p',
          text: 'In Microsoft Dynamics 365 Business Central, for example, a [sales return order](' + BC_RETURNS + ') “automatically issues the related sales credit memo and other return-related documents, such as a replacement sales order, if needed.” Its tool for copying the original sale into the return reverses the posted costs, and the documentation adds: “In this way, you can maintain accurate inventory valuation.” Other ERPs use different names for the same steps, so map your own documents before you automate them.',
        },
        {
          type: 'p',
          text: 'Behind these records sits accounting guidance. Under US GAAP, the revenue standard ([ASC 606, as issued in ASU 2014-09](' + FASB_606 + ')) treats a sale with a right of return as revenue for the goods expected to be kept, with “a refund liability” and an asset for the “right to recover products from customers on settling the refund liability.” How that applies to your store is a question for your accountant. The automation’s job is to make the return data behind those figures complete, consistent and on time.',
        },
        {
          type: 'p',
          text: 'Returns that are still open at the end of the month are one of the reasons close takes time; our guide to [month-end close process automation](/blog/month-end-close-process-automation) shows where they fit in the close checklist.',
        },
      ],
    },
    {
      heading: 'Matching refunds to returned stock',
      blocks: [
        {
          type: 'p',
          text: 'The refund and the returned goods travel through different systems, so they need to be matched. Each day, compare four records for every return line: the received and inspected unit, the refund in the store, the refund at the payment processor, and the credit in the books.',
        },
        {
          type: 'table',
          caption: 'Common mismatches and who resolves them',
          head: ['Mismatch', 'Likely cause', 'Owner'],
          rows: [
            ['Refund issued, nothing received', 'Instant refund by policy, or a lost parcel', 'Returns team, then finance after a set number of days'],
            ['Received and inspected, no refund', 'Workflow stopped, or awaiting approval', 'Returns team'],
            ['Store refund, no processor refund', 'Manual refund recorded without a payment, or a failed refund', 'Finance'],
            ['Refund amount differs from the credit memo', 'Fees, discounts or partial refunds calculated in two places', 'Finance'],
            ['Unit restocked twice', 'Retried update without a key', 'Integration owner'],
            ['Refund on a line with an open chargeback', 'Customer disputed and returned', 'Finance'],
          ],
        },
        {
          type: 'p',
          text: 'A refund recorded in the store is not always money that moved. Stripe notes that [“a closed bank account or a problem with the card can cause a refund to fail.”](' + STRIPE_REFUNDS + ') Events can also go missing: Shopify’s [webhook documentation](' + SHOP_WEBHOOKS + ') says delivery is not always guaranteed and advises: “For redundancy, use reconciliation jobs to periodically fetch data from Shopify.” The daily match does exactly that. It reads the current state from each system instead of trusting that every event arrived.',
        },
        {
          type: 'p',
          text: 'Refunds made while a card dispute is open can mean paying twice; our guide to [chargeback dispute automation](/blog/chargeback-dispute-automation) covers how to check for that before a refund goes out.',
        },
      ],
    },
    {
      heading: 'Where AI helps with returned stock, and where it should not decide',
      blocks: [
        {
          type: 'p',
          text: 'Most of this process is rules and records, which is where fixed logic is more reliable than a model. AI earns its place in the messy inputs around it:',
        },
        {
          type: 'list',
          items: [
            '**Reading inspection notes.** Turning a warehouse worker’s free-text note, such as “zip broken, otherwise fine”, into a suggested condition code that the worker confirms.',
            '**Matching unlabeled parcels.** Suggesting which open return a parcel without an RMA belongs to, from the name, address and items, for a person to confirm.',
            '**Reading 3PL reports.** Extracting returned SKUs, quantities and conditions from emailed reports or PDFs when the 3PL has no API.',
            '**Spotting patterns.** Flagging SKUs with an unusual share of damaged or wrong-item returns, so the product or supplier problem gets looked at.',
            '**Summarizing exceptions.** Writing a short case summary for the person who has to decide.',
          ],
        },
        {
          type: 'p',
          text: 'What AI should not do on its own: decide a unit’s physical condition from a description, release stock to sale, post accounting entries or approve refunds. Photos can help a reviewer, but a camera and a model do not replace a trained person handling the item. Our [AI workflow automation](/services/ai-workflow-automation) service builds this split: AI steps that suggest, and rule-based steps, with approval points, that act.',
        },
      ],
    },
    {
      heading: 'Illustrative example: a US apparel store with a 3PL',
      blocks: [
        {
          type: 'p',
          text: 'This is a hypothetical example, not a Clickmasters client or a measured result. A US apparel brand sells on Shopify, ships from one 3PL warehouse and a retail store in Austin, and keeps its books in QuickBooks Online. A customer returns two items from one order: a $90 jacket and a $40 shirt.',
        },
        {
          type: 'table',
          caption: 'Hypothetical walk-through: one return, two outcomes',
          head: ['Step', 'What happens', 'Done by'],
          rows: [
            ['1. Receipt', 'The 3PL scans the parcel and reports two units received against the return', '3PL, sent by API'],
            ['2. Match', 'Units matched to the order lines; quantities agree', 'Workflow rules'],
            ['3. Hold', 'Both units recorded as on hand, not available', 'Workflow rules'],
            ['4. Inspect', 'Shirt: unused, tags on. Jacket: torn lining. Notes typed by the 3PL worker', '3PL staff'],
            ['5. Suggest codes', 'Notes read and condition codes suggested: “unused” and “damaged, repairable”', 'AI suggestion, confirmed by the 3PL'],
            ['6. Shirt', 'Disposition “sellable”; one unit added to available at the 3PL location', 'Workflow rules'],
            ['7. Jacket', 'Disposition “refurbish”; held, and a repair task created with a 10-day limit', 'Warehouse lead'],
            ['8. Refund', 'Shirt refunded in full; jacket refunded in full because the damage was not the customer’s, approved by the returns lead', 'Workflow, then a person'],
            ['9. Books', 'Refund recorded against the original sale; stock value updated for the shirt; jacket held at cost', 'Sync to QuickBooks'],
            ['10. Daily check', 'Two units received, two dispositions, two refunds at Shopify and the processor, one credit in the books: no gaps', 'Reconciliation job'],
          ],
        },
        {
          type: 'p',
          text: 'The shirt was back on sale the day it was inspected, not the day the parcel was delivered. The jacket never reached the storefront. Finance saw both refunds tied to the units that came back, and the only judgment calls, the jacket’s condition and its refund, were made by people.',
        },
      ],
    },
    {
      heading: 'Metrics for returned inventory management',
      blocks: [
        {
          type: 'p',
          text: 'Measure speed and accuracy together. A fast restock that puts damaged goods on sale is worse than a slow one.',
        },
        {
          type: 'table',
          caption: 'Returned inventory metrics and how to calculate them',
          head: ['Metric', 'How to calculate it', 'What it tells you'],
          rows: [
            ['Receipt to inspection time', 'Inspection time minus receipt time, per unit', 'Whether returns sit unopened'],
            ['Inspection to sellable time', 'Release to available minus inspection, for sellable units', 'How quickly good stock earns again'],
            ['Quarantine and refurbish age', 'Days since receipt for units in those states', 'Whether held stock has an owner'],
            ['Resellable share', 'Units disposed as sellable ÷ units received', 'Product and packaging quality; varies by category'],
            ['Write-off value by reason', 'Cost of written-off units, grouped by reason code', 'Where returns cost money'],
            ['Unmatched refunds', 'Refunded lines without a received unit after N days ÷ refunded lines', 'Refund and receipt drift'],
            ['Stock sync differences', 'Units whose state differs between systems, per day', 'Integration health'],
            ['Duplicate stock adjustments', 'Units restocked more than once', 'Whether keys work; should be zero'],
          ],
        },
        {
          type: 'p',
          text: 'Start from your own baseline and watch trends; return rates and resellable shares differ widely by product, so other stores’ figures tell you little. Recurring reports can be produced from these figures automatically, and failed syncs need live alerts rather than a monthly report.',
        },
      ],
    },
    {
      heading: 'Common mistakes with returned stock',
      blocks: [
        {
          type: 'list',
          items: [
            '**Restocking on delivery or receipt** instead of after inspection.',
            '**Turning on automatic restock at refund time** and also restocking from the warehouse, so units are counted twice.',
            '**Recording condition per parcel**, not per unit.',
            '**Restocking the default location** instead of the one that received the item.',
            '**Different SKUs or location codes** in the store, 3PL and ERP.',
            '**No owner for quarantine**, so held stock ages without a decision.',
            '**Refunds with no link to the return line**, so finance cannot explain them.',
            '**Letting a model set conditions or post entries** without a person confirming.',
            '**Silent sync failures** that only appear at the next stock count.',
          ],
        },
      ],
    },
    {
      heading: 'How to implement returned inventory management in phases',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Map what happens today from dock to books, including the spreadsheets and workarounds.',
            'Agree the inventory states and condition codes, and who can move units between them.',
            'Decide the source of truth for each fact, and align SKUs and location codes across systems.',
            'Check what each system’s API or export allows, before designing anything.',
            'Automate the hold: received units become on hand but unavailable.',
            'Add inspection capture and the rules that release sellable stock.',
            'Connect the ERP and accounting records, then the daily refund match.',
            'Pilot with one location or one product category, and compare against a manual count.',
            'Add AI steps for notes, reports and patterns once the rules are stable.',
            'Expand to other locations and review the exceptions queue weekly.',
          ],
        },
        {
          type: 'p',
          text: 'Order data is usually the first dependency; if orders themselves arrive with errors, fix that first, as covered on our [AI order processing automation](/products/ai-ecommerce-automation/ai-order-processing-automation) page. Lost or delayed return parcels follow the same exception logic as outbound ones, described in [shipment exception management automation](/blog/shipment-exception-management-automation).',
        },
        {
          type: 'callout',
          title: 'Where Clickmasters fits',
          text: 'We do not sell a returns app, warehouse system or ERP. We connect the ones you have: [business process automation](/services/business-process-automation) for the hand-offs and approvals between support, warehouse and finance, [AI workflow automation](/services/ai-workflow-automation) for the triggers, rules and AI steps, and [data and integration](/services/data-and-integration) for the connections and daily checks between your store, 3PL and accounting system.',
        },
      ],
    },
    {
      heading: 'Getting started',
      blocks: [
        {
          type: 'p',
          text: 'Pick ten recent returns and trace each one: when it was received, when it was inspected, when it went back on sale, which location got it, and whether the refund and the books agree. The gaps you find are your first rules. If you want a second pair of eyes, book a [free automation audit](/free-automation-audit). It is a 30-minute call where we map one process with you, such as returned stock from the dock to the books, and tell you honestly whether automation is worth it.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is returned inventory management?',
      answer:
        'It is the process of receiving returned goods, inspecting each unit, deciding what it becomes, updating stock at the right location, and keeping the store, warehouse, ERP and refund records in agreement.',
    },
    {
      question: 'When should a returned item go back into available stock?',
      answer:
        'After a person has inspected it and recorded it as sellable. A carrier delivery event or a dock scan only proves that a parcel arrived, not that the item can be sold again.',
    },
    {
      question: 'What is the difference between returns management and reverse logistics?',
      answer:
        'Returns management covers the customer-facing decisions: whether a return is accepted and what the customer receives. Reverse logistics covers moving the goods back through carriers and warehouses. Returned inventory management covers what the goods become once they arrive.',
    },
    {
      question: 'Can Shopify restock returned items automatically?',
      answer:
        'Shopify can restock items as part of processing a return or refund, at a location you choose. Whether that should happen automatically depends on whether the item has been inspected first; many stores restock only after inspection.',
    },
    {
      question: 'How do returns affect accounting?',
      answer:
        'A return usually creates a credit to the customer, a change in stock on hand and, for unsellable items, a write-off or adjustment. How to record them depends on your accounting system and policies, so confirm the treatment with your accountant.',
    },
    {
      question: 'How do you stop a returned item being restocked twice?',
      answer:
        'Make one system responsible for restocking, give each stock update a unique key based on the return line and unit, and check returned units by state across systems every day.',
    },
    {
      question: 'Do I need a new system to manage returned inventory?',
      answer:
        'Usually not. Most stores can connect their existing ecommerce platform, returns app, warehouse or 3PL, and accounting system, provided those systems offer APIs or exports for the data involved.',
    },
  ],
  related: [
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation' },
    { href: '/services/data-and-integration', label: 'Data and integration' },
    { href: '/blog/ecommerce-returns-automation', label: 'Ecommerce returns automation' },
    { href: '/blog/data-reconciliation-between-systems', label: 'Data reconciliation between systems' },
  ],
  sources: [
    { label: 'Shopify Dev: Manage inventory quantities and states', url: SHOP_STATES, checked: '2026-12-21' },
    { label: 'Shopify Dev: Migrate from inventory states to bins', url: SHOP_BINS, checked: '2026-12-21' },
    { label: 'Shopify Help: Refunding orders', url: SHOP_REFUNDING, checked: '2026-12-21' },
    { label: 'Shopify Help: Processing returns', url: SHOP_PROCESSING, checked: '2026-12-21' },
    { label: 'Shopify Dev: ReverseFulfillmentOrderDispositionType', url: SHOP_DISPOSITION, checked: '2026-12-21' },
    { label: 'Shopify Dev: Webhooks', url: SHOP_WEBHOOKS, checked: '2026-12-21' },
    { label: 'WooCommerce: Refunds', url: WOO_REFUNDS, checked: '2026-12-21' },
    { label: 'Stripe: Refunds', url: STRIPE_REFUNDS, checked: '2026-12-21' },
    { label: 'Microsoft Learn: Business Central sales returns', url: BC_RETURNS, checked: '2026-12-21' },
    { label: 'FASB ASU 2014-09 (ASC 606-10-55-22 to 55-29)', url: FASB_606, checked: '2026-12-21' },
    { label: 'eCFR: 21 CFR 211.204 Returned drug products', url: ECFR_211_204, checked: '2026-12-21' },
  ],
};
