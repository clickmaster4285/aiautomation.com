// content/blog/freight-claims-management-automation.ts
// Research, keyword ownership and sources: content/seo-content/blog-freight-claims-management-automation-seo/
// (README report and score, 02 competitors and SERP, 03 keywords with autocomplete data, 06 evidence, 10 images).
// Primary keyword: "freight claims management" (autocomplete on Google and DuckDuckGo; "freight claims management
// automation", "automate freight claims" and "AI freight claims" return no suggestions). Secondary: freight claim process,
// how to file a freight claim, how long to file a freight claim, freight damage claim, concealed damage freight claims,
// Carmack Amendment freight claims, freight claims management software. No volume, KD or CPC available (none stated).
// Scope: shipper-side carrier claims for loss, damage, shortage and delay. Owned elsewhere, linked not repeated:
// carrier invoice errors and overcharge claims (/blog/freight-invoice-audit-automation, 49 CFR 378), delivery evidence
// (/blog/proof-of-delivery-automation), exception detection (/blog/shipment-exception-management-automation), insurance
// claims intake (/blog/insurance-claims-intake-automation), the logistics product page's claim-date paragraph.
// Legal facts only from 49 U.S.C. 14706 and 14101, 49 CFR Part 370 (eCFR, current) and Kawasaki Kisen Kaisha v.
// Regal-Beloit (2010), read 28 Dec 2026. Nine months is a statutory minimum a carrier must allow, not a universal
// deadline. No carrier-specific windows (carrier claim pages returned 403/404). Not legal advice; contract terms read by
// AI are never treated as authoritative. No statistics, benchmarks, vendor figures, Clickmasters clients or results.
// The Northfield Supply example and every number in it are fictional and labeled. No links in FAQ answers.
// 1 Jan 2027: assigned "cargo claims management" and "claims automation shipping" (the second is a search phrase, not
// normal English, so it is used only where a sentence can carry it). Added the road, ocean and air comparison: COGSA
// section 3(6) and 4(5) from the note to 46 U.S.C. 30701 (Cornell LII); Montreal Convention Articles 31 and 35.
// Second pass, same day: parcel timing (USPS page read; UPS and FedEx pages were blocked, so their windows are not stated),
// a dated Part 370 calendar, and the options table.
import type { BlogArticle } from './types';

const USC_14706 = 'https://www.law.cornell.edu/uscode/text/49/14706';
const USC_14101 = 'https://www.law.cornell.edu/uscode/text/49/14101';
const CFR_370 = 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-370';
const REGAL = 'https://www.law.cornell.edu/supct/html/08-1553.ZO.html';
const COGSA = 'https://www.law.cornell.edu/uscode/text/46/30701';
const USPS_CLAIMS = 'https://www.usps.com/help/claims.htm';
const MONTREAL ='https://www.cargoclaims.aero/cms?path=%2Fcargoclaims%2Fmontreal-convention';

const IMG = '/images/blog/freight-claims-management-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const freightClaimsManagementAutomation: BlogArticle = {
  slug: 'freight-claims-management-automation',
  title: 'Freight Claims Management Automation | Clickmasters',
  metaDescription:
    'Freight and cargo claims management, automated: capture loss and damage reports, match shipments, check evidence and deadlines, track carrier replies.',
  keywords:
    'freight claims management, freight claims management automation, freight claim process, how to file a freight claim, freight damage claim, freight claims processing, cargo claims management, claims automation shipping, concealed damage freight claims, carmack amendment freight claims, freight claim documentation, freight claim tracking, freight claims management software',
  h1: 'Freight Claims Management: From Damage Report to Carrier Recovery',
  excerpt:
    'How to automate freight claims management from the first damage, loss or shortage report to carrier recovery: shipment matching, evidence checks, carrier rules and deadlines under 49 CFR Part 370, human authorization, carrier follow-up, partial settlements, finance reconciliation and root-cause reporting.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Process Automation',
  datePublished: '2026-12-28',
  dateModified: '2027-01-01',
  readMinutes: 31,
  intro: [
    'A pallet arrives with three crushed cartons. The driver is waiting, so the receiver writes "3 cartons damaged" on the delivery receipt, takes two photos on a phone and moves on. Two days later, customer service hears from the end customer about two more damaged cartons found when the boxes were opened. Transportation has the PRO number. Finance has the invoice. The photos are in someone’s email. Six weeks on, nobody has filed a claim, and the person who knows the most about the shipment is on vacation.',
    'That is how most freight claims stall: not because the case is weak, but because the facts sit in five places and nobody owns the next step. **Freight claims management** is the work of turning those scattered facts into a written claim, getting it to the right carrier in time, following it to a decision and recording the money that comes back. This guide sets out the kind of claims automation shipping teams can rely on: software does the gathering, checking and chasing, while people keep control of what is claimed, what is accepted and what is written off.',
    'It is written for US manufacturers, distributors, wholesalers, shippers and third-party logistics providers, and for the transportation, warehouse, customer service and finance teams who share the job. It covers shipper-side claims for lost, damaged, short or delayed freight, mainly interstate truckload and less-than-truckload moves, with a short section on cargo claims management for ocean and air. It is not legal advice.',
  ],
  keyTakeaways: [
    'A **damage note on a delivery receipt is not a claim.** Federal rules say such notations, standing alone, do not meet the claim filing requirements.',
    'A claim needs three things: **facts that identify the shipment, a statement of liability and a specified or determinable amount.**',
    'The **nine-month filing period** in federal law is a minimum a carrier must allow, not a universal deadline. Your bill of lading or contract may say more.',
    'Automation is strong at **capturing, matching, checking, reminding and reconciling.** Filing, settlement acceptance and write-offs stay with authorized people.',
    'A **compromise offer is not a disallowance** unless the carrier says so in writing with reasons, so track the carrier’s exact wording.',
  ],
  sections: [
    {
      heading: 'What is freight claims management?',
      blocks: [
        {
          type: 'p',
          text: 'Freight claims management is the process a shipper, consignee or logistics provider uses to recover money from a carrier when freight is lost, damaged, short or delayed. It runs from the first report of a problem, through evidence gathering, a written claim, carrier correspondence and settlement, to the moment the recovery is recorded in the books and the case is closed. Cargo claims management is the same job under another name; the phrase is more common for ocean, air and insurance work.',
        },
        {
          type: 'p',
          text: 'For interstate motor carriers and freight forwarders, the rules for handling these claims sit in federal regulations. [49 CFR Part 370](' +
            CFR_370 +
            ') governs "the processing of claims for loss, damage, injury, or delay to property transported or accepted for transportation, in interstate or foreign commerce, by each motor carrier and freight forwarder" subject to that part of the federal code. Shipments outside that scope, such as international ocean or air moves, follow other rules and contracts.',
        },
      ],
      subsections: [
        {
          heading: 'Types of freight claims',
          blocks: [
            {
              type: 'table',
              caption: 'Common freight claim types',
              head: ['Claim type', 'What happened', 'Evidence that usually matters most'],
              rows: [
                ['Loss', 'An entire shipment or package never arrived', 'Bill of lading, tracking history, proof the goods were tendered, the consignee’s statement that nothing arrived'],
                ['Visible damage', 'Damage was seen and noted at delivery', 'The signed delivery receipt with the notation, photos taken at the dock, the invoice'],
                ['Concealed damage', 'Damage found after delivery, when packaging was opened', 'Photos of packaging and contents, the date it was found, an inspection request or report, the clean delivery receipt'],
                ['Shortage', 'Fewer pieces arrived than were shipped', 'Bill of lading piece count, delivery receipt count, packing list, receiving count'],
                ['Delay', 'Freight arrived late and the delay caused a loss', 'Agreed delivery terms, tracking events, the documented cost of the delay'],
              ],
            },
            {
              type: 'p',
              text: 'Concealed damage is the hardest type to recover, because the delivery receipt was signed clean and the carrier will ask whether the damage happened in transit or afterward. Carrier rules and your contract can set their own notice and inspection procedures for it, so the workflow should hold each carrier’s procedure as a reviewed setting rather than a guess.',
            },
          ],
        },
        {
          heading: 'Cargo claims management by road, ocean and air',
          blocks: [
            {
              type: 'p',
              text: 'The steps are alike in every mode, but the clocks are not. A workflow built for trucking will miss an ocean or air deadline, so record the mode and the governing document on every case before any date is calculated:',
            },
            {
              type: 'table',
              caption: 'Time limits by mode (starting points; the contract and route decide)',
              head: ['Mode', 'Typical governing rules', 'Telling the carrier', 'Going to court'],
              rows: [
                [
                  'US interstate truck',
                  'Carmack Amendment and your bill of lading or contract',
                  'A written claim, within a period that cannot be set below 9 months',
                  'A period that cannot be set below 2 years from written disallowance',
                ],
                [
                  'Ocean, to or from US ports',
                  '[Carriage of Goods by Sea Act](' + COGSA + ')',
                  'Written notice by delivery, or within 3 days if the damage is not apparent',
                  'Within 1 year of delivery, or of the date the goods should have been delivered',
                ],
                [
                  'International air',
                  '[Montreal Convention](' + MONTREAL + '), where it applies',
                  'A written complaint within 14 days of receipt for damage, or 21 days of the goods being made available for delay',
                  'Within 2 years of arrival, or of the date the aircraft should have arrived',
                ],
              ],
            },
            {
              type: 'p',
              text: 'A late notice has different effects as well. Under the ocean law it does not by itself stop you suing within the year; under the Montreal Convention a late complaint usually ends the claim. Limits on the amount also differ: the ocean law caps liability at $500 per package unless a higher value was declared in the bill of lading. And a door-to-door move can cross several modes, so the place where the damage happened may decide which rules apply. Send those cases to a claims specialist or maritime counsel. The rest of this guide follows US trucking.',
            },
          ],
        },
        {
          heading: 'Parcel claims run on shorter clocks',
          blocks: [
            {
              type: 'p',
              text: 'If you also ship by parcel, do not apply freight timing to it. Parcel carriers publish their own claim windows, and they can be much shorter than nine months. The US Postal Service, for example, requires claims for damaged or missing contents [no later than 60 days after the mailing date](' +
                USPS_CLAIMS +
                '), and for most domestic services a lost item cannot be claimed until at least 7 or 15 days have passed. So claims automation shipping departments share across parcel and freight needs two dates per case: the earliest day you can file and the last. Read both from the carrier’s current terms, and have a person review them when the terms change.',
            },
          ],
        },
        {
          heading: 'Freight claim vs freight invoice dispute',
          blocks: [
            {
              type: 'p',
              text: 'A freight claim is about the goods: they were lost, damaged, short or late, and you want the carrier to pay for that loss. A freight invoice dispute is about the bill: the carrier charged the wrong rate, a fee that was not owed or the same shipment twice. They use different evidence, different teams and, for overcharges, a different part of the federal rules. Catching billing errors is covered in our guide to [freight invoice audit automation](/blog/freight-invoice-audit-automation). Freight claims are also not the same as claims on your own cargo insurance policy; the broader insurance-side workflow is in [insurance claims intake automation](/blog/insurance-claims-intake-automation).',
            },
          ],
        },
      ],
    },
    {
      heading: 'Why manual freight claims processing fails',
      blocks: [
        {
          type: 'p',
          text: 'Manual freight claims processing rarely fails on the legal argument. It fails on handoffs between the dock, customer service, transportation and finance, and on dates nobody is watching.',
        },
        {
          type: 'table',
          caption: 'Where manual claims break down',
          head: ['Manual problem', 'Operational consequence', 'Automation opportunity'],
          rows: [
            ['Damage reported days later, by phone or email', 'Facts fade; concealed damage is harder to prove', 'One intake form and inbox rule that open a case the same day'],
            ['Proof of delivery not retrieved', 'No record of what was noted at the dock', 'Pull the signed delivery receipt from the carrier or TMS automatically'],
            ['Bill of lading incomplete or missing', 'Piece counts and declared values cannot be checked', 'Retrieve the BOL by shipment ID and flag missing fields'],
            ['No photos or receiving report', 'The carrier asks for evidence that no longer exists', 'Required photo and receiving-report checklist at intake'],
            ['Wrong PRO, PO or shipment reference', 'Claim filed against the wrong shipment or carrier', 'Match references against shipment records before anything is drafted'],
            ['Each person values claims differently', 'Amounts are challenged; recoveries vary for no reason', 'One valuation rule using invoice values and documented quantities'],
            ['Carrier-specific requirements live in people’s heads', 'Claims returned for missing forms or details', 'A reviewed requirements profile for each carrier'],
            ['Filing deadlines tracked on a spreadsheet', 'Claims filed late or not at all', 'Deadline dates calculated per case, with reminders and escalation'],
            ['Carrier replies sit in one person’s inbox', 'Requests for more evidence go unanswered', 'Replies matched to the claim by claim number; follow-up tasks created'],
            ['Payments arrive without a claim reference', 'Recoveries are unmatched or posted to the wrong account', 'Settlement records matched to the claim and handed to finance'],
          ],
        },
      ],
    },
    {
      heading: 'The complete automated freight claims workflow',
      blocks: [
        {
          type: 'p',
          text: 'Good cargo claims management comes down to a clear order of work. The workflow below runs every claim through nine stages. Each one has a clear output, and the stages that involve money or legal positions end with a person, not a machine.',
        },
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: 'Freight claims workflow in nine stages. 1. Detect and capture: incidents from receiving, proof of delivery, customers, the TMS and carrier events open a claim case. 2. Match to the shipment by PRO, bill of lading, PO, carrier and delivery date; unclear matches go to a person. 3. Collect and validate evidence: AI extracts fields from documents and rules check counts, dates and references; missing evidence creates a review task. 4. Check carrier rules and filing dates. 5. Calculate the amount and draft the claim. 6. A claims owner reviews and authorizes filing. 7. Submit through the carrier’s channel and track acknowledgment and requests. 8. Settle and reconcile: full, partial or declined outcomes are decided by people and finance records the recovery. 9. Report by carrier, lane and damage type. The status ladder runs reported, matched, evidence complete, approved, filed, acknowledged, decided and reconciled. A damage notation on a delivery receipt is not a claim.',
          width: 1920,
          height: 3003,
          caption: 'The freight claim process from report to recovery. Automation captures, matches, checks and tracks; people authorize, accept and write off.',
        },
      ],
      subsections: [
        {
          heading: 'Stage 1: Detect and capture the freight incident',
          blocks: [
            {
              type: 'p',
              text: 'Incidents reach a business through many doors. The first job of automation is to make every door open the same kind of case:',
            },
            {
              type: 'list',
              items: [
                '**Warehouse receiving reports** with a damage, shortage or refusal code.',
                '**Delivery receipt exceptions,** such as a notation of damaged or missing pieces on a signed proof of delivery.',
                '**Customer complaints** through email, the customer portal or a support ticket.',
                '**Transportation management system (TMS) events,** such as a shipment marked delivered short or damaged.',
                '**Carrier tracking events** that show an exception, an overage, a shortage or a lost shipment.',
                '**Internal damage reports** from drivers, cross-dock staff or a 3PL warehouse.',
                '**Email attachments and photos** sent to a shared claims address.',
              ],
            },
            {
              type: 'p',
              text: 'Each report creates a claim case with a reference, the reporting source, the date the problem was found and whatever shipment reference came with it. Many of these signals already exist if you track delivery problems; our guide to [shipment exception management automation](/blog/shipment-exception-management-automation) covers detecting them, and this workflow picks up when an exception turns into a potential claim. A [shared inbox workflow](/blog/shared-inbox-automation) can sort claims email from everything else that arrives in the same mailbox.',
            },
          ],
        },
        {
          heading: 'Stage 2: Match the incident to shipment records',
          blocks: [
            {
              type: 'p',
              text: 'A claim against the wrong shipment, or the wrong carrier, is worse than no claim. Before anything is drafted, the workflow matches the case to the shipment using the references it has:',
            },
            {
              type: 'list',
              items: [
                '**PRO number** or carrier tracking number.',
                '**Bill of lading number.**',
                '**Purchase order** and sales order.',
                '**Internal shipment or load ID.**',
                '**Carrier, consignee and delivery date.**',
                '**Invoice number and shipment value,** to confirm what was in the shipment.',
              ],
            },
            {
              type: 'p',
              text: 'Strong references, such as a PRO number that exists in the TMS for the same consignee, can match automatically. Weaker ones, such as a customer name and an approximate date, produce candidates, not a match. **Uncertain matches go to a person to confirm; the workflow never merges them silently.** The same check catches duplicates: when the warehouse and customer service both report the same damaged delivery, the second report is linked to the first case instead of starting a second claim. That matters: when a carrier finds conflicting or overlapping claims on the same shipment, the federal rules require it to notify the claimants and ask each for further substantiation, which slows everything down.',
            },
          ],
        },
        {
          heading: 'Stage 3: Collect and validate claim evidence',
          blocks: [
            {
              type: 'p',
              text: 'Once the shipment is known, the workflow gathers the documents tied to it and asks for the rest. The usual freight claim documentation set is:',
            },
            {
              type: 'table',
              caption: 'Freight claim documentation and what to check',
              head: ['Document', 'Why it matters', 'What the workflow checks'],
              rows: [
                ['Bill of lading', 'Shows what was tendered, piece count, shipper, consignee and any declared value', 'Piece count, references and any released value or declared value field'],
                ['Proof of delivery or delivery receipt', 'Shows what was signed for and any exception noted', 'Signature, date, piece count, damage or shortage notation'],
                ['Commercial invoice', 'Establishes the value of the goods', 'Invoice number, item lines, unit prices, discounts'],
                ['Packing list', 'Shows what each carton or pallet contained', 'Items and quantities match the invoice and the damaged pieces'],
                ['Damage photos', 'Show the condition of packaging and contents', 'Present, dated and linked to the shipment'],
                ['Inspection report', 'Records the carrier’s or an independent inspector’s view of the damage', 'Requested and received when the carrier requires one'],
                ['Receiving report', 'Records the count and condition at the dock', 'Counts and condition match the delivery receipt'],
                ['Freight bill', 'Shows freight charges for the shipment', 'Charges and payment status, where freight charges are part of the claim'],
                ['Carrier correspondence', 'Captures notice given and replies received', 'Linked to the case with dates'],
              ],
            },
            {
              type: 'p',
              text: '[AI data extraction](/products/ai-document-data-intelligence/ai-data-extraction-software) reads these files and fills structured fields: PRO number, piece counts, dates, item lines, unit prices and notations. Then rules compare them. The delivery date on the receipt should match the TMS. The damaged quantity should not exceed what was shipped. The items on the invoice should match the packing list for the damaged cartons. The photo dates should fall after delivery. How far extraction can be trusted depends on the document; our guide to [document extraction accuracy](/blog/document-extraction-accuracy) explains how to measure it. Delivery evidence in particular is covered in [proof of delivery automation](/blog/proof-of-delivery-automation).',
            },
            {
              type: 'callout',
              title: 'Missing or contradictory evidence stops the case',
              text: 'If a required document is missing, a value conflicts or extraction confidence is low, the workflow creates a review task with the specific gap, such as "delivery receipt shows 24 pieces, receiving report shows 22". It does not fill the gap with a guess or move the claim forward without it.',
            },
          ],
        },
        {
          heading: 'Stage 4: Check carrier requirements and filing deadlines',
          blocks: [
            {
              type: 'p',
              text: 'Requirements vary by carrier, by shipment type, by the rules that govern the move and by your contract. The workflow keeps a requirements profile for each carrier, reviewed by a person: the filing channel, required forms and documents, notice procedures for concealed damage, liability limits on file, and the filing window that applies to you. When a profile is missing or out of date, the case is flagged instead of being processed on assumptions.',
            },
            {
              type: 'p',
              text: 'For interstate truck freight, the federal framework is the Carmack Amendment. The Supreme Court notes that Carmack "was first enacted in 1906 as an amendment to the Interstate Commerce Act" and points to [49 U.S.C. 14706(a)](' +
              USC_14706 +
              ') as the provision for motor carriers ([Kawasaki Kisen Kaisha v. Regal-Beloit](' +
              REGAL +
              ')). Several parts of that framework shape the workflow:',
            },
            {
              type: 'list',
              items: [
                '**Liability:** the carrier’s liability is "for the actual loss or injury to the property" caused by the receiving carrier, the delivering carrier or another carrier on the route ([49 U.S.C. 14706(a)](' + USC_14706 + ')).',
                '**Filing period:** a carrier "may not provide by rule, contract, or otherwise, a period of less than 9 months for filing a claim," or less than 2 years to sue, counted from the date the carrier gives written notice that it has disallowed any part of the claim ([49 U.S.C. 14706(e)](' + USC_14706 + ')). **Nine months is the minimum a carrier must allow, not a deadline that applies to every shipment.** The bill of lading or contract sets the actual period.',
                '**Limited liability:** carriers may set rates under which their liability is limited to a value declared by the shipper or agreed in writing, if that value is reasonable ([49 U.S.C. 14706(c)](' + USC_14706 + ')). A released value on the bill of lading can cap the recovery.',
                '**Contracts:** a shipper and carrier can, in writing, "expressly waive any or all rights and remedies" under this part of the law for transportation covered by their contract ([49 U.S.C. 14101(b)](' + USC_14101 + ')). Your transportation agreement may set different rules from the default ones.',
                '**What counts as a claim:** a written communication filed with a proper carrier within the time limits, that identifies the shipment, asserts liability and claims "a specified or determinable amount of money" ([49 CFR 370.3](' + CFR_370 + ')).',
                '**What does not:** notations of shortage or damage on delivery receipts, inspection reports and similar documents, "standing alone," are not a claim ([49 CFR 370.3(c)](' + CFR_370 + ')).',
              ],
            },
            {
              type: 'p',
              text: 'The workflow uses these rules to calculate a deadline date for every case and to send reminders well before it. When the governing terms are unclear, such as a shipment moved under a contract with its own claims clause, or a broker-arranged move where the carrier of record is uncertain, the case goes to a qualified person. AI can find and quote the relevant clause in a contract, with the page reference, but **an AI reading of a contract is not a legal opinion,** and the deadline it suggests is reviewed before anyone relies on it.',
            },
          ],
        },
        {
          heading: 'Stage 5: Calculate and prepare the claim',
          blocks: [
            {
              type: 'p',
              text: 'A claim must name an amount. The federal rules say a carrier should not voluntarily pay a claim filed for an uncertain amount, such as "$100 more or less," until a claim for a specified or determinable amount is filed ([49 CFR 370.3(d)](' +
              CFR_370 +
              ')). The workflow builds the amount from documents, not estimates:',
            },
            {
              type: 'list',
              items: [
                '**Quantity affected,** from the delivery receipt, receiving report and inspection.',
                '**Value per unit,** from the commercial invoice, net of trade discounts or allowances.',
                '**Freight charges** on the affected goods, where your terms allow them to be claimed.',
                '**Released or declared values** on the bill of lading, and any contractual limit, which can cap the amount.',
                '**Salvage,** where damaged goods still have value and the carrier takes or disposes of them.',
              ],
            },
            {
              type: 'p',
              text: 'The supporting documents follow the federal list. When needed for the carrier’s investigation, a claim is supported by "the bill of lading, evidence of the freight charges, if any," and the invoice or a certified copy, or a certification of prices or values. Where goods were not invoiced to the consignee or the invoice shows no value, the carrier asks the claimant to establish destination value; and for the loss of an entire package or shipment, it can require a certified statement that the goods were not received from any other source ([49 CFR 370.7](' +
              CFR_370 +
              ')). The workflow assembles the draft claim, attaches the evidence and checks that every required field and document for that carrier is present. It does not decide whether the carrier is legally liable.',
            },
          ],
        },
        {
          heading: 'Stage 6: Human review and claim authorization',
          blocks: [
            {
              type: 'p',
              text: 'Filing a claim is a statement your business makes to a carrier, so a person authorizes it. The review checks:',
            },
            {
              type: 'list',
              items: [
                '**Evidence:** the documents support the facts in the claim.',
                '**Amount:** the calculation, values and any limits are correct.',
                '**Exceptions:** every flag raised in earlier stages has been resolved or accepted with a reason.',
                '**Authorization:** the person filing has the authority for that amount and that carrier.',
                '**Escalation:** high-value claims, claims against strategic carriers and unusual cases go to a senior approver.',
              ],
            },
            {
              type: 'p',
              text: 'Some businesses approve a narrow automatic filing policy, for example low-value parcel claims with complete evidence through a carrier’s own portal. That is a decision for the business to make explicitly, in writing, with limits and a sample review. Without it, every claim waits for a person.',
            },
          ],
        },
        {
          heading: 'Stage 7: Carrier submission and communication tracking',
          blocks: [
            {
              type: 'p',
              text: 'An approved claim goes through the channel the carrier supports: a claims portal, an API, email or EDI. Carriers differ, and many support only one or two of these, so the requirements profile records which channel to use. Whatever the channel, the workflow records:',
            },
            {
              type: 'list',
              items: [
                '**Submission date and time,** and what was sent.',
                '**Submission confirmation** from the portal, API or mail system.',
                '**The carrier’s claim number,** once assigned.',
                '**The carrier’s acknowledgment.** Federal rules require a carrier to acknowledge a proper claim in writing within 30 days of receipt, unless it has paid or declined the claim in that time, and to say what additional evidence it needs ([49 CFR 370.5](' + CFR_370 + ')).',
                '**Requests for more evidence,** each turned into a task with an owner and a due date.',
                '**Follow-up dates,** calculated from the filing date and the carrier’s last reply.',
                '**The carrier’s decision,** with its exact wording.',
              ],
            },
            {
              type: 'p',
              text: 'Carrier replies are matched to the claim by claim number, PRO number or your reference, and a missing acknowledgment after 30 days triggers a follow-up.',
            },
          ],
        },
        {
          heading: 'Stage 8: Settlement, rejection and recovery reconciliation',
          blocks: [
            {
              type: 'p',
              text: 'Federal rules require the carrier to "pay, decline, or make a firm compromise settlement offer in writing" within 120 days of receiving the claim, and if it cannot, to send a written status update at that point and every 60 days after while the claim is pending ([49 CFR 370.9](' +
              CFR_370 +
              ')). Here is how the dates fall for a claim the carrier receives on March 1, 2027:',
            },
            {
              type: 'table',
              caption: 'Example claim calendar under 49 CFR Part 370 (claim received March 1, 2027)',
              head: ['Date', 'What is due from the carrier', 'What the workflow does if it is missing'],
              rows: [
                ['March 31 (day 30)', 'Written acknowledgment, unless the claim is already paid or declined', 'Sends proof of filing and asks for the claim number'],
                ['June 29 (day 120)', 'Payment, a written refusal, a firm written offer or a status update', 'Escalates to the case owner with the full history'],
                ['August 28 (60 days later)', 'Another status update, and one every 60 days while the claim is open', 'Asks the case owner whether to press, negotiate or get legal advice'],
              ],
            },
            {
              type: 'p',
              text: 'These are the carrier’s dates, not yours. Your own filing deadline comes from the bill of lading or contract and is tracked separately. The workflow then routes each outcome:',
            },
            {
              type: 'table',
              caption: 'Claim outcomes and what happens next',
              head: ['Outcome', 'What the workflow does', 'Who decides'],
              rows: [
                ['Paid in full', 'Records the amount, matches the payment and closes the case after finance posts it', 'Finance confirms posting'],
                ['Partial or compromise offer', 'Shows the offer next to the claimed amount and the reasons given', 'An authorized person accepts, counters or disputes'],
                ['Declined', 'Records the reasons and the date of the written notice', 'A person decides whether to appeal, refile with more evidence or close'],
                ['More evidence requested', 'Creates a task and a new follow-up date', 'The case owner gathers and sends it'],
                ['Disputed amount', 'Keeps the claim open with the disputed part separated', 'An authorized person negotiates'],
                ['No reply', 'Escalates at 30 days without acknowledgment and at 120 days without a decision', 'The case owner follows up'],
              ],
            },
            {
              type: 'p',
              text: 'Two details matter for the record. First, **a settlement offer is never accepted automatically,** because accepting it may close the rest of the claim. Second, under federal law **an offer of compromise does not count as a disallowance** of any part of the claim unless the carrier informs the claimant in writing that the part is disallowed and gives reasons ([49 U.S.C. 14706(e)](' +
              USC_14706 +
              ')). Since the period for a lawsuit runs from a written disallowance, the workflow stores the carrier’s exact wording and flags any letter that might be one for review.',
            },
            {
              type: 'p',
              text: 'When a recovery is approved, the payment or carrier credit is matched to the claim and handed to finance through the normal approval route, so the claims receivable, any customer credit already issued and the write-off of any unrecovered amount are posted by the people authorized to post them. The matching method is the same one used for any [data reconciliation between systems](/blog/data-reconciliation-between-systems). If you refunded or replaced goods for your customer before the carrier paid, link that refund to the claim; [customer refund automation](/blog/customer-refund-automation) covers the customer side.',
            },
          ],
        },
        {
          heading: 'Stage 9: Reporting and continuous improvement',
          blocks: [
            {
              type: 'p',
              text: 'Every closed claim adds to a record that shows where freight goes wrong. Useful views include:',
            },
            {
              type: 'list',
              items: [
                '**Claims by carrier,** by count and value.',
                '**Claims by lane,** origin and destination.',
                '**Damage categories:** crushed, punctured, wet, shifted load, missing pieces.',
                '**Lost versus damaged versus short** shipments.',
                '**Filing timeliness** and average resolution time.',
                '**Evidence completeness** at first submission.',
                '**Recovery amounts** and the gap to the claimed amount.',
                '**Rejection reasons,** grouped.',
                '**Open claim aging.**',
              ],
            },
            {
              type: 'p',
              text: 'These views feed carrier performance reviews and practical fixes: packaging changes on a lane with repeat crush damage, a different carrier for fragile items, or receiving training where concealed damage is often found late. The reporting layer itself can be automated the same way as any other operational report; our guide on [how to automate business reporting](/blog/how-to-automate-business-reporting) explains the setup.',
            },
          ],
        },
      ],
    },
    {
      heading: 'AI vs rules-based automation in freight claims',
      blocks: [
        {
          type: 'p',
          text: 'The claims automation shipping departments need is mostly rules, with AI in a few places. Not every step needs AI, and some steps should not use it. A reliable freight claims system uses AI to read and draft, rules to check and calculate, and people to decide.',
        },
        {
          type: 'table',
          caption: 'Which technology fits each task',
          head: ['Workflow task', 'Suitable technology', 'Human control'],
          rows: [
            ['Extracting information from documents', 'OCR and AI document extraction', 'Review low-confidence results'],
            ['Matching shipment references', 'Deterministic matching and validation', 'Resolve ambiguous matches'],
            ['Detecting missing evidence', 'Rules-based validation', 'Resolve exceptions'],
            ['Reading carrier requirements and contract clauses', 'Document intelligence with source references', 'Verify legal or contractual interpretation'],
            ['Drafting claim narratives and cover letters', 'Generative AI', 'Approve final wording'],
            ['Monitoring deadlines', 'Deterministic rules and scheduling', 'Handle uncertain requirements'],
            ['Claim submission', 'Workflow integration with the carrier’s channel', 'Authorize submission'],
            ['Classifying carrier replies', 'AI classification with confidence scores', 'Check anything that may be a disallowance'],
            ['Settlement review', 'Rules and financial reconciliation', 'Approve acceptance, adjustments and write-offs'],
          ],
        },
        {
          type: 'p',
          text: 'Letting a generative AI agent run the whole process is tempting and risky. A model can misread a piece count, invent a missing date or treat a compromise offer as final, and in a claim those errors cost money or rights. Deterministic rules give the same answer every time and can be audited; AI handles the messy inputs those rules cannot read. Our [AI workflow automation](/services/ai-workflow-automation) work follows that split: AI steps inside a controlled workflow, with confidence thresholds and human review.',
        },
      ],
    },
    {
      heading: 'Systems and integrations for freight claims processing',
      blocks: [
        {
          type: 'p',
          text: 'Cargo claims management touches most of the systems a shipper runs. The workflow does not replace them; it reads from them and writes back only what it is allowed to. Most of the shipment facts a claim needs, such as the carrier, the agreed rate and the pickup details, were first recorded when the load was tendered, which is why a clean [load tender workflow](/blog/load-tender-management-automation) makes claims easier later.',
        },
        {
          type: 'table',
          caption: 'Systems involved and what each provides',
          head: ['System', 'What it provides', 'What the workflow writes back'],
          rows: [
            ['TMS', 'Shipments, PRO and BOL numbers, carriers, tracking events, proof of delivery', 'Claim status and claim number on the shipment, where supported'],
            ['ERP', 'Sales orders, invoices, item values, customer accounts', 'Claims receivable entries through the authorized finance process'],
            ['WMS', 'Receiving reports, counts, damage codes, photos', 'A link from the receipt to the claim case'],
            ['CRM or help desk', 'Customer complaints and tickets', 'Claim reference and status on the ticket'],
            ['Accounts payable and receivable', 'Freight bills, payments, carrier credits', 'Matched recoveries for posting'],
            ['Document management', 'Bills of lading, invoices, inspection reports, contracts', 'The assembled claim file'],
            ['Email', 'Incident reports, carrier correspondence', 'Sent claims and follow-ups, logged to the case'],
            ['Carrier portals and APIs', 'Claim forms, claim numbers, status, decisions', 'Submitted claims, where the carrier supports it'],
          ],
        },
        {
          type: 'p',
          text: 'Four controls keep it reliable:',
        },
        {
          type: 'list',
          items: [
            '**One shipment key.** Every case stores the internal shipment ID alongside the PRO, BOL and PO numbers, so records in different systems stay linked even when one reference changes.',
            '**An audit log.** Every extraction, match, edit, approval, submission and decision is recorded with the user or process and the time.',
            '**Error handling.** Failed portal submissions, rejected API calls and bounced emails create tasks instead of disappearing.',
            '**Integration monitoring.** Someone is alerted when a connection stops sending data; see [AI automation monitoring](/blog/ai-automation-monitoring) for what to watch.',
          ],
        },
        {
          type: 'p',
          text: 'Not every carrier offers an API or EDI for claims, and not every TMS exposes proof of delivery images. Where a system has no usable connection, the workflow falls back to email or a person uploading the file, and the gap is visible rather than hidden. Connecting these systems with matching, sync rules and error logs is the core of our [data and integration services](/services/data-and-integration).',
        },
      ],
    },
    {
      heading: 'Illustrative example: automating a damaged freight claim',
      blocks: [
        {
          type: 'p',
          text: 'This example is fictional. Northfield Supply, Carver Housewares and Ridgeline Freight are invented names, and the numbers are for illustration only.',
        },
        {
          type: 'figure',
          src: `${IMG}/example-1920.webp`,
          srcSet: srcSet('example'),
          alt: 'Illustrative freight claim for a fictional distributor. Northfield Supply receives 24 cartons from Carver Housewares on a Ridgeline Freight LTL shipment. The receiver notes 3 crushed cartons on the delivery receipt and uploads photos, which opens a claim case. The workflow matches the PRO number to the shipment in the TMS and links a customer service ticket for 2 more cartons found damaged the next day as concealed damage. The evidence check finds the bill of lading, signed delivery receipt, invoice and photos, and requests an inspection for the concealed cartons. The draft claim is 5 cartons at 310 dollars each, 1,550 dollars. The transportation manager approves it and it is filed through the carrier portal. The carrier acknowledges within 30 days and asks for the inspection report. The carrier offers 1,240 dollars, disputing one concealed carton. The manager accepts the offer, finance matches the payment and writes off 310 dollars with a reason, and the lane is flagged for a packaging review after repeat crush damage.',
          width: 1920,
          height: 2463,
          caption: 'Illustrative example. One case from the dock to the general ledger, with a person at each decision.',
        },
        {
          type: 'table',
          caption: 'How the fictional Northfield Supply claim moves through the workflow',
          head: ['Stage', 'What happens', 'Who acts'],
          rows: [
            ['Capture', 'Receiving logs 3 of 24 cartons crushed, notes it on the delivery receipt and uploads photos; a claim case opens', 'Receiver; automation'],
            ['Match', 'The PRO number matches the Ridgeline Freight shipment in the TMS; a customer service ticket about 2 more damaged cartons, found the next day, is linked to the same case', 'Automation; a person confirms the link'],
            ['Evidence', 'Bill of lading, signed delivery receipt, invoice, packing list and photos found; inspection of the 2 concealed cartons requested', 'Automation; warehouse lead'],
            ['Requirements', 'Carrier profile shows portal filing and the filing period in the transportation agreement; deadline set with reminders', 'Rules; profile reviewed earlier by the transportation manager'],
            ['Draft', '5 cartons at $310 invoice value, $1,550; no released value on the bill of lading', 'Automation'],
            ['Authorize', 'Transportation manager checks evidence and amount and approves filing', 'Transportation manager'],
            ['Submit and track', 'Filed through the carrier portal; acknowledgment received with a request for the inspection report, which is sent', 'Automation; case owner'],
            ['Decide', 'Carrier offers $1,240 and disputes one concealed carton; the manager accepts after review', 'Transportation manager'],
            ['Reconcile', 'Payment matched to the claim; finance posts $1,240 and writes off $310 with the reason recorded', 'Finance'],
            ['Report', 'Third crush claim on this lane this quarter; packaging review opened with the supplier', 'Operations'],
          ],
        },
      ],
    },
    {
      heading: 'KPIs for freight claims automation',
      blocks: [
        {
          type: 'p',
          text: 'Any claims automation shipping managers approve should come with a before-and-after comparison. Measure the current process first, so the change can be judged on your own numbers rather than vendor claims. These are the metrics that tell you whether the process works:',
        },
        {
          type: 'table',
          caption: 'Freight claims metrics and how to calculate them',
          head: ['Metric', 'How to calculate it', 'What it tells you'],
          rows: [
            ['Claim filing timeliness', 'Claims filed before their deadline ÷ claims filed', 'Whether deadlines are being protected'],
            ['Evidence completeness rate', 'Claims with every required document at first submission ÷ claims submitted', 'How often carriers have to ask for more'],
            ['Average claim preparation time', 'Average days from case opened to claim filed', 'How quickly evidence is gathered and approved'],
            ['Average time to carrier acknowledgment', 'Average days from filing to written acknowledgment', 'Carrier responsiveness, by carrier'],
            ['Average claim resolution time', 'Average days from filing to final decision', 'Overall speed, by carrier and claim type'],
            ['Recovery rate', 'Amount recovered ÷ amount claimed, for closed claims', 'How much of the claimed value comes back'],
            ['Rejection rate', 'Claims declined ÷ claims decided', 'Where evidence or eligibility is weak'],
            ['Open claim aging', 'Open claims grouped by days since filing', 'Where follow-up is overdue'],
            ['Settlement reconciliation accuracy', 'Recoveries matched to the right claim and account ÷ recoveries received', 'Whether finance records match the claims record'],
          ],
        },
      ],
    },
    {
      heading: 'How to implement freight claims management automation',
      blocks: [
        {
          type: 'p',
          text: 'Start small. The claims automation shipping teams trust is usually the kind they could check by hand in the first month. One claim type, one business unit or one group of carriers is enough to test the data, the rules and the approvals before every claim depends on them.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Map the existing claims process,** including who reports, who files, who follows up and who posts recoveries. Our guide on [how to automate a business process](/blog/how-to-automate-a-business-process) sets out the method.',
            '**Identify incident sources and shipment systems:** receiving, proof of delivery, customer service, the TMS, the ERP and carrier portals.',
            '**Standardize claim data and evidence requirements:** one case record, one damage category list, one checklist per claim type.',
            '**Configure carrier-specific rules,** each reviewed by a person: channels, forms, filing periods, concealed damage procedures and limits.',
            '**Automate incident intake and evidence collection,** so every report opens a case and documents are gathered by shipment ID.',
            '**Introduce validation and approval checkpoints,** with clear thresholds for escalation.',
            '**Connect submission and status tracking** where carriers support it, and use email elsewhere.',
            '**Implement settlement reconciliation** with finance, including partial recoveries and write-offs.',
            '**Monitor performance and improve exception handling,** using the KPIs above and the [data quality checks](/blog/automated-data-quality-monitoring) that keep shipment references clean.',
          ],
        },
      ],
    },
    {
      heading: 'When should a business automate freight claims management?',
      blocks: [
        {
          type: 'p',
          text: 'Automating cargo claims management tends to pay off when several of these are true:',
        },
        {
          type: 'list',
          items: [
            'Claims arrive often enough that someone spends part of every week on them.',
            'Evidence is gathered by hand from email, photos and several systems for each claim.',
            'Follow-ups and carrier requests are missed.',
            'Shipment information is split between a TMS, an ERP, a WMS and spreadsheets.',
            'Nobody can say quickly how many claims are open, with which carriers, for how much.',
            'Recoveries take a long time to match and post.',
            'Freight moves on many carriers or from several locations.',
          ],
        },
        {
          type: 'p',
          text: 'A small business with a handful of claims a year, one carrier and one person who handles them well may be better served by a written checklist, a shared folder per claim and calendar reminders for deadlines. Automation earns its keep when volume, carriers or handoffs grow beyond what one person can track. If you run a logistics business yourself, our page on [AI logistics automation](/products/industry-specific-ai-automation/ai-logistics-automation) covers the wider operational picture.',
        },
      ],
    },
    {
      heading: 'Claims software, a connected workflow or an outside service?',
      blocks: [
        {
          type: 'p',
          text: 'Products sold for cargo claims management fall into a few groups, and each suits a different kind of shipper. Many comparison lists are written by a company that appears in them, so start from your own volume and systems:',
        },
        {
          type: 'table',
          caption: 'Ways to run freight and cargo claims',
          head: ['Option', 'Good fit when', 'Ask before you commit'],
          rows: [
            ['Claims module in your TMS', 'Nearly all your freight is already in that TMS', 'Can it take in photos, customer tickets and warehouse counts from other systems?'],
            ['Dedicated claims software', 'Claims are somebody’s full-time job and you use many carriers', 'Which of your carriers can it file with directly, and can you export every case?'],
            ['Outside claims service', 'You have claims to recover but nobody to run them', 'Is the fee fixed or a share of recoveries, and who approves a settlement?'],
            ['Workflow across your own systems', 'The facts sit in email, a TMS, an ERP and a help desk that do not talk to each other', 'Who will maintain the carrier rules and the connections?'],
            ['Checklist and calendar', 'You file a handful of claims a year', 'Who covers when that person is away?'],
          ],
        },
        {
          type: 'p',
          text: 'Whichever you choose, test it with three old claims before you sign: one paid in full, one settled for less and one refused. If the tool cannot show why each ended as it did, it will not help you win the next one.',
        },
      ],
    },
    {
      heading: 'How Clickmasters can help',
      blocks: [
        {
          type: 'p',
          text: 'Clickmasters builds workflow automation around the systems you already run. We are not a claims software vendor, we do not file claims on your behalf and we do not give legal advice. Founded in 2022, we have delivered more than 1,000 automation projects across many industries; that experience is not specific to freight claims.',
        },
        {
          type: 'list',
          items: [
            '**[Business process automation](/services/business-process-automation):** we map your claims process with the people who run it and agree one version to automate, with stages, owners, approvals, deadlines and exception queues.',
            '**[AI workflow automation](/services/ai-workflow-automation):** document extraction, reply classification and claim drafting inside that workflow, with confidence thresholds and human review.',
            '**[Data and integration](/services/data-and-integration):** connecting the TMS, ERP, WMS, help desk, document storage, email and carrier channels you already use, with matching, sync rules and error logs. We connect around your existing systems; we do not implement or replace them.',
          ],
        },
        {
          type: 'callout',
          title: 'Start with one claim type',
          text: 'A [free automation audit](/free-automation-audit) is a 30-minute call about one workflow. We look at how your freight claims move today, where they stall and whether automation is worth it for your volume. There is no obligation.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is freight claims management automation?',
      answer:
        'It is the use of workflow software, integrations and AI to run the freight claim process: opening a case when damage, loss or shortage is reported, matching it to the shipment, gathering and checking evidence, tracking deadlines, preparing the claim, recording carrier replies and reconciling recoveries. People still authorize filing and accept settlements.',
    },
    {
      question: 'Is cargo claims management the same as freight claims management?',
      answer:
        'Largely, yes. Both mean recovering money when goods are lost, damaged, short or late. Freight claim is the usual term in US trucking, while cargo claim is common in ocean and air transport and in insurance. What changes is the governing law: notice periods, time limits and liability caps differ by mode, so each case should record which rules apply.',
    },
    {
      question: 'How can AI help process freight damage claims?',
      answer:
        'AI reads bills of lading, delivery receipts, invoices and carrier emails and turns them into structured fields, classifies carrier replies and drafts claim letters. Rules then check counts, dates, references and amounts. Low-confidence results, contradictions and anything with legal or financial weight go to a person.',
    },
    {
      question: 'What documents are needed for a freight damage claim?',
      answer:
        'Usually the bill of lading, the signed delivery receipt or proof of delivery, the commercial invoice, the packing list, damage photos, the receiving report, any inspection report, the freight bill when freight charges are claimed, and carrier correspondence. Federal rules list the bill of lading, evidence of freight charges and the invoice as supporting documents when needed for the investigation.',
    },
    {
      question: 'How long do you have to file a freight claim?',
      answer:
        'It depends on the bill of lading or your contract. For interstate motor carriers covered by 49 U.S.C. 14706, the carrier may not allow less than nine months to file a claim, or less than two years to sue after a written disallowance. Contracts can change the terms, and other modes follow other rules, so check the governing documents for each shipment.',
    },
    {
      question: 'What is concealed damage in freight?',
      answer:
        'It is damage that was not visible at delivery and was found later, when the packaging was opened, so the delivery receipt was signed clean. These claims need prompt notice, photos of packaging and contents, the date the damage was found and often an inspection, and each carrier’s procedure should be checked.',
    },
    {
      question: 'What is the Carmack Amendment?',
      answer:
        'It is the federal law on carrier liability for goods moved under a bill of lading, first enacted in 1906 as an amendment to the Interstate Commerce Act. For motor carriers, the matching provision is 49 U.S.C. 14706, which makes carriers liable for the actual loss or injury to the property and sets minimum periods for filing claims and lawsuits.',
    },
    {
      question: 'How do businesses track freight claims with multiple carriers?',
      answer:
        'With one claims register that stores each case against the internal shipment ID, the carrier and the carrier’s claim number, plus a requirements profile for each carrier. Deadlines, acknowledgments, evidence requests and decisions are tracked per case, and reports group open claims by carrier and age.',
    },
    {
      question: 'Can freight claims processing be integrated with a TMS or ERP?',
      answer:
        'Usually, yes. A workflow can read shipments, PRO and bill of lading numbers and delivery records from the TMS, invoices and item values from the ERP, and receiving reports from the WMS, then write claim status back where those systems allow it. The exact options depend on each system’s API or export features.',
    },
    {
      question: 'How can businesses prevent missed freight claim deadlines?',
      answer:
        'Open a case the day a problem is found, calculate the filing deadline for each case from the governing bill of lading or contract, and send reminders and escalations well before it. Track the 30-day acknowledgment and 120-day decision points as well, and have a person confirm any deadline where the terms are unclear.',
    },
    {
      question: 'Can AI automatically submit freight claims?',
      answer:
        'It can, through carrier portals, APIs or email where carriers support them, but submission should be authorized by a person unless the business has approved a narrow automatic policy in writing, such as low-value claims with complete evidence. Settlement offers should never be accepted automatically.',
    },
    {
      question: 'What is the difference between a freight claim and a freight invoice dispute?',
      answer:
        'A freight claim asks the carrier to pay for goods that were lost, damaged, short or delayed. A freight invoice dispute challenges the carrier’s bill, such as a wrong rate, an unearned fee or a duplicate charge. They use different evidence and processes, and overcharge claims fall under different federal rules.',
    },
  ],
  related: [
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/blog/shipment-exception-management-automation', label: 'Shipment exception management automation' },
    { href: '/blog/proof-of-delivery-automation', label: 'Proof of delivery automation' },
    { href: '/blog/freight-invoice-audit-automation', label: 'Freight invoice audit automation' },
  ],
  sources: [
    { label: '49 U.S.C. 14706: Liability of carriers under receipts and bills of lading (Cornell LII)', url: USC_14706, checked: '2026-12-28' },
    { label: '49 U.S.C. 14101: Providing transportation and service (Cornell LII)', url: USC_14101, checked: '2026-12-28' },
    { label: '49 CFR Part 370: Principles and practices for the investigation and voluntary disposition of loss and damage claims (eCFR)', url: CFR_370, checked: '2026-12-28' },
    { label: 'Kawasaki Kisen Kaisha Ltd. v. Regal-Beloit Corp., Nos. 08-1553 and 08-1554, decided June 21, 2010 (Cornell LII)', url: REGAL, checked: '2026-12-28' },
    { label: 'Carriage of Goods by Sea Act, note to 46 U.S.C. 30701 (Cornell LII)', url: COGSA, checked: '2027-01-01' },
    { label: 'Montreal Convention, Articles 31 and 35 (text reproduced by CargoClaims.aero)', url: MONTREAL, checked: '2027-01-01' },
    { label: 'USPS: File a claim (domestic filing periods)', url: USPS_CLAIMS, checked: '2027-01-01' },
  ],
};
