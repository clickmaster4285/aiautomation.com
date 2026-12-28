// content/blog/freight-invoice-audit-automation.ts
// Research, keyword ownership and sources: content/seo-content/blog-freight-invoice-audit-automation-seo/
// (README report and score, 02 competitors and SERP, 03 keywords with autocomplete and Trends data, 06 evidence, 10 images).
// Owns "freight invoice audit" (+ freight audit automation, freight audit process, freight bill audit, accessorial charge
// audit, carrier invoice audit, duplicate freight invoices, freight billing disputes). Subject: shipper-side audit of carrier
// transportation invoices against shipment records, contracts and accessorial evidence BEFORE payment.
// Boundaries: PO / receipt / supplier invoice matching belongs to /blog/ai-three-way-invoice-matching; general duplicate
// supplier invoices to /blog/duplicate-invoice-detection-automation; statement vs ledger to
// /blog/supplier-statement-reconciliation-automation; POD capture to /blog/proof-of-delivery-automation; in-transit
// exceptions to /blog/shipment-exception-management-automation. Link, do not repeat. Parcel refund audits out of scope.
// Legal: 49 U.S.C. 13710 (180 days to contest) and 14705 (18-month civil action limit) apply to motor carriers under Part B
// and can be waived by contract (14101(b)); the statutory "overcharge" is tariff-based (14704(b)), so "overcharge" is used in
// its business sense. 49 CFR 378 (not 370) covers overcharge and duplicate payment claims. Not legal advice.
// Carrier rules quoted from one carrier's rules tariff (XPO CNWY 199-AK.2) as an example only; UPS, FedEx and ODFL were
// unreadable and are never described. EIA: Monday price, released Tuesday. No error-rate or recovery statistics (none
// verified). Every name and number in the example is hypothetical. Company facts owner-confirmed. No links in FAQ answers.
import type { BlogArticle } from './types';

const USC_13710 = 'https://www.law.cornell.edu/uscode/text/49/13710';
const USC_14705 = 'https://www.law.cornell.edu/uscode/text/49/14705';
const USC_14101 = 'https://www.law.cornell.edu/uscode/text/49/14101';
const USC_14704 = 'https://www.law.cornell.edu/uscode/text/49/14704';
const CFR_378 = 'https://www.law.cornell.edu/cfr/text/49/part-378';
const CFR_378_2 = 'https://www.law.cornell.edu/cfr/text/49/378.2';
const EIA_SCHEDULE = 'https://www.eia.gov/petroleum/gasdiesel/schedule.php';
const X12_210 = 'https://x12.org/node/4210';
const XPO_RULES = 'https://www.xpo.com/cdn/download_files/s1/p2831/CNWY_199-AK.2_Eff._05.18.2026.pdf';
const NMFTA_NMFC = 'https://nmfta.org/standards/classification/nmfc/';

const IMG = '/images/blog/freight-invoice-audit-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const freightInvoiceAuditAutomation: BlogArticle = {
  slug: 'freight-invoice-audit-automation',
  title: 'Freight Invoice Audit Automation | Clickmasters',
  metaDescription:
    'Freight invoice audit for US shippers: match carrier bills to shipments, check contract rates, fuel and accessorials, and settle disputes before payment.',
  keywords:
    'freight invoice audit, freight invoice audit automation, freight audit automation, freight audit process, freight bill audit, accessorial charges, accessorial charge audit, carrier invoice audit, freight overcharge, duplicate freight invoice, EDI 210',
  h1: 'Freight Invoice Audit Automation: Catch Overcharges Before Payment',
  excerpt:
    'How shippers, distributors and 3PLs can audit carrier invoices before payment: match each invoice to the shipment, recalculate the contracted rate and fuel surcharge, check every accessorial against evidence, block duplicates, route discrepancies and track disputes to a credit or corrected invoice.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Process Automation',
  datePublished: '2026-12-23',
  dateModified: '2026-12-28',
  readMinutes: 24,
  intro: [
    'A freight invoice audit answers one question before money leaves the business: does this carrier bill match what was agreed and what actually happened to the shipment? An LTL invoice can carry a line-haul charge, a discount, a fuel surcharge and one or more accessorials. Each one depends on a different record: the rate agreement, the fuel index for that week, the bill of lading, the delivery record or a reweigh certificate.',
    'When invoices are checked by eye, the total looks plausible and gets paid. A detention charge with no qualifying delay, a reweigh with no certificate or the same shipment billed twice slips through, and by the time anyone notices, the dispute window may be closing.',
    'This guide is for US transportation, logistics, freight audit and accounts payable teams at manufacturers, distributors and 3PLs. It explains **freight invoice audit automation**: shipment matching, rate and fuel checks, accessorial evidence, duplicates, tolerances, disputes, integrations and KPIs. Every example is hypothetical, and nothing here is legal advice.',
  ],
  keyTakeaways: [
    'Audit **before payment**, line by line, against the shipment record and the rate agreement in effect on the ship date.',
    'Recalculate the expected invoice: **base rate, discount, minimum, fuel surcharge, approved accessorials**. Compare each line, not just the total.',
    'Not every extra charge is an overcharge. A charge is valid when the service was **requested or triggered, contractually permitted and supported by evidence**.',
    'Block duplicates by **carrier and PRO number** across every channel, and process each invoice only once.',
    'Track every dispute to a **credit memo, corrected invoice or approved payment**, inside the window your contract and the law allow.',
    'AI reads invoices and drafts disputes. **Rules calculate and people decide** contract interpretations and credits.',
  ],
  sections: [
    {
      heading: 'What is a freight invoice audit?',
      blocks: [
        {
          type: 'p',
          text: 'A freight invoice audit, also called a freight bill audit, is the check of a carrier’s invoice against the shipment it covers, the contracted rates and rules, and the evidence for each additional service, before the invoice is approved for payment. A freight audit can also be done after payment to find refunds, but a pre-payment audit stops errors before they become claims. Claims for lost, damaged or short freight are a separate process, covered in our guide to [freight claims management automation](/blog/freight-claims-management-automation).',
        },
        {
          type: 'p',
          text: 'It is narrower than general accounts payable work. [Three-way invoice matching](/blog/ai-three-way-invoice-matching) compares purchase orders, receipts and supplier invoices. [Supplier statement reconciliation](/blog/supplier-statement-reconciliation-automation) compares a supplier’s statement with your ledger. A freight audit compares **transportation charges with shipment facts and freight agreements**: weights, classes, lanes, fuel indexes, appointment times and delivery attempts.',
        },
        {
          type: 'p',
          text: 'The same logic applies to LTL, truckload and other modes. This guide uses US motor freight examples. Parcel refund audits follow similar principles but are not covered here.',
        },
      ],
    },
    {
      heading: 'Why carrier billing discrepancies occur',
      blocks: [
        {
          type: 'list',
          items: [
            '**Rate data out of date.** The carrier bills from an old rate version, or a general rate increase was applied to a lane covered by a contract.',
            '**Wrong discount or minimum.** The discount or minimum charge in the carrier’s system differs from the agreement.',
            '**Fuel surcharge errors.** The wrong week’s index, the wrong table, or the percentage applied before the discount instead of after.',
            '**Accessorials without a trigger.** Liftgate, residential, inside delivery or detention billed when the service was not requested or did not happen.',
            '**Changed shipment facts.** A reweigh or reclassification changes the charge, with or without a certificate.',
            '**Duplicates and rebills.** The same shipment arrives by EDI and by email, or a corrected invoice arrives with a new number while the original is still open.',
            '**Wrong references.** The invoice carries a PRO or bill of lading number that does not match your records, or the wrong bill-to account.',
          ],
        },
      ],
    },
    {
      heading: 'Seven kinds of billing difference, and why not all are overcharges',
      blocks: [
        {
          type: 'p',
          text: 'A charge that differs from the base rate is not automatically wrong. Classifying the difference correctly decides who handles it and whether anything is recoverable.',
        },
        {
          type: 'table',
          caption: 'Types of freight billing difference and what each one means',
          head: ['Type', 'What it means', 'Typical owner'],
          rows: [
            ['Rate discrepancy', 'Base rate, discount, minimum or fuel surcharge differs from the agreement in effect on the ship date', 'Freight audit'],
            ['Unsupported accessorial', 'An extra service is billed without a request, a trigger or evidence that it happened', 'Freight audit with transportation'],
            ['Duplicate invoice', 'The same shipment or charge is billed more than once', 'Accounts payable'],
            ['Incorrect shipment details', 'Weight, class, origin, destination, PRO or bill-to differ from your shipment record', 'Transportation'],
            ['Contract mismatch', 'The carrier and the shipper apply different contract versions or interpret a term differently', 'Transportation manager or procurement'],
            ['Service-related dispute', 'The charge is correct, but service failed, such as a missed appointment that caused redelivery', 'Transportation with customer service'],
            ['Valid additional charge', 'The service was requested or triggered, is permitted by the agreement and is supported by evidence', 'Approve and pay'],
          ],
        },
        {
          type: 'p',
          text: 'The word "overcharge" also needs care. In federal law it is tied to rates contained in a tariff ([49 U.S.C. § 14704](' +
            USC_14704 +
            ')), and most freight today moves under contracts and pricing agreements. This guide uses "overcharge" in its everyday sense: a billed amount above what your agreement supports.',
        },
      ],
    },
    {
      heading: 'Freight invoice charge types and what to audit',
      blocks: [
        {
          type: 'table',
          caption: 'Table A: freight invoice charge types and audit requirements',
          head: ['Charge', 'What to check', 'Evidence needed'],
          rows: [
            ['Base transportation rate', 'Lane, weight or class, rate version for the ship date, discount, minimum charge', 'Rate agreement or tariff, shipment weight and class'],
            ['Fuel surcharge', 'Index week, surcharge table, base it applies to (before or after discount)', 'Fuel schedule in the agreement, published index'],
            ['Residential delivery', 'Delivery address type and the agreement’s definition', 'Address record, bill of lading, carrier rule'],
            ['Liftgate', 'Requested on the bill of lading, or required by the delivery site', 'Bill of lading, site profile, delivery record'],
            ['Detention', 'Appointment, arrival, departure, free time, rate and eligibility rules', 'Appointment record, timestamps, contract terms'],
            ['Demurrage (rail, ocean, intermodal)', 'Free days, equipment release and return dates', 'Equipment records, terminal or port data, contract'],
            ['Reweigh and reclassification', 'Original and corrected weight or class, threshold, certificate', 'Reweigh or inspection certificate, bill of lading'],
            ['Redelivery', 'Delivery attempts, reason for failure, who caused it', 'Delivery attempts, appointment records, tracking'],
            ['Inside delivery', 'Requested and actually performed', 'Bill of lading, delivery receipt notes'],
            ['Additional handling', 'Shipment characteristics against the agreement’s triggers', 'Dimensions, packaging, agreement terms'],
            ['Other accessorials', 'Charge code is on the approved list for this carrier', 'Accessorial schedule in the agreement'],
            ['Duplicate invoice', 'Same carrier and PRO, or same shipment, already billed or paid', 'Invoice and payment history'],
            ['Incorrect shipment reference', 'PRO, bill of lading and bill-to match your records', 'Shipment record in the TMS or ERP'],
          ],
        },
      ],
    },
    {
      heading: 'The freight audit process, step by step',
      blocks: [
        {
          type: 'p',
          text: 'An automated freight audit process runs every invoice through the same sixteen steps. AI reads documents, rules match and calculate, people decide disputed interpretations, and integrations post only approved results.',
        },
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: 'Freight invoice audit workflow in sixteen steps: carrier invoices arrive by email, EDI, portal upload or connected system; the carrier and invoice reference are identified; invoice fields and charge lines are extracted; the invoice is matched to the shipment; duplicate checks run; the carrier agreement or tariff in effect on the ship date is retrieved; expected charges are calculated; billed and expected charges are compared line by line; accessorials are checked against service records and authorization; tolerance rules decide whether the invoice can pass automatically; discrepancies are categorized and assigned; valid invoices move to approval; disputed invoices are held or routed by policy; approved invoices sync to the ERP; dispute outcomes and recoveries are tracked; and the audit record is retained. AI reads, classifies and drafts but never declares a contractual charge invalid. People decide disputed contract terms, credits and high-value exceptions.',
          width: 1920,
          height: 3396,
          caption: 'Sixteen steps from invoice to payment, and who or what performs each one.',
        },
        {
          type: 'table',
          caption: 'Table E: freight invoice audit workflow from ingestion to payment',
          head: ['Stage', 'Steps', 'Output'],
          rows: [
            ['Ingest', '1 to 3: receive, identify carrier and invoice, extract header and charge lines', 'Structured invoice with source document'],
            ['Match', '4 and 5: match to the shipment, check for duplicates', 'One invoice linked to one shipment, or an exception'],
            ['Rate', '6 to 8: retrieve the agreement, calculate expected charges, compare line by line', 'Expected versus billed, per line'],
            ['Evidence', '9: check accessorials against service records and authorization', 'Each accessorial supported, unsupported or needing evidence'],
            ['Decide', '10 to 13: apply tolerances, categorize and assign, approve or hold', 'Approved invoice or open discrepancy with an owner'],
            ['Pay and close', '14 to 16: sync to the ERP, track disputes and recoveries, retain the record', 'Payment, credit or corrected invoice, and a complete audit trail'],
          ],
        },
      ],
      subsections: [
        {
          heading: 'Steps 1 to 3: receive, identify and extract',
          blocks: [
            {
              type: 'p',
              text: 'Invoices arrive by email, carrier portal, upload or EDI. In EDI, the X12 210 transaction set is the "Motor Carrier Freight Details and Invoice", used "both as a motor carrier invoice to request payment or as details pertaining to motor freight shipment(s) charges" ([X12](' +
                X12_210 +
                ')). Not every carrier sends EDI, so PDF and email invoices need extraction. The workflow identifies the carrier and its invoice and PRO numbers, then extracts each charge line with its code, description, quantity, rate and amount. Our guide to [testing document extraction accuracy](/blog/document-extraction-accuracy) explains how to measure that step before relying on it.',
            },
          ],
        },
        {
          heading: 'Steps 4 and 5: match and check for duplicates',
          blocks: [
            {
              type: 'p',
              text: 'The invoice is matched to a shipment by carrier and PRO number, then bill of lading number, then pickup date and origin and destination. Ambiguous matches go to a person with the candidates listed. Duplicate checks run before any calculation, so a second copy never reaches approval.',
            },
          ],
        },
        {
          heading: 'Steps 6 to 9: calculate, compare and check evidence',
          blocks: [
            {
              type: 'p',
              text: 'The workflow retrieves the agreement version in effect on the ship date, calculates what the invoice should be and compares each billed line with the expected line. Every accessorial is checked against its trigger and evidence. Each result records the invoice line, the contract term and the shipment evidence it used.',
            },
          ],
        },
        {
          heading: 'Steps 10 to 13: decide, route, approve or hold',
          blocks: [
            {
              type: 'p',
              text: 'Tolerance rules decide whether the invoice passes automatically. Discrepancies are categorized by type and routed to the owner. Clean invoices move to approval within your authority limits. Disputed invoices are held or partly approved, according to your policy and the carrier’s payment terms.',
            },
          ],
        },
        {
          heading: 'Steps 14 to 16: post, track and retain',
          blocks: [
            {
              type: 'p',
              text: 'Approved invoices are posted to the ERP or accounting system with the audit result. Disputes are tracked to a credit memo, corrected invoice or approved payment. The full record, including the invoice, shipment data, contract version, evidence, decisions and system responses, is kept for reporting and future audits.',
            },
          ],
        },
        {
          heading: 'How the workflow stops an invoice being approved twice',
          blocks: [
            {
              type: 'list',
              items: [
                '**One identity per invoice.** Carrier code plus invoice number, and carrier plus PRO number, are unique keys across every channel.',
                '**Idempotent intake.** A resent EDI file or a second email with the same PDF updates the existing record instead of creating a new one.',
                '**State checks before approval.** An invoice can move to "approved" only from "audited", and only once.',
                '**Payment check before posting.** The ERP is queried for an existing payable or payment for the same carrier and PRO before posting.',
                '**Corrections replace, not add.** A corrected invoice is linked to the original, which is closed or reversed, so both cannot be paid.',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Matching carrier invoices to shipment records',
      blocks: [
        {
          type: 'p',
          text: 'Matching is the foundation. If the invoice is linked to the wrong shipment, every later check is wrong. Use stable identifiers in a fixed order and stop when the evidence is weak.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Carrier and PRO number.** The carrier’s shipment number. Some carriers’ rules, such as XPO’s, put it on every invoice.',
            '**Bill of lading number** from your shipping record.',
            '**Your references:** sales order, purchase order or shipment ID carried on the bill of lading.',
            '**Supporting facts:** pickup date, origin and destination postal codes, weight and pieces.',
          ],
        },
        {
          type: 'p',
          text: 'The shipment record itself often comes from several systems: the TMS for the tender and rate quote, the warehouse for the ship confirmation and weight, the ERP for the order and bill-to, and tracking or [proof of delivery records](/blog/proof-of-delivery-automation) for delivery times and exceptions. Join them on the same shipment ID before the invoice arrives, so the audit has one record to compare with. The accepted tender is the cleanest source of the expected rate; our guide to [load tender management automation](/blog/load-tender-management-automation) shows how that acceptance gets recorded.',
        },
      ],
    },
    {
      heading: 'Validating contracted rates and fuel surcharges',
      blocks: [
        {
          type: 'p',
          text: 'The expected charge is recalculated from the agreement, not copied from the carrier’s quote. That requires **rate version control**: each agreement, amendment and general rate increase is stored with its effective dates, and the audit uses the version in effect on the ship date. The result records which version produced the expected rate.',
        },
        {
          type: 'p',
          text: 'Fuel surcharges are usually a percentage or per-mile amount taken from a table keyed to a fuel price index. Where an agreement uses the US Energy Information Administration’s weekly on-highway diesel price, note its timing: EIA publishes it around 10:00 a.m. Eastern on Tuesday, or on Wednesday after a federal holiday, and the figure represents Monday’s price ([EIA](' +
            EIA_SCHEDULE +
            ')). The audit checks three things: which week’s price the agreement uses (ship date or pickup week, for example), which table row applies, and whether the percentage applies to the discounted line-haul or the gross rate.',
        },
        {
          type: 'p',
          text: 'Shippers can also ask for the basis of a rate. Federal law requires a motor carrier of property to provide, on request, the rate, classification, rules and practices on which the rate for a shipment is based ([49 U.S.C. § 13710](' +
            USC_13710 +
            ')).',
        },
      ],
      subsections: [
        {
          heading: 'Worked example: an LTL invoice with an unsupported detention charge',
          blocks: [
            {
              type: 'callout',
              title: 'Hypothetical example. Not a Clickmasters client result.',
              text: 'A distributor ships 6 pallets, **4,200 lb, class 70**, from Columbus, Ohio, to a store in Charlotte, North Carolina, with a delivery appointment at **10:00**. Its agreement with the carrier sets a base rate of **$38.50 per hundredweight** for this lane and class, a **70% discount**, a **$150 minimum charge**, a fuel surcharge of **30.0% of the discounted line-haul** for the applicable index week, and a **$85 liftgate** charge when requested on the bill of lading. Liftgate was requested. Detention applies only when the driver arrives on time for the appointment, after **60 minutes of free time**, at **$25 per complete 15 minutes**.',
            },
            {
              type: 'table',
              caption: 'Table B: contracted charge versus billed charge (hypothetical)',
              head: ['Charge', 'Expected calculation', 'Expected', 'Billed', 'Difference'],
              rows: [
                ['Gross line-haul', '42 cwt × $38.50', '$1,617.00', '$1,617.00', '$0.00'],
                ['Discount', '70% of $1,617.00', '−$1,131.90', '−$1,131.90', '$0.00'],
                ['Net line-haul', '$1,617.00 − $1,131.90 (above the $150 minimum)', '$485.10', '$485.10', '$0.00'],
                ['Fuel surcharge', '30.0% × $485.10', '$145.53', '$145.53', '$0.00'],
                ['Liftgate', 'Requested on the bill of lading', '$85.00', '$85.00', '$0.00'],
                ['Detention', 'Not eligible (see evidence below)', '$0.00', '$150.00', '+$150.00'],
                ['Total', '$485.10 + $145.53 + $85.00', '$715.63', '$865.63', '+$150.00'],
              ],
            },
            {
              type: 'p',
              text: 'Everything matches except detention, billed as 6 × 15 minutes × $25 = $150.00. Detention is only valid with evidence of a qualifying delay. The audit pulls:',
            },
            {
              type: 'list',
              items: [
                '**Appointment time:** 10:00, from the receiving schedule.',
                '**Arrival time:** 10:40, from carrier tracking, 40 minutes late.',
                '**Departure time:** 12:40, from the delivery receipt.',
                '**Free time and rate:** 60 minutes, then $25 per complete 15 minutes, from the agreement in effect on the ship date.',
                '**Eligibility rule:** detention applies only to on-time arrivals.',
              ],
            },
            {
              type: 'p',
              text: 'The driver arrived late, so no detention is due under this agreement. Even counted from arrival, 120 minutes on site less 60 free minutes is 60 minutes, or 4 × $25 = $100, not $150. **Outcome:** lines 1 to 5 pass; the detention line is an unsupported accessorial; the invoice is routed to the freight audit team with the evidence, and a dispute is sent to the carrier.',
            },
            {
              type: 'p',
              text: 'The same charge could be valid. Had the driver arrived at 9:55 and left at 12:40, the clock would start at the 10:00 appointment: 160 minutes less 60 free is 100 minutes, or 6 complete 15-minute periods, so $150.00 would be correct and the invoice would pass. **The difference between an overcharge and a valid charge is the evidence, not the amount.**',
            },
            {
              type: 'figure',
              src: `${IMG}/example-1920.webp`,
              srcSet: srcSet('example'),
              alt: 'Hypothetical LTL freight invoice audit, 4,200 pounds class 70 from Columbus to Charlotte: net line-haul expected and billed $485.10, pass; fuel surcharge at 30 percent expected and billed $145.53, pass; requested liftgate expected and billed $85.00, pass; detention expected $0.00 but billed $150.00, unsupported; total expected $715.63 against $865.63 billed, a difference of $150.00. Detention timeline: appointment at 10:00, the driver arrived late at 10:40 and departed at 12:40. The agreement allows detention only for on-time arrivals, after 60 free minutes, at $25 per complete 15 minutes, so no detention is due. Had the driver arrived at 9:55, 160 minutes from the appointment less 60 free minutes would make $150 valid.',
              width: 1920,
              height: 2381,
              caption: 'The hypothetical invoice line by line, and the timestamps that decide the detention charge.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Validating accessorial charges against evidence',
      blocks: [
        {
          type: 'p',
          text: 'Accessorials are where most judgment is needed, because each depends on a trigger: a request, a site condition, a delay or a measurement. Detecting that a charge differs from the base rate is not enough. Before classifying a charge as an exception, the workflow must retrieve **the rule that allows it** and **the evidence that it was triggered**. If either is missing, the result is "needs evidence", not "invalid".',
        },
        {
          type: 'p',
          text: 'Carrier rules differ, and your agreement may override them. As one example, XPO’s rules tariff applies a liftgate charge when the carrier is required or requested to use lifting equipment, cancels the inside delivery charge "If the service is not performed", and, where one address meets several location-based definitions, says the carrier "will only apply a single charge per address, per shipment" ([XPO rules tariff CNWY 199](' +
            XPO_RULES +
            ')). Check your own carriers’ rules and contracts for the equivalent terms.',
        },
      ],
      subsections: [
        {
          heading: 'Liftgate',
          blocks: [
            {
              type: 'p',
              text: 'Valid when the bill of lading requested it or the delivery site has no dock and your site profile says so. Check the bill of lading flag, the consignee profile and the delivery record. A liftgate billed to a site with a dock and no request is unsupported.',
            },
          ],
        },
        {
          heading: 'Residential and limited access',
          blocks: [
            {
              type: 'p',
              text: 'Check the delivery address type against the definition in the agreement or rules tariff. Carriers often reserve discretion: XPO’s tariff says residential or limited access is "determined by Carrier in its reasonable discretion" ([XPO](' +
                XPO_RULES +
                ')). Keep a verified address type for repeat consignees, and flag only charges that contradict it or that stack several location fees on one address.',
            },
          ],
        },
        {
          heading: 'Detention',
          blocks: [
            {
              type: 'p',
              text: 'Needs the appointment time, arrival and departure timestamps, the free time, the rate and the eligibility rules, as in the worked example. Free time can vary by shipment weight or service, so take it from the agreement, not a default. Timestamps can come from carrier tracking, the warehouse gate log or the delivery receipt.',
            },
          ],
        },
        {
          heading: 'Reweigh and reclassification',
          blocks: [
            {
              type: 'p',
              text: 'Compare the original bill of lading weight or class with the corrected one and require the certificate or inspection record. Carriers set thresholds; XPO’s tariff applies a reweigh fee when "the difference in weight is an increase of 25 pounds or greater than the weight stated on the bill of lading" ([XPO](' +
                XPO_RULES +
                ')). Class disputes depend on the National Motor Freight Classification, which rates freight on density, handling, stowability and liability; NMFTA warns that misclassified freight can lead to "reclassification charges, delays, or damage" ([NMFTA](' +
                NMFTA_NMFC +
                ')). Recurring corrections usually mean your own shipping data needs fixing.',
            },
          ],
        },
        {
          heading: 'Redelivery',
          blocks: [
            {
              type: 'p',
              text: 'Valid when a delivery attempt failed for a reason outside the carrier’s control, such as a closed receiver. Check the attempt dates, the reason recorded and the appointment. If the carrier missed the appointment, the redelivery is a service-related dispute. In-transit failures and their causes are covered in [shipment exception management](/blog/shipment-exception-management-automation).',
            },
          ],
        },
        {
          heading: 'Inside delivery and additional handling',
          blocks: [
            {
              type: 'p',
              text: 'Inside delivery needs a request and a delivery note showing it was performed. Additional handling needs shipment characteristics, such as dimensions or packaging, that meet the agreement’s trigger. Without those records, route the line for evidence rather than rejecting it.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Detecting duplicate freight invoices',
      blocks: [
        {
          type: 'p',
          text: 'Federal rules for motor carrier claims define a duplicate payment as "two or more payments for transporting the same shipment" ([49 CFR 378.2](' +
            CFR_378_2 +
            ')). The safest place to stop one is before the second invoice is approved.',
        },
        {
          type: 'list',
          items: [
            '**Exact duplicates:** same carrier and invoice number, or same carrier and PRO number, already received or paid.',
            '**Channel duplicates:** the same invoice by EDI and by PDF. Match on carrier and PRO, not on file name.',
            '**Rebills:** a new invoice number for a shipment with an open or paid invoice. Treat it as a correction that replaces the original, or as a duplicate.',
            '**Balance-due invoices:** a supplementary bill for additional charges on a paid shipment. Audit only the new charges, and check they were billed within the time your agreement allows.',
            '**Near duplicates:** same shipment details with different references. Send to a person with both invoices side by side.',
          ],
        },
        {
          type: 'p',
          text: 'Our guide to [duplicate invoice detection](/blog/duplicate-invoice-detection-automation) covers the general matching method. For freight, the carrier and PRO number is the key that matters most.',
        },
      ],
    },
    {
      heading: 'Automatic approval versus manual review',
      blocks: [
        {
          type: 'p',
          text: 'Tolerances let small, explainable differences pass without review while sending everything else to a person. Set them per line and per invoice, by charge type, and log every auto-approved difference so drift is visible.',
        },
        {
          type: 'table',
          caption: 'Table D: automated approval versus manual review criteria (an illustrative policy)',
          head: ['Condition', 'Automated approval', 'Manual review'],
          rows: [
            ['Shipment match', 'Exactly one shipment by carrier and PRO', 'No match, several candidates or a mismatched bill-to'],
            ['Base rate and discount', 'Within rounding of the expected amount', 'Any difference beyond rounding'],
            ['Fuel surcharge', 'Matches the table row for the correct index week', 'Wrong week, table or base'],
            ['Accessorials', 'On the approved list, triggered and supported by evidence', 'Missing request, trigger or evidence, or not on the list'],
            ['Unrecognized charge code', 'Never', 'Always'],
            ['Invoice total', 'Within the dollar and percentage tolerance your policy sets', 'Above either tolerance'],
            ['Duplicate check', 'No prior invoice or payment for the shipment', 'Any possible duplicate'],
            ['Approval limit', 'Within the auto-approval amount', 'Above the limit, routed by authority'],
            ['Contract version', 'One version effective on the ship date', 'Conflicting or missing versions'],
          ],
        },
        {
          type: 'p',
          text: 'Routing, payment holds and approvals by authority level are the work of our [business process automation services](/services/business-process-automation).',
        },
      ],
    },
    {
      heading: 'Common carrier billing discrepancies and how to resolve them',
      blocks: [
        {
          type: 'table',
          caption: 'Table C: common carrier billing discrepancies, evidence required and resolution',
          head: ['Discrepancy', 'Evidence required', 'Resolution'],
          rows: [
            ['Base rate above the agreement', 'Agreement version for the ship date, lane, weight and class', 'Dispute with the calculation; request a corrected invoice'],
            ['Discount or minimum not applied', 'Agreement pricing terms', 'Dispute; fix the carrier’s pricing setup'],
            ['Fuel surcharge on the wrong week or base', 'Fuel schedule, index price for the correct week', 'Dispute with the recalculation'],
            ['Liftgate not requested', 'Bill of lading, site profile', 'Dispute; carrier credit or corrected invoice'],
            ['Residential fee on a business address', 'Address record, agreement definition', 'Dispute if it contradicts the agreement; otherwise accept and update the profile'],
            ['Detention without a qualifying delay', 'Appointment, arrival, departure, free time, eligibility rule', 'Dispute with timestamps'],
            ['Reweigh without a certificate', 'Original weight, reweigh certificate', 'Request the certificate; dispute if none'],
            ['Reclassification', 'Product data, density, inspection record', 'Accept with evidence and fix product data, or dispute'],
            ['Redelivery caused by the carrier', 'Appointment and attempt records', 'Service dispute; request removal'],
            ['Duplicate invoice', 'Prior invoice and payment', 'Reject the duplicate; recover if already paid'],
            ['Wrong bill-to or reference', 'Shipment record, bill of lading', 'Return for correction before audit'],
          ],
        },
      ],
    },
    {
      heading: 'Managing carrier disputes from discrepancy to credit',
      blocks: [
        {
          type: 'p',
          text: 'A dispute is a case with a lifecycle, not an email. Every case records the invoice line, the contract term, the evidence, the amount and the deadline.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Open the case** with a reason code, the disputed amount and the evidence package.',
            '**Decide the payment treatment.** Pay the undisputed amount, hold the invoice or pay in full and claim, according to your agreement and the carrier’s terms.',
            '**Send the dispute** through the carrier’s required channel and record the date.',
            '**Track the response** against a due date and follow up.',
            '**Record the outcome:** credit memo, corrected invoice, partial credit, or the charge upheld as valid.',
            '**Match the credit or correction** to the original invoice and close the case only when the ledger reflects it.',
            '**Feed the cause back** into rate data, site profiles or shipping data so it does not repeat.',
          ],
        },
        {
          type: 'p',
          text: 'Payment treatment needs care. Some carrier rules prohibit withholding payment during a dispute. XPO’s rules tariff, for example, says the debtor "shall not have the right to withhold or offset the payment of charges for any reason" ([XPO](' +
            XPO_RULES +
            ')). Check each carrier’s terms and your contract before building an automatic hold.',
        },
        {
          type: 'p',
          text: 'Deadlines matter too. For motor carriers of property, federal law says "A shipper must contest the original bill or subsequent bill within 180 days of receipt of the bill in order to have the right to contest such charges" ([49 U.S.C. § 13710](' +
            USC_13710 +
            ')), and "A person must begin a civil action to recover overcharges within 18 months after the claim accrues" ([49 U.S.C. § 14705](' +
            USC_14705 +
            ')). The 18-month rule limits lawsuits and complaints, not claims to the carrier. Written contracts can expressly waive these rights and remedies ([49 U.S.C. § 14101](' +
            USC_14101 +
            ')), so the deadline that governs your lane may be in your agreement. For claims filed after payment, federal regulations require a written claim with the freight bill attached, acknowledgment by the carrier within 30 days and payment, decline or settlement within 60 days ([49 CFR Part 378](' +
            CFR_378 +
            ')). This is general information, not legal advice.',
        },
        {
          type: 'p',
          text: 'Not every discrepancy produces a refund. Some charges turn out to be valid, some are settled for less, and some are written off as not worth pursuing. Track identified, disputed and recovered amounts separately.',
        },
      ],
    },
    {
      heading: 'Handling freight audit exceptions',
      blocks: [
        {
          type: 'table',
          caption: 'Freight audit exceptions: detection, evidence, ownership and closure',
          head: ['Exception', 'Detection and evidence', 'Owner', 'Required action', 'Escalation', 'Closed when'],
          rows: [
            ['Missing shipment record', 'No shipment for carrier and PRO; invoice, bill of lading', 'Transportation', 'Find the shipment or ask the carrier for the bill of lading', 'Transportation manager after a set time', 'Shipment linked or invoice rejected'],
            ['Missing rate agreement', 'No agreement for carrier, lane and ship date', 'Procurement', 'Load the agreement or confirm spot rate', 'Procurement manager', 'Agreement loaded and invoice re-audited'],
            ['Unrecognized charge code', 'Code not on the carrier’s approved list', 'Freight audit', 'Ask the carrier for the rule; map or dispute', 'Transportation manager', 'Code mapped or charge removed'],
            ['Unclear accessorial description', 'Low-confidence classification', 'Freight audit', 'Classify by hand with the rule', 'Senior auditor', 'Charge classified and audited'],
            ['Conflicting rate versions', 'Two agreements effective on the ship date', 'Procurement', 'Confirm the governing version with the carrier', 'Transportation manager', 'One version confirmed and recorded'],
            ['Duplicate invoice', 'Same carrier and PRO already received or paid', 'Accounts payable', 'Reject or link as a correction', 'AP manager if already paid', 'Rejected, linked or recovered'],
            ['Carrier invoice correction', 'New invoice for an open shipment', 'Freight audit', 'Link to the original; re-audit; close the original', 'AP manager', 'Only one open payable for the shipment'],
            ['Partial credit', 'Credit below the disputed amount', 'Freight audit', 'Accept with a reason or continue the dispute', 'Transportation manager', 'Balance accepted or credited'],
            ['Disputed detention', 'Timestamps missing or contradicting the charge', 'Transportation', 'Collect gate log and tracking; dispute or accept', 'Transportation manager', 'Credit, corrected invoice or charge upheld'],
            ['Late-arriving invoice', 'Invoice received long after delivery', 'Accounts payable', 'Audit normally; check the agreement’s billing time limit', 'Transportation manager', 'Paid, disputed or rejected under the agreement'],
            ['Failed ERP synchronization', 'Posting not acknowledged or read-back mismatch', 'Integration owner', 'Retry with the same invoice ID; hold notifications', 'IT on repeated failure', 'ERP matches the audit result'],
          ],
        },
      ],
    },
    {
      heading: 'Where AI helps, where rules decide and where people approve',
      blocks: [
        {
          type: 'p',
          text: 'Rate calculation and duplicate checks must give the same answer every time, so they belong to rules. AI is useful where documents and descriptions vary. It must not decide that a contractual charge is invalid when the agreement is ambiguous. Every flagged discrepancy must trace to the invoice line, the contract term and the shipment evidence.',
        },
        {
          type: 'table',
          caption: 'AI, rules and human responsibilities in freight invoice audit',
          head: ['Task', 'Who or what does it', 'Control'],
          rows: [
            ['Extract invoice details from varied formats', 'AI', 'Values shown beside the source; low confidence goes to a person'],
            ['Identify charge descriptions and map them to codes', 'AI', 'Mapped to a fixed charge-code list'],
            ['Suggest matches for ambiguous references', 'AI', 'Suggestions only; a person confirms'],
            ['Categorize potential discrepancies', 'AI with rules', 'Category confirmed by the rule result'],
            ['Summarize supporting shipment evidence', 'AI', 'Summary links to the records'],
            ['Draft carrier dispute correspondence', 'AI', 'A person reviews and sends'],
            ['Identify recurring billing patterns', 'AI', 'Reported for review; changes nothing'],
            ['Match shipment IDs', 'Rules', 'Exact keys in a fixed order'],
            ['Apply contracted rate tables and calculate expected charges', 'Rules', 'Versioned agreements; version recorded'],
            ['Check permitted accessorial fees', 'Rules', 'Approved list and trigger rules'],
            ['Detect duplicate invoice references', 'Rules', 'Unique keys across channels'],
            ['Apply tolerance thresholds and approval limits', 'Rules', 'Configured by finance'],
            ['Post approved invoices and record dispute status', 'Integration', 'Idempotent, read back and logged'],
            ['Review disputed contractual interpretations', 'People', 'Transportation manager or procurement'],
            ['Approve exceptional charges', 'People', 'By authority level'],
            ['Resolve missing evidence', 'People', 'Transportation or warehouse'],
            ['Authorize carrier credits or payment adjustments', 'People', 'Finance approval'],
            ['Approve high-value exceptions', 'People', 'Named approver above the limit'],
          ],
        },
        {
          type: 'p',
          text: 'Using AI to read invoices, classify exceptions and prepare evidence summaries, with rules and people in control, is how we approach [AI workflow automation](/services/ai-workflow-automation).',
        },
      ],
    },
    {
      heading: 'Integrating TMS, ERP and carrier data',
      blocks: [
        {
          type: 'table',
          caption: 'Systems in a freight invoice audit (typical roles; yours may differ)',
          head: ['System', 'Role in the audit', 'Usually authoritative for'],
          rows: [
            ['Transportation management system', 'Tenders, quotes, shipment records', 'Shipment, carrier, lane, quoted rate'],
            ['ERP', 'Orders, vendors, payables and payments', 'Carrier vendor record, payable status, payment history'],
            ['Accounts payable', 'Approval and payment run', 'Approval and payment'],
            ['Carrier portals', 'Invoices, documents, dispute submissions', 'The carrier’s invoice and documents'],
            ['EDI', 'Electronic invoices and shipment status messages', 'Invoice data where carriers send it'],
            ['Shipment tracking', 'Arrival, departure and delivery events', 'Timestamps for detention and redelivery'],
            ['Rate and contract repository', 'Agreements, amendments, fuel schedules, accessorial lists', 'Expected rates by effective date'],
            ['Warehouse management system', 'Ship confirmation, weights, dock and appointment data', 'Shipped weight, pieces, appointments'],
            ['Document storage', 'Bills of lading, delivery receipts, certificates', 'The evidence'],
            ['Reporting platform', 'Audit and dispute reporting', 'Nothing; reads only'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Shipment identifier matching.** Every system stores the carrier, PRO and bill of lading number against your shipment ID.',
            '**Carrier account identification.** Map each carrier’s identifiers, bill-to accounts and remit-to details to one vendor record.',
            '**Rate agreement versioning.** Store agreements with effective dates and record the version used on every audit result.',
            '**Invoice-line traceability.** Each line keeps its source document, expected value, rule and evidence references.',
            '**Idempotent processing.** Each invoice has a unique ID; repeated messages update the same record.',
            '**Approval status synchronization.** Approval, hold and dispute status flow to the ERP so AP never pays a held invoice.',
            '**Retry handling.** Failed postings retry with the same ID and are read back before notifications go out.',
            '**Audit logging.** Every calculation, decision, override and system response is logged with user, time and reason.',
          ],
        },
        {
          type: 'p',
          text: 'Connecting carrier invoices, shipment records, rate agreements and accounting systems with these controls is the core of our [data and integration services](/services/data-and-integration). We do not assume a prebuilt connector: what is possible depends on each system’s APIs, EDI setup and permissions. Our [AI logistics automation](/products/industry-specific-ai-automation/ai-logistics-automation) page covers the wider set of logistics documents.',
        },
      ],
    },
    {
      heading: 'KPIs for freight audit performance',
      blocks: [
        {
          type: 'p',
          text: 'Measure with your own data over a fixed period. We do not quote industry error rates or recovery benchmarks; none were verified for this guide. Report identified, disputed and recovered amounts separately.',
        },
        {
          type: 'table',
          caption: 'Table F: freight audit performance KPIs',
          head: ['KPI', 'Formula', 'What it reveals'],
          rows: [
            ['First-pass match rate', 'Invoices matched to exactly one shipment on arrival ÷ invoices received', 'Quality of references and shipment data'],
            ['Invoice discrepancy rate', 'Invoices with at least one discrepancy ÷ invoices audited', 'How often bills differ from agreements'],
            ['Duplicate invoice rate', 'Invoices flagged as duplicates ÷ invoices received', 'Channel overlap and carrier rebilling'],
            ['Average audit processing time', 'Sum of (audit complete − invoice received) ÷ invoices audited', 'How fast invoices reach approval'],
            ['Accessorial exception rate', 'Accessorial lines flagged ÷ accessorial lines billed', 'Where accessorial controls are weakest'],
            ['Disputed invoice value', 'Sum of disputed amounts opened in the period', 'Size of the open dispute book'],
            ['Carrier credit recovery rate', 'Credits and corrections received ÷ amounts disputed, for disputes closed in the period', 'How many disputes were justified and pursued'],
            ['Average dispute resolution time', 'Sum of (close date − open date) ÷ disputes closed', 'Carrier responsiveness and follow-up'],
            ['Automatic approval rate', 'Invoices approved without manual review ÷ invoices approved', 'How much the workflow handles alone'],
            ['Complete evidence rate', 'Invoices with all required evidence on file ÷ invoices audited', 'Readiness to defend or dispute any charge'],
          ],
        },
      ],
    },
    {
      heading: 'How to implement freight invoice audit automation',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Collect the agreements:** rates, discounts, minimums, fuel schedules and accessorial lists, with effective dates.',
            '**Join the shipment record** from the TMS, warehouse and ERP on one shipment ID.',
            '**Start with intake and matching** for your largest carriers, by EDI where available and extraction elsewhere.',
            '**Add duplicate checks** across every channel before anything else is automated.',
            '**Automate the base rate and fuel calculation** for one mode, and compare with manual audits for a few weeks.',
            '**Add accessorial rules** one charge type at a time, starting with the most frequent.',
            '**Set tolerances and approval limits** with finance, and log every auto-approved difference.',
            '**Build the dispute case workflow** with reason codes, due dates and credit matching.',
            '**Post approved invoices** to the ERP with status sync and read-back.',
            '**Report KPIs monthly** and fix the root causes the disputes reveal.',
          ],
        },
      ],
    },
    {
      heading: 'From carrier invoice to approved payment',
      blocks: [
        {
          type: 'p',
          text: 'A freight invoice audit is a comparison of three things: what the carrier billed, what the agreement allows and what the shipment records show. Automating it means every invoice is matched, recalculated and checked line by line, every accessorial is judged on evidence, duplicates never reach payment and every dispute ends in a recorded outcome.',
        },
        {
          type: 'p',
          text: 'Clickmasters was founded in 2022 and has delivered more than 1,000 projects across the wider business. If your carrier invoices are checked by hand, or paid without a line-by-line check, start with a [free automation audit](/free-automation-audit). We will map your carriers, agreements, shipment data and approval flow, then show where integration, workflow automation and AI extraction fit.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is a freight invoice audit?',
      answer:
        'It is the check of a carrier’s invoice against the shipment it covers, the contracted rates and rules, and the evidence for each extra service, before the invoice is approved for payment. It is also called a freight bill audit.',
    },
    {
      question: 'What does a freight audit check?',
      answer:
        'The shipment match, the base rate, discount and minimum for the ship date, the fuel surcharge, each accessorial against its trigger and evidence, weight and class changes, duplicates, references and the invoice total against tolerances.',
    },
    {
      question: 'What are accessorial charges?',
      answer:
        'They are charges for services beyond standard pickup and delivery, such as liftgate, residential delivery, inside delivery, detention, redelivery, reweigh or reclassification. Each is valid only when the service was requested or triggered, is allowed by the agreement and is supported by evidence.',
    },
    {
      question: 'How do you check a fuel surcharge on a freight invoice?',
      answer:
        'Find the index week your agreement uses, look up the matching row in the agreement’s fuel table, and apply the percentage or per-mile amount to the base the agreement specifies, usually the discounted line-haul. Compare the result with the billed line.',
    },
    {
      question: 'Is every additional freight charge an overcharge?',
      answer:
        'No. A detention, liftgate or reweigh charge can be fully valid. It becomes a discrepancy when the agreement does not allow it, it was not requested or triggered, or the evidence does not support it.',
    },
    {
      question: 'How long do you have to dispute a freight bill?',
      answer:
        'For motor carriers of property, federal law generally gives shippers 180 days from receipt of a bill to contest it, but written contracts can waive that right and carrier rules may count differently. Check your agreement and get legal advice for your situation.',
    },
    {
      question: 'How are duplicate freight invoices detected?',
      answer:
        'By treating carrier plus invoice number and carrier plus PRO number as unique keys across every channel, checking payment history before posting, and linking corrected invoices to the original so only one can be paid.',
    },
    {
      question: 'Should freight invoices be audited before or after payment?',
      answer:
        'Before payment where possible, so errors are fixed on the invoice rather than claimed back later. A post-payment review is still useful for patterns and for invoices that were paid under terms that did not allow a hold.',
    },
    {
      question: 'Can AI audit freight invoices?',
      answer:
        'AI can extract invoice data, map charge descriptions, categorize discrepancies, summarize evidence and draft disputes. Rate calculation, duplicate checks and tolerances should be deterministic rules, and people should decide ambiguous contract terms and credits.',
    },
    {
      question: 'What is an EDI 210?',
      answer:
        'It is the X12 transaction set called Motor Carrier Freight Details and Invoice. Carriers that support it can send invoices electronically, which removes extraction but still needs the same shipment matching and rate checks.',
    },
    {
      question: 'What KPIs measure freight audit performance?',
      answer:
        'Common ones are first-pass match rate, discrepancy rate, duplicate rate, audit processing time, accessorial exception rate, disputed value, credit recovery rate, dispute resolution time, automatic approval rate and the share of invoices with complete evidence.',
    },
  ],
  related: [
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/blog/ai-three-way-invoice-matching', label: 'AI three-way invoice matching' },
    { href: '/blog/proof-of-delivery-automation', label: 'Proof of delivery automation' },
    { href: '/free-automation-audit', label: 'Free automation audit' },
  ],
  sources: [
    { label: '49 U.S.C. § 13710: Miscellaneous provisions (billing disputes) (Cornell LII)', url: USC_13710, checked: '2026-12-23' },
    { label: '49 U.S.C. § 14705: Limitation on actions by and against carriers (Cornell LII)', url: USC_14705, checked: '2026-12-23' },
    { label: '49 U.S.C. § 14101: Providing transportation and service (contracts) (Cornell LII)', url: USC_14101, checked: '2026-12-23' },
    { label: '49 U.S.C. § 14704: Rights and remedies of persons injured by carriers (Cornell LII)', url: USC_14704, checked: '2026-12-23' },
    { label: '49 CFR Part 378: Overcharge, duplicate payment and overcollection claims (Cornell LII)', url: CFR_378, checked: '2026-12-23' },
    { label: '49 CFR 378.2: Definitions (Cornell LII)', url: CFR_378_2, checked: '2026-12-23' },
    { label: 'US EIA: Gasoline and Diesel Fuel Update release schedule', url: EIA_SCHEDULE, checked: '2026-12-23' },
    { label: 'X12: Transaction set 210, Motor Carrier Freight Details and Invoice', url: X12_210, checked: '2026-12-23' },
    { label: 'XPO Logistics Freight: Rules Tariff CNWY 199-AK.2, effective May 18, 2026', url: XPO_RULES, checked: '2026-12-23' },
    { label: 'NMFTA: National Motor Freight Classification', url: NMFTA_NMFC, checked: '2026-12-23' },
  ],
};
