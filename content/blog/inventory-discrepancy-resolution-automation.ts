// content/blog/inventory-discrepancy-resolution-automation.ts
// Research, keyword ownership and sources: content/seo-content/blog-inventory-discrepancy-resolution-automation-seo/
// (README report and score, 02 competitors and SERP, 03 keywords with autocomplete and Trends data, 06 evidence, 10 images).
// Primary keyword: "inventory discrepancy". The brief's candidate "inventory discrepancy management" has no Google suggestions
// and 0.0 on Google Trends (US, 5 years). Trends group 1: inventory adjustment 26.3, inventory accuracy 21.6, inventory
// reconciliation 10.8, inventory variance 9.2, inventory discrepancy 0.8; group 2: stock discrepancy 9.9, inventory
// discrepancy 2.6, inventory discrepancies 1.9, cycle count variance 0.0. "inventory adjustment" and "inventory variance" are
// mostly accounting/software intent (journal entry, formula, NetSuite); "inventory discrepancy" suggestions are process intent
// (investigation, resolution, how to resolve / investigate / handle, causes, report, rate, formula), and "inventory discrepancy
// resolution" exists as a suggestion. Secondary: inventory reconciliation (process), inventory adjustment approval workflow /
// process, cycle count variance (acceptable, report, formula), how to investigate stock variances, inventory record accuracy,
// discrepancy vs variance. No volume, KD or CPC available (none stated).
// Boundaries: /products/ai-ecommerce-automation/ai-inventory-management-software owns "cycle counting" (schedules, ABC
// frequency) and inventory accounting for ecommerce; link there, do not repeat. /blog/b2b-backorder-management-automation owns
// allocation when stock is short; /blog/returned-inventory-management owns restocking returns; /blog/ai-demand-forecasting owns
// replenishment. This post starts when a count does not match the record and ends with a verified, approved correction.
// System behavior cited only from vendor documentation read 28 Dec 2026 (Microsoft Learn Dynamics 365 SCM cycle counting and
// counting reason codes, SYSPRO 8 2024 cycle count help, Oracle Fusion cycle count approval tolerances, JD Edwards cycle count
// variances). These describe how those systems work; they are not Clickmasters integrations or partnerships.
// No statistics, benchmarks, accuracy targets, vendor results, Clickmasters clients or results. The Ridgeway Industrial
// Supply example (bins A-14-03 / A-14-04, 240 recorded, 228 counted) and every number in it are fictional and labeled.
// AI never adjusts balances or accuses anyone. No links in FAQ answers.
import type { BlogArticle } from './types';

const MS_CYCLE = 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/cycle-counting';
const MS_REASON = 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/reason-codes-for-counting-journals';
const SYSPRO_CC = 'https://help.syspro.com/syspro-8-2024/topics/cycle-count/cycle-counts-ovr.htm';
const SYSPRO_RC = 'https://help.syspro.com/syspro-8-2024/g_programs/inv/invpcd/invpcd.htm';
const ORACLE_TOL =
  'https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26c/famml/how-cycle-count-approval-tolerances-are-calculated.html';
const JDE_VAR = 'https://docs.oracle.com/en/applications/jd-edwards/supply-chain-manufacturing/9.2/eoaim/reviewing-cycle-count-variances.html';

const IMG = '/images/blog/inventory-discrepancy-resolution-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const inventoryDiscrepancyResolutionAutomation: BlogArticle = {
  slug: 'inventory-discrepancy-resolution-automation',
  title: 'Inventory Discrepancy Resolution Automation | Clickmasters',
  metaDescription:
    'Inventory discrepancy resolution, automated: check movement history, trigger blind recounts, classify root causes and post approved stock adjustments.',
  keywords:
    'inventory discrepancy, inventory discrepancy resolution, how to resolve inventory discrepancies, how to investigate inventory discrepancies, inventory discrepancy causes, inventory reconciliation process, inventory adjustment approval workflow, cycle count variance, acceptable cycle count variance, inventory variance investigation, inventory record accuracy, stock adjustment process, warehouse inventory accuracy',
  h1: 'Inventory Discrepancy Resolution: From Variance to Approved Adjustment',
  excerpt:
    'How to automate inventory discrepancy resolution: detect a count variance against a defined snapshot, check movements during the count, trigger blind recounts by tolerance, investigate transaction history, classify root causes, route stock adjustments for approval with segregation of duties, post them safely to the ERP or WMS and close the case only after the new balance is confirmed.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Process Automation',
  datePublished: '2026-12-28',
  dateModified: '2026-12-28',
  readMinutes: 25,
  intro: [
    'A cycle counter scans bin A-14-03 and enters 228. The warehouse management system says 240. What happens next decides whether your inventory record gets more accurate or less. In many warehouses the answer is a quick adjustment: someone with access changes the number to 228, picks a reason code from a drop-down, and moves on. The twelve units are written off, and nobody checks whether they were picked during the count, put away in the next bin, or never received in the first place.',
    'An **inventory discrepancy** is a difference between the quantity your system records and the quantity physically counted. Resolving it properly is not the same as tracking inventory or adjusting stock automatically. **Inventory discrepancy resolution is a controlled investigation and approval process that establishes why a variance exists and whether the inventory record should be changed at all.** Sometimes the record is wrong. Sometimes the count is wrong. Sometimes both are right and the difference is timing.',
    'This guide is for US inventory control managers, warehouse and distribution managers, manufacturing operations managers, and the finance and inventory accounting teams who sign off on adjustments. It walks through an eleven-stage inventory discrepancy workflow, from variance detection to recurring-cause analysis, and shows where rules, AI and people each belong.',
  ],
  keyTakeaways: [
    'Compare every count with a **defined inventory snapshot,** and check movements during the count before calling anything a discrepancy.',
    'Use **tolerance rules by quantity, percentage, value and direction** to decide between accepting a count, a blind recount and an investigation.',
    'Investigate **movement history** before adjusting: many variances are late, missing or misassigned transactions, not lost stock.',
    'Prepare adjustments with evidence, route them for approval, and **keep the counter from approving their own adjustment** where segregation of duties requires it.',
    'Close a case only after the **ERP or WMS confirms the new balance.** A variance does not by itself prove theft, fraud or a system error.',
  ],
  sections: [
    {
      heading: 'What is inventory discrepancy resolution automation?',
      blocks: [
        {
          type: 'p',
          text: '**Inventory discrepancy resolution automation** uses workflow software, system integrations and, in places, AI to run the administrative and investigative work that starts when a count does not match the record. It creates a case for each variance, gathers the evidence, decides whether a recount is needed, pulls the transaction history, suggests possible causes, prepares a proposed correction, routes it to the right approver, posts the approved change to the system of record and confirms the result.',
        },
        {
          type: 'p',
          text: 'What it does not do is decide on its own that stock is lost. The automation handles comparisons, routing, evidence gathering and system updates after authorization. People decide unexplained or disputed variances, material adjustments, write-offs and anything that suggests loss or misconduct.',
        },
        {
          type: 'p',
          text: 'It is also different from neighboring work. Replenishment decides when to buy more, covered in [AI demand forecasting](/blog/ai-demand-forecasting). Allocation decides which orders get scarce stock, covered in [B2B backorder management](/blog/b2b-backorder-management-automation), where an inventory discrepancy is one of the reasons stock the system promised cannot be shipped. Counting schedules and ABC frequency for online stores are covered on our [AI inventory management software](/products/ai-ecommerce-automation/ai-inventory-management-software) page. This guide starts after the count.',
        },
      ],
    },
    {
      heading: 'Why inventory discrepancies happen in warehouses',
      blocks: [
        {
          type: 'p',
          text: 'Most variances come from a transaction that did not match a physical movement: recorded late, recorded twice, recorded in the wrong place or not recorded at all. Theft and damage happen, but a variance on its own does not prove either.',
        },
        {
          type: 'table',
          caption: 'Table A: Common inventory discrepancies and what to check',
          head: ['Discrepancy', 'Possible cause', 'Evidence to check', 'Appropriate next action'],
          rows: [
            ['Bin holds fewer units than recorded', 'Pick confirmed from this bin but taken from another, or a pick during the count', 'Picks and moves for the bin since the snapshot; adjacent bins', 'Check timing, then recount before any adjustment'],
            ['Unexpected excess stock', 'Putaway to the wrong bin, unrecorded return, receipt over-delivered', 'Putaway records, return receipts, supplier delivery notes', 'Search for a matching shortage elsewhere before adjusting up'],
            ['Receipt posted late or wrong', 'Goods received by paperwork, not count; posting delayed', 'Receiving record, ASN, packing slip, receipt timestamp', 'Correct the receipt transaction, not the bin balance'],
            ['Transfer recorded at one site only', 'Shipment confirmed, receipt not yet posted at the destination', 'Transfer order status, shipment and receipt confirmations', 'Treat as in transit; chase the receipt'],
            ['Pick or putaway used the wrong bin', 'Scan skipped, look-alike SKUs, adjacent locations', 'Scan logs, user and device, neighboring bins', 'Move stock back by scanned transfer; flag the location pair'],
            ['Returns received but not restocked', 'Return accepted but not put away or graded', 'Return authorizations, returns bench, receipt records', 'Complete the return putaway; see returns process'],
            ['Damaged or quarantined stock counted as available', 'Status not updated; held stock stored in a pick bin', 'Quality hold records, inspection status, damage reports', 'Correct the stock status; do not adjust quantity'],
            ['Unit-of-measure mismatch', 'Cases counted as units or the reverse; wrong conversion', 'Item UOM setup, pack size on the label, receipt UOM', 'Fix the conversion or the count; recount if unclear'],
            ['Warehouses report conflicting quantities', 'Sync delay between systems; stock in transit', 'Interface logs, last sync time, open transfers', 'Reconcile the systems before counting again'],
            ['Same SKU or bin keeps showing variances', 'Process weakness: labeling, slotting, training, scanning', 'Case history for the SKU and location', 'Open a corrective-action task, not another adjustment'],
          ],
        },
        {
          type: 'p',
          text: 'Returns deserve special mention because the unit is often physically in the building while the record says it is gone; our guide to [returned inventory management](/blog/returned-inventory-management) covers how returns should flow back into stock. Quality-held stock is similar: if a hold from a [nonconformance](/blog/manufacturing-nonconformance-capa-automation) is not reflected in the stock status, a count can look right in quantity and still be wrong in availability.',
        },
      ],
    },
    {
      heading: 'Inventory reconciliation vs cycle counting vs stock adjustment',
      blocks: [
        {
          type: 'p',
          text: 'These terms get used interchangeably, but they are different steps in one chain:',
        },
        {
          type: 'table',
          caption: 'Related inventory control terms',
          head: ['Term', 'What it is', 'Where it sits'],
          rows: [
            ['Cycle counting', 'Counting a few locations or items at a time on a schedule or trigger', 'Produces a count'],
            ['Physical inventory', 'Counting everything at once, often at year end', 'Produces a count'],
            ['Inventory discrepancy (variance)', 'The difference between the counted and recorded quantity', 'What the count reveals'],
            ['Discrepancy resolution', 'Investigating why the variance exists and deciding what to change', 'Between the count and the adjustment'],
            ['Inventory reconciliation', 'Bringing records and physical stock into agreement and explaining the differences', 'The whole process, often period-based'],
            ['Stock adjustment', 'The transaction that changes the recorded quantity', 'The approved outcome, when one is needed'],
          ],
        },
        {
          type: 'p',
          text: 'A good inventory reconciliation process does not jump from count to adjustment. Some cases end with a corrected receipt, a completed transfer, a scanned move back to the right bin or a status change, with no quantity adjustment at all. Finance cares about the difference: quantity adjustments usually post to an inventory adjustment or shrinkage account, which is why [month-end close](/blog/month-end-close-process-automation) teams want each one supported.',
        },
      ],
    },
    {
      heading: 'The inventory discrepancy resolution workflow, step by step',
      blocks: [
        {
          type: 'p',
          text: 'The workflow below runs in eleven stages. Your ERP or WMS may already handle some of them; automation fills the gaps around it and keeps one case record from count to closure.',
        },
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: 'Inventory discrepancy workflow in eleven stages from detection to recurring-cause analysis. 1. Detect the variance by comparing the count with a defined inventory snapshot. 2. Create one discrepancy case with expected, counted and variance quantities and the evidence. 3. Validate: movements during the count, open receipts, picks, transfers and returns, units of measure and bin assignment. 4. Decide on a recount using tolerance rules; recounts are blind. 5. Investigate movement history. 6. Classify the root cause; AI may suggest, uncertain cases go to a person. 7. Prepare the adjustment with original and proposed balances. 8. Route for approval; the counter does not approve their own adjustment. 9. Post the approved change to the ERP or WMS with duplicate protection. 10. Verify the new balance before closing. 11. Analyze recurring variances and open corrective actions. The status ladder runs detected, validated, recounted, investigated, approved and verified.',
          width: 1920,
          height: 3345,
          caption: 'The inventory discrepancy workflow. Rules compare, route and post; AI suggests and summarizes; people decide.',
        },
      ],
      subsections: [
        {
          heading: 'Stage 1: Variance detection',
          blocks: [
            {
              type: 'p',
              text: 'Inputs arrive as cycle count results from scanners, physical count records, spot counts, and warehouse exception events such as a picker reporting an empty bin. For each one, the workflow identifies the **SKU, warehouse, location, bin,** and **lot or serial number** where the item is tracked that way.',
            },
            {
              type: 'p',
              text: 'The count is compared with a **clearly defined inventory snapshot:** the recorded quantity at a stated moment, in a stated stock status. Record the count timestamp and the status of the stock (available, reserved, on hold, damaged). Comparing a 10:15 count with a balance that already reflects a 10:40 pick creates a discrepancy that does not exist. The basic calculation is simple: variance = counted quantity − recorded quantity, and variance percentage = variance ÷ recorded quantity × 100. JD Edwards, for example, defines a variance as "the difference between the on-hand quantity and the counted quantity" and lets users filter variances by absolute value or percentage ([Oracle JD Edwards](' + JDE_VAR + ')).',
            },
          ],
        },
        {
          heading: 'Stage 2: Discrepancy record creation',
          blocks: [
            {
              type: 'p',
              text: 'Each variance becomes a case with a **unique discrepancy ID,** the **expected quantity, counted quantity and variance** (in units and value), the **counter,** the **location and item,** and any **supporting evidence** such as photos, scanner logs or the count sheet. If counts arrive on paper or as photos, document extraction can read them; [document extraction accuracy](/blog/document-extraction-accuracy) explains how to check that reading before trusting it.',
            },
            {
              type: 'p',
              text: '**Prevent duplicate investigations.** If a case is already open for the same item, location and lot, a new count attaches to it rather than opening a second case. Some systems enforce this at the count level: in Dynamics 365 Supply Chain Management, there can\'t be two open, in-process or pending-review cycle counting work records for the same location ([Microsoft Learn](' + MS_CYCLE + ')).',
            },
          ],
        },
        {
          heading: 'Stage 3: Initial validation',
          blocks: [
            {
              type: 'p',
              text: 'Before anyone recounts, the workflow checks the cheap explanations:',
            },
            {
              type: 'list',
              items: [
                '**Movements during the count:** picks, putaways, moves or replenishments posted for the bin between the snapshot and the count.',
                '**Open transactions:** receipts not yet put away, picks allocated but not confirmed, transfers shipped but not received, returns accepted but not restocked, adjustments pending approval.',
                '**Item identity:** the scanned item matches the item recorded, not a look-alike or a superseded part number.',
                '**Units of measure:** the counter counted in the same unit the system stores, and the pack-size conversion is right.',
                '**Bin assignment:** the stock belongs in this location according to the system.',
                '**Timing and synchronization:** the last successful sync between the WMS, ERP and any channel or scanner system.',
              ],
            },
            {
              type: 'p',
              text: 'A variance explained here, for example six units picked after the snapshot, is recalculated rather than investigated. Timing issues caused by interfaces are flagged separately, because they point to an integration problem rather than a stock problem; [data reconciliation between systems](/blog/data-reconciliation-between-systems) covers that pattern.',
            },
          ],
        },
        {
          heading: 'Stage 4: Recount decision',
          blocks: [
            {
              type: 'p',
              text: 'Configurable tolerance rules decide what happens next. They consider **quantity, percentage, value, SKU sensitivity** and **recurrence:** whether this item or bin has had variances recently. Inside tolerance, the count may be accepted. Outside it, the workflow triggers a recount, and unresolved or high-impact variances go to an authorized reviewer.',
            },
            {
              type: 'p',
              text: 'Recounts should be **blind:** the second counter does not see the expected quantity or the first count. Dynamics 365 takes this approach for cycle counts: "The system never shows the expected quantity to count. This design prevents intentional miscounts" ([Microsoft Learn](' + MS_CYCLE + ')). Ideally the recount is done by a different person.',
            },
          ],
        },
        {
          heading: 'Stage 5: Movement-history investigation',
          blocks: [
            {
              type: 'p',
              text: 'If a confirmed variance survives the recount, the workflow retrieves the inventory transactions for the item and location over a defined lookback window: **receiving, putaway, picking, transfers, returns, production consumption** and earlier **adjustments.** It looks for transactions that are late, duplicated, missing or assigned to the wrong bin, lot or unit of measure, and checks neighboring bins and other locations holding the same item for an offsetting variance.',
            },
            {
              type: 'p',
              text: 'Every record that supports a conclusion is attached to the case: the putaway scan, the receipt, the pick confirmation, the user and device. Where receipts are in doubt, the same receiving data used for [three-way invoice matching](/blog/ai-three-way-invoice-matching) shows what was received against the purchase order.',
            },
          ],
        },
        {
          heading: 'Stage 6: Root-cause classification',
          blocks: [
            {
              type: 'p',
              text: 'Each case gets a reason from a configurable list. A typical starting set:',
            },
            {
              type: 'list',
              items: [
                'Receiving error',
                'Picking error',
                'Putaway or bin-location error',
                'Transfer mismatch',
                'Return-processing error',
                'Unit-of-measure conversion',
                'Damaged or quarantined stock',
                'Delayed system synchronization',
                'Unexplained variance',
                'Other / requires investigation',
              ],
            },
            {
              type: 'p',
              text: 'AI may suggest a category based on the evidence, but **uncertain cases go to a person,** and "unexplained variance" is a legitimate answer. Forcing a reason onto every case makes the reason data useless. Most ERPs support reason codes directly: in Dynamics 365, a counting reason code policy can be optional or mandatory by warehouse or item, a mandatory policy stops a counting journal from being completed until a reason code is provided, and reason codes can drive the offset account an adjustment posts to ([Microsoft Learn](' + MS_REASON + ')).',
            },
          ],
        },
        {
          heading: 'Stage 7: Adjustment preparation',
          blocks: [
            {
              type: 'p',
              text: 'When the investigation shows the record is wrong, the workflow prepares a **proposed correction:** the quantity difference, the **original and proposed balances,** the value, the reason code, the evidence and the investigation notes. The **original count and inventory record are preserved;** the adjustment is a new transaction, not an overwrite.',
            },
            {
              type: 'p',
              text: 'The proposal is not always a quantity adjustment. If units were put away in the wrong bin, the right correction is a scanned move back. If a receipt was posted for the wrong quantity, correct the receipt so the purchase order and supplier invoice stay right. If stock is on hold, change the status.',
            },
          ],
        },
        {
          heading: 'Stage 8: Approval',
          blocks: [
            {
              type: 'p',
              text: 'Approval thresholds are configurable and route by **warehouse, item category, financial impact or role.** The workflow records the **approver, decision, timestamp and reason,** escalates overdue approvals, and **prevents the person who performed a count from approving their own adjustment** where segregation of duties requires it.',
            },
            {
              type: 'p',
              text: 'ERPs implement approval limits in different ways. Oracle Fusion uses separate **positive and negative quantity tolerance percentages** and separate **positive and negative adjustment value tolerances;** its example item, with a $10 standard cost and a negative quantity tolerance of 10%, exceeds its approval tolerance when a count of 88 is entered against 100 on hand (−12%), even though the $120 value stays inside its $250 negative value tolerance ([Oracle](' + ORACLE_TOL + ')). Dynamics 365 sets deviation limits per work user: with 50 on hand and a limit of 10, a count outside 40 to 60 goes to pending review, and "the counted value is rejected if you don\'t approve the difference" ([Microsoft Learn](' + MS_CYCLE + ')). SYSPRO prompts a recount when the discrepancy exceeds the bin\'s cycle count variance percentage, and can restrict cycle count confirmation with electronic signatures ([SYSPRO](' + SYSPRO_CC + ')).',
            },
          ],
        },
        {
          heading: 'Stage 9: Controlled system update',
          blocks: [
            {
              type: 'p',
              text: 'The approved change is submitted to the **authoritative ERP or WMS,** the one system whose balance counts. Three controls matter. **Idempotency:** each approved adjustment carries a unique key, so a retry after a timeout cannot post it twice. **Conflict handling:** if the bin balance changed between approval and posting, the update stops and the case returns for review instead of overwriting a newer movement. **Failure handling:** API errors and rejected updates go to an error queue with an owner.',
            },
            {
              type: 'p',
              text: '**Never report a successful adjustment until the system confirms it.** SYSPRO\'s cycle count confirmation, for instance, reports a status of successful or unsuccessful, and only enables confirmation once all lines have been accepted ([SYSPRO](' + SYSPRO_RC + ')). A workflow should read that result, not assume it.',
            },
          ],
        },
        {
          heading: 'Stage 10: Verification and closure',
          blocks: [
            {
              type: 'p',
              text: 'After posting, the workflow **retrieves the updated stock balance** and checks that the approved quantity was posted to the right item, location, lot and status. Only then does the case close, with the full investigation and approval history preserved. If the update failed, or the balance still does not match the approved figure, **the case reopens** and returns to the owner.',
            },
          ],
        },
        {
          heading: 'Stage 11: Recurring variance analysis',
          blocks: [
            {
              type: 'p',
              text: 'Closed cases are data. The workflow looks for **repeated SKU and bin discrepancies** and patterns by **warehouse, item category, shift and transaction type.** A cluster of putaway errors in two adjacent bins points to labeling or slotting; repeated unit-of-measure cases on one supplier point to its pack sizes. Each pattern becomes a **corrective-action task** with an owner and due date, and the summary goes to warehouse management. Without this stage, the same discrepancy is adjusted every month and nothing improves. [Automated data quality monitoring](/blog/automated-data-quality-monitoring) applies the same idea to system data.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How automation investigates inventory variances',
      blocks: [
        {
          type: 'p',
          text: 'Investigation is where automation saves the most time, because it is mostly retrieval and comparison. For a confirmed variance, the workflow can:',
        },
        {
          type: 'list',
          items: [
            '**Pull every transaction** for the item and bin in the lookback window, in time order, with user and device.',
            '**Rebuild the expected balance** from the last trusted count forward and show where the record and the movements diverge.',
            '**Check neighbors:** adjacent bins, other bins holding the same item, and look-alike SKUs, for an equal and opposite variance.',
            '**Check documents:** receipts against delivery notes and purchase orders, transfers against shipment and receipt confirmations, returns against authorizations.',
            '**Check status:** quality holds, damage reports and quarantine moves that should have changed availability.',
            '**Assemble the case file** so a reviewer sees the evidence on one screen rather than in five systems.',
          ],
        },
        {
          type: 'p',
          text: 'This is how to investigate inventory discrepancies at scale: the system does the searching, and a person reads a summary with links to the underlying records. It does not replace walking to the bin when the evidence is unclear.',
        },
      ],
    },
    {
      heading: 'When should a warehouse require a recount?',
      blocks: [
        {
          type: 'p',
          text: 'There is no universal acceptable cycle count variance. Set tolerances from your own items, values and history, and write them down. Rules commonly combine:',
        },
        {
          type: 'list',
          items: [
            '**Percentage:** the variance as a share of the recorded quantity. Small percentages on large quantities can still matter.',
            '**Absolute quantity:** for low-quantity bins, where one unit is a large percentage.',
            '**Value:** variance × unit cost, so a two-unit variance on an expensive part gets attention.',
            '**Direction:** shortages and overages can have different limits, as Oracle\'s positive and negative tolerances show.',
            '**Sensitivity:** serialized, controlled, high-theft or regulated items may require a recount for any variance.',
            '**Recurrence:** a bin with a recent variance gets a recount even when the new one is small.',
            '**Zero balances:** a bin the system says is empty but holds stock, or the reverse, usually warrants a recount.',
          ],
        },
        {
          type: 'p',
          text: 'A recount is not needed when validation has already explained the variance, for example a pick posted during the count. A recount is also not a vote: if two counts disagree, the workflow should escalate rather than average them.',
        },
      ],
    },
    {
      heading: 'Inventory adjustment approval rules and audit trails',
      blocks: [
        {
          type: 'p',
          text: 'The inventory adjustment approval workflow is where control lives. A rule table like the one below makes it explicit and testable. Roles and thresholds are examples to adapt, not recommendations.',
        },
        {
          type: 'table',
          caption: 'Table B: Investigation and approval rules (example configuration)',
          head: ['Trigger', 'Automated action', 'Responsible role', 'Approval or escalation requirement', 'Closure condition'],
          rows: [
            ['Variance within tolerance', 'Accept count; record variance', 'Inventory control', 'None, or periodic sampling', 'Count accepted in the system'],
            ['Variance explained by movement during count', 'Recalculate against corrected snapshot', 'Inventory control', 'None', 'Recalculated variance within tolerance'],
            ['Variance outside tolerance', 'Create blind recount task for a different counter', 'Warehouse supervisor', 'Escalate if not recounted within agreed time', 'Recount recorded'],
            ['Recount confirms variance', 'Pull movement history; build case file', 'Inventory control analyst', 'Review of evidence', 'Root cause recorded'],
            ['Counts disagree', 'Escalate; block adjustment', 'Inventory control manager', 'Manager decides next count or investigation', 'Agreed quantity established'],
            ['Adjustment below value threshold', 'Route proposed adjustment', 'Inventory control supervisor (not the counter)', 'One approval', 'Posted and verified'],
            ['Adjustment above value threshold or write-off', 'Route with evidence summary', 'Operations manager and finance', 'Two approvals; finance for write-offs', 'Posted, verified and reported'],
            ['Serialized, controlled or high-value item', 'Hold stock status; notify', 'Inventory control manager', 'Manager review before any change', 'Decision recorded and posted'],
            ['Suspected loss or misconduct', 'Restrict case visibility; notify', 'Designated manager or loss prevention', 'Handled outside the routine workflow', 'Per company policy'],
            ['Posting failed or balance mismatch', 'Reopen case; alert owner', 'Inventory control and IT', 'Escalate after agreed retries', 'Balance confirmed'],
          ],
        },
        {
          type: 'p',
          text: 'The audit trail should show, for every case: the original count and record, every recount, every transaction consulted, the reason code, each approval with who, when and why, the posted transaction ID and the verified balance. That record answers auditors, supports month-end, and protects the people who did the counting. Our [business process automation](/services/business-process-automation) work builds this kind of case flow, with approval rules and the audit trail in the process itself.',
        },
      ],
    },
    {
      heading: 'How AI helps identify possible causes of stock variances',
      blocks: [
        {
          type: 'p',
          text: 'AI is useful in this process, but only in specific places. The split below keeps it there.',
        },
        {
          type: 'table',
          caption: 'Rules, AI and human decisions in discrepancy resolution',
          head: ['Who or what', 'Handles', 'Never'],
          rows: [
            ['Rules and deterministic automation', 'Quantity comparisons, tolerance thresholds, duplicate detection on defined identifiers, approval routing, role and permission checks, status changes, system updates after authorization, escalation timers', 'Decides an unexplained variance'],
            ['AI-assisted tasks', 'Extracting data from count sheets and documents, summarizing transaction histories, suggesting possible root-cause categories, spotting recurring patterns for review, drafting investigation summaries', 'Changes a balance or accuses anyone'],
            ['People', 'Confirming unexplained or disputed variances, approving material adjustments, reviewing high-value or sensitive items, investigating suspected loss or misconduct, authorizing write-offs, resolving conflicting evidence', 'Approves their own count where segregation of duties applies'],
          ],
        },
        {
          type: 'p',
          text: 'A good AI summary reads like this: "Recount confirmed 228. A putaway of 6 units to A-14-03 was scanned on Tuesday; A-14-04 holds 6 units of the same item not on record. Suggested cause: putaway or bin-location error. Remaining 2 units unexplained." A reviewer can check each statement against the linked records. **AI never presents a variance as evidence of theft,** and it never posts an adjustment. Our [AI workflow automation](/services/ai-workflow-automation) work places AI steps like these inside a controlled workflow with human approval; [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) explains why.',
        },
      ],
    },
    {
      heading: 'ERP, WMS and inventory system integrations',
      blocks: [
        {
          type: 'p',
          text: 'A discrepancy workflow reads from and writes to the systems you already run: the ERP inventory ledger, the WMS, handheld scanner apps, receiving and quality systems, transfer and returns records, and finance. What can be automated depends on what each system exposes through APIs, file exports or its own workflow tools. Integration points to plan:',
        },
        {
          type: 'list',
          items: [
            '**One system of record** for balances, usually the WMS for bins and the ERP for financial quantities; know which wins when they differ.',
            '**Snapshot and timestamp access,** so counts compare with the right moment.',
            '**Transaction history queries** by item, location, lot and date range.',
            '**Adjustment posting** with reason codes, idempotency keys and confirmation read-back.',
            '**Least-privilege access:** the workflow can propose and post approved adjustments, not edit history.',
            '**Error queues and alerts** for failed syncs and rejected postings.',
            '**Multi-warehouse visibility,** including stock in transit between sites.',
          ],
        },
        {
          type: 'p',
          text: 'Our [data and integration](/services/data-and-integration) work connects these systems around your existing ERP and WMS; we do not replace them. Where the ERP already has cycle count approval and tolerance features, the workflow should use them rather than duplicate them.',
        },
      ],
    },
    {
      heading: 'Common exceptions and how to handle them',
      blocks: [
        {
          type: 'table',
          caption: 'Exceptions that need their own handling',
          head: ['Exception', 'How to handle it'],
          rows: [
            ['Count taken while stock was moving', 'Recalculate against movements after the snapshot; recount only if still outside tolerance'],
            ['Excess in one bin, shortage in the next', 'Treat as one case; correct by scanned move, not two adjustments'],
            ['Variance across warehouses', 'Check open transfers and sync status before counting either site again'],
            ['Lot or serial mismatch with correct total', 'Correct lot or serial assignment; traceability matters more than quantity'],
            ['Stock on hold counted as available', 'Change the status; leave the quantity alone'],
            ['Counter disputes the recount', 'Third count by a supervisor; manager decides'],
            ['Unexplained variance after investigation', 'Record as unexplained; adjust only with approval; watch for recurrence'],
            ['Adjustment rejected by the ERP', 'Reopen the case; fix the cause (period closed, item blocked, permissions); repost'],
            ['Suspected theft or misconduct', 'Move out of the routine workflow to the designated manager; restrict visibility'],
          ],
        },
      ],
    },
    {
      heading: 'Illustrative example: resolving a 240 vs 228 inventory discrepancy',
      blocks: [
        {
          type: 'p',
          text: 'This example is fictional. Ridgeway Industrial Supply is an invented distributor, and every figure is for illustration only, not a Clickmasters client result.',
        },
        {
          type: 'figure',
          src: `${IMG}/example-1920.webp`,
          srcSet: srcSet('example'),
          alt: 'Illustrative inventory discrepancy case for a fictional distributor. The warehouse system at Ridgeway Industrial Supply records 240 units of a hydraulic fitting in bin A-14-03; a cycle count finds 228, a variance of minus 12. Validation finds a pick of 4 units confirmed after the snapshot, so the expected quantity is 236 and the variance minus 8, outside tolerance. A blind recount by a second counter also finds 228. Movement history shows a putaway of 6 units scanned to A-14-03 that were placed in the adjacent bin A-14-04, where 6 unrecorded units are found. The units are moved back by scan, leaving a variance of minus 2 units, 77 dollars, recorded as unexplained. The inventory control supervisor, not the counter, approves a minus 2 adjustment. The WMS confirms a balance of 234, the case closes, and a corrective action is opened for the adjacent bin labels.',
          width: 1920,
          height: 2337,
          caption: 'Illustrative example. Investigation turned a 12-unit write-off into a 6-unit move, a 4-unit timing correction and a 2-unit approved adjustment.',
        },
        {
          type: 'table',
          caption: 'How the fictional Ridgeway case moves through the workflow',
          head: ['Step', 'What happens', 'Who acts'],
          rows: [
            ['1. Record the variance', 'Count at 07:10 finds 228 of a hydraulic fitting in A-14-03 against 240 in the 06:00 snapshot. Case created with counter, scan log and timestamps; no open case exists for this bin', 'Automation'],
            ['2. Check recent movements', 'A pick of 4 units from A-14-03 was confirmed at 06:20, after the snapshot. Expected quantity becomes 236; variance −8 units (3.4%), $308 at $38.50 a unit', 'Rules'],
            ['3. Trigger a recount', 'Variance exceeds the example tolerance (±2% or $150). A blind recount is assigned to a second counter, who also finds 228', 'Rules, second counter'],
            ['4. Establish the root cause', 'Movement history shows a putaway of 6 units scanned to A-14-03 on Tuesday. The adjacent bin A-14-04 holds 6 units of the same item not on record. AI suggests "putaway or bin-location error"; the analyst confirms. The 6 units are moved back by scan', 'AI suggests, analyst confirms'],
            ['5. Propose the adjustment', 'A-14-03 now holds 234 against 236 recorded. Remaining −2 units ($77) classified as unexplained. Proposal shows original balance 236, proposed 234, evidence and notes', 'Automation'],
            ['6. Approve', 'Unexplained variances need inventory control supervisor approval regardless of value. The counter cannot approve. The supervisor approves at 11:05 with a note', 'Inventory control supervisor'],
            ['7. Confirm in the WMS', 'The adjustment posts with an idempotency key and reason code. The workflow reads back a balance of 234 for A-14-03 and 0 unrecorded units in A-14-04', 'Automation'],
            ['8. Close the case', 'Case closed with full history. Because A-14-03 and A-14-04 had a similar putaway error two months earlier, a corrective action to relabel the bins goes to the warehouse manager', 'Automation, warehouse manager'],
          ],
        },
        {
          type: 'p',
          text: 'Without the investigation, all twelve units would have been written off, and the six in A-14-04 would have turned up later as an unexplained overage, followed by a second adjustment.',
        },
      ],
    },
    {
      heading: 'Inventory discrepancy automation metrics',
      blocks: [
        {
          type: 'p',
          text: 'Measure over a fixed period and break results down by warehouse, item category and cause. These are definitions, not targets; set targets from your own baseline.',
        },
        {
          type: 'table',
          caption: 'Table C: Inventory discrepancy metrics and how to calculate them',
          head: ['Metric', 'Calculation', 'What it tells you'],
          rows: [
            ['Inventory record accuracy', 'Locations (or SKU-locations) whose recorded quantity matches the count within tolerance ÷ locations counted × 100', 'How far the record can be trusted'],
            ['Variance rate', 'Counts with a variance outside tolerance ÷ total counts × 100', 'How often counts trigger work'],
            ['Repeat discrepancy rate', 'Cases on a SKU-location that had another case in the prior lookback period ÷ total cases × 100', 'Whether causes are being fixed'],
            ['Average investigation time', 'Average of (root cause recorded − case created)', 'Speed of investigation'],
            ['Average recount rate', 'Recounts performed ÷ counts performed × 100', 'Cost of tolerance settings'],
            ['Adjustment approval time', 'Average of (approval decision − proposal submitted)', 'Whether approvals are a bottleneck'],
            ['Unresolved discrepancy aging', 'Open cases grouped by days since creation (for example 0–2, 3–7, 8–30, 30+)', 'What is stuck and for how long'],
            ['Value of approved adjustments', 'Sum of approved adjustment values, shown separately for increases and decreases', 'Financial impact, without netting gains against losses'],
            ['Cases with documented root cause', 'Closed cases with a reason other than "requires investigation" ÷ closed cases × 100', 'Quality of the investigation data'],
          ],
        },
        {
          type: 'p',
          text: 'Report increases and decreases separately: netting a 100-unit overage against a 100-unit shortage shows zero and hides two errors. And keep "unexplained" visible; a falling share of unexplained cases is a better sign of progress than a falling adjustment total.',
        },
      ],
    },
    {
      heading: 'How to implement an inventory variance workflow',
      blocks: [
        {
          type: 'list',
          items: [
            '**Map the current process:** who counts, who adjusts, who approves, and which system holds the balance.',
            '**Collect a sample of past adjustments** with whatever reasons and evidence exist.',
            '**Define the snapshot rule** and how counts and movements are timestamped.',
            '**Write tolerance and recount rules** by quantity, percentage, value, direction and item sensitivity.',
            '**Agree the reason code list,** including "unexplained."',
            '**Set approval thresholds and segregation-of-duties rules,** with finance.',
            '**Connect the data sources** for counts, transactions, holds and transfers.',
            '**Build the posting step** with idempotency, conflict checks and read-back verification.',
            '**Pilot in one warehouse or zone,** running alongside the current process.',
            '**Compare outcomes** with what your team would have done manually.',
            '**Add recurring-variance reporting** and corrective-action tasks.',
            '**Expand** to more locations once the rules hold up.',
          ],
        },
        {
          type: 'p',
          text: 'Start with the rules, not the software. Most of the value comes from agreeing when to recount, who approves what and what counts as closed. The general method is in [how to automate a business process](/blog/how-to-automate-a-business-process).',
        },
      ],
    },
    {
      heading: 'How Clickmasters can help',
      blocks: [
        {
          type: 'p',
          text: 'Clickmasters builds automation around the inventory systems you already run. We are not an ERP or WMS vendor, and we do not decide stock adjustments for you. Founded in 2022, we have delivered more than 1,000 automation projects across many industries; that figure is not specific to inventory or warehouse work.',
        },
        {
          type: 'list',
          items: [
            '**[Business process automation](/services/business-process-automation):** the case flow itself: discrepancy records, recount tasks, investigation steps, approvals, escalations and closure, with an audit trail.',
            '**[Data and integration](/services/data-and-integration):** connections to your ERP, WMS, scanners, inventory ledger and warehouse records, including safe adjustment posting and balance verification.',
            '**[AI workflow automation](/services/ai-workflow-automation):** count sheet extraction, transaction history summaries and suggested cause categories, always reviewed by a person.',
          ],
        },
        {
          type: 'callout',
          title: 'Map one discrepancy workflow first',
          text: 'A [free automation audit](/free-automation-audit) is a 30-minute call about one process. We walk through how a count variance is handled today, who touches it, where it waits, and whether automation is worth it for your volume. There is no obligation.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is an inventory discrepancy?',
      answer:
        'An inventory discrepancy is a difference between the quantity your ERP or WMS records and the quantity physically counted for an item in a location. It can be a shortage or an overage. It shows that the record and the shelf disagree, not which one is wrong or why.',
    },
    {
      question: 'How do you resolve inventory discrepancies?',
      answer:
        'Compare the count with a defined snapshot, check movements during the count, recount blind if the variance is outside tolerance, investigate transaction history, classify the cause, then correct the record with an approved adjustment, a corrected transaction or a scanned move. Close the case only after the system confirms the new balance.',
    },
    {
      question: 'What causes inventory discrepancies in a warehouse?',
      answer:
        'Common causes are receiving errors, picks or putaways to the wrong bin, transfers recorded at one site only, returns not restocked, damaged or held stock counted as available, unit-of-measure mix-ups and sync delays between systems. Theft and damage also occur, but a variance alone does not prove either.',
    },
    {
      question: 'What is the difference between an inventory discrepancy and an inventory variance?',
      answer:
        'The terms overlap. Variance usually means the calculated difference between counted and recorded quantity, in units, value or percentage. Discrepancy is often used for the problem as a whole, including the investigation into why the variance exists and what should change.',
    },
    {
      question: 'How do you calculate an inventory discrepancy?',
      answer:
        'Variance equals counted quantity minus recorded quantity, and variance percentage equals that variance divided by the recorded quantity, times 100. Value equals the variance times unit cost. Compare against the recorded quantity at the same moment as the count, or timing will create false variances.',
    },
    {
      question: 'What is an acceptable cycle count variance?',
      answer:
        'There is no universal figure. Set tolerances by quantity, percentage, value and direction for your own items, with tighter limits for serialized, controlled or high-value stock. Base them on your history and write them down so recount and approval decisions are consistent.',
    },
    {
      question: 'When should a warehouse require a recount?',
      answer:
        'When a variance is outside tolerance and validation has not explained it, when the item is sensitive or high value, when the bin has had recent variances, or when the system and the count disagree about whether a bin is empty. Recounts should be blind and done by a different person.',
    },
    {
      question: 'Who should approve inventory adjustments?',
      answer:
        'An authorized person who did not perform the count, where segregation of duties requires it. Many companies route small adjustments to an inventory control supervisor and larger ones or write-offs to operations and finance, with thresholds set by value, item category and warehouse.',
    },
    {
      question: 'Can AI adjust inventory automatically?',
      answer:
        'It should not decide adjustments on its own. AI can read count sheets, summarize transaction histories and suggest likely causes. Rules can accept counts within approved tolerances. Material, unexplained or disputed adjustments should be approved by a person before they are posted.',
    },
    {
      question: 'Does an inventory discrepancy mean theft?',
      answer:
        'Not on its own. Most variances turn out to be transaction problems such as late receipts, wrong-bin putaways, unrestocked returns or unit-of-measure errors. Suspected loss or misconduct should be handled by a designated manager outside the routine workflow, based on evidence.',
    },
    {
      question: 'Can a discrepancy workflow integrate with an ERP or WMS?',
      answer:
        'Usually, yes. A workflow can read counts, balances and transaction history and post approved adjustments through APIs, file imports or the system\'s own workflow tools, depending on what your ERP or WMS supports. It should confirm each posting by reading the balance back.',
    },
  ],
  related: [
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/blog/b2b-backorder-management-automation', label: 'B2B backorder management automation' },
    { href: '/blog/returned-inventory-management', label: 'Returned inventory management' },
    { href: '/blog/data-reconciliation-between-systems', label: 'Data reconciliation between systems' },
  ],
  sources: [
    { label: 'Cycle counting overview: thresholds, blind counts, deviation limits and pending review (Microsoft Learn, Dynamics 365 Supply Chain Management)', url: MS_CYCLE, checked: '2026-12-28' },
    { label: 'Reason codes for inventory counting (Microsoft Learn, Dynamics 365 Supply Chain Management)', url: MS_REASON, checked: '2026-12-28' },
    { label: 'Cycle Count: variance percentage, recounts and confirmation (SYSPRO 8 2024 help)', url: SYSPRO_CC, checked: '2026-12-28' },
    { label: 'Cycle Count Review and Confirm (SYSPRO 8 2024 help)', url: SYSPRO_RC, checked: '2026-12-28' },
    { label: 'How cycle count approval tolerances are calculated (Oracle Fusion Cloud SCM)', url: ORACLE_TOL, checked: '2026-12-28' },
    { label: 'Reviewing cycle count variances (Oracle JD Edwards EnterpriseOne)', url: JDE_VAR, checked: '2026-12-28' },
  ],
};
