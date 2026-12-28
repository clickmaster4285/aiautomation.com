// content/blog/load-tender-management-automation.ts
// Research, keyword ownership and sources: content/seo-content/blog-load-tender-management-automation-seo/
// (README report and score, 02 competitors and SERP, 03 keywords with autocomplete data, 06 evidence, 10 images).
// Primary keyword: "load tender management automation" (brief's candidate; Google autocomplete returns no suggestions for
// it or for any "automated/automation" tendering phrasing, so it is chosen for intent match, not measured demand).
// Demand-backed secondary terms from Google and DuckDuckGo autocomplete (28 Dec 2026): load tender, load tendering,
// load tender meaning, what is load tender, load tender edi, load tender rejection rate, tender acceptance, primary tender
// acceptance, first tender acceptance, tender rejection, edi 204, edi 990, edi 990 vs 997, routing guide, routing guide
// compliance, freight tender management. No volume, KD or CPC available (none stated).
// Keyword round 2 (28 Dec 2026, own autocomplete research): added load tender vs bill of lading (H3 + FAQ, 49 U.S.C.
// 14706(a) and X12 211), load tender request, load tender example/template, routing guide example and depth, tender
// acceptance period, tender lead time, EDI 204 vs 214 (211/214 rows), spot vs contract freight (H3), tender acceptance
// and rejection rate interpretation (no benchmarks), routing guide FAQ.
// Scope: operational execution of a load tender after a shipment is ready for a carrier. Not carrier onboarding,
// annual procurement or RFPs, spot rate sourcing, invoice audit (/blog/freight-invoice-audit-automation), tracking after
// pickup (/blog/shipment-exception-management-automation) or claims (/blog/freight-claims-management-automation).
// EDI facts only from the X12 transaction set list (x12.org) and Stedi's X12 reference pages, read 28 Dec 2026:
// 204 = Motor Carrier Load Tender (truckload), 990 = Response to a Load Tender, 997/999 = syntax acknowledgments that
// "do not cover the semantic meaning". Trading partner implementation guides govern details.
// Positioning matches the AI logistics product page: people approve the routing guide, the selection policy, spot
// escalation and overrides; automation applies the approved policy and never makes uncontrolled award decisions.
// No statistics, benchmarks, vendor figures, Clickmasters clients or results. The Harborline Distribution example and
// every number in it are fictional and labeled. No links in FAQ answers.
import type { BlogArticle } from './types';

const X12_SETS = 'https://x12.org/products/transaction-sets';
const STEDI_990 = 'https://www.stedi.com/edi/x12/transaction-set/990';
const STEDI_B1 = 'https://www.stedi.com/edi/x12/segment/B1';
const STEDI_558 = 'https://www.stedi.com/edi/x12/element/558';
const STEDI_1658 = 'https://www.stedi.com/edi/x12/element/1658';
const STEDI_353 = 'https://www.stedi.com/edi/x12/element/353';
const STEDI_B2A = 'https://www.stedi.com/edi/x12/segment/B2A';
const USC_14706 = 'https://www.law.cornell.edu/uscode/text/49/14706';

const IMG = '/images/blog/load-tender-management-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const loadTenderManagementAutomation: BlogArticle = {
  slug: 'load-tender-management-automation',
  title: 'Load Tender Management Automation | Clickmasters',
  metaDescription:
    'Load tender management automation: check shipments, apply your routing guide, send EDI 204 tenders, track 990 replies and timeouts, confirm the carrier.',
  keywords:
    'load tender management automation, load tender, load tendering, automated freight tendering, load tender workflow, tender acceptance, first tender acceptance, tender rejection, tender waterfall, EDI 204 and EDI 990, EDI 990 vs 997, routing guide compliance, freight tender management, automated carrier assignment, load tender vs bill of lading, load tender example, tender acceptance rate, tender rejection rate, routing guide example, edi 204 vs 214, spot vs contract freight',
  h1: 'Load Tender Management Automation: From Release to Carrier Acceptance',
  excerpt:
    'How to automate load tender management from a released shipment to a confirmed carrier: readiness checks, routing guide versions, auditable carrier selection, EDI 204 tenders and 990 responses, acceptance windows and timeouts, the tender waterfall, duplicate acceptance controls, and changes after acceptance.',
  ogImage: `${IMG}/og.webp`,
  category: 'AI Workflow Automation',
  datePublished: '2026-12-28',
  dateModified: '2026-12-28',
  readMinutes: 27,
  intro: [
    'Without load tender management automation, a routine load can go like this. A truckload is released at 9:40 on a Tuesday morning and has to be picked up by 3:00 the next afternoon. The planner emails the primary carrier on the lane, then gets pulled into a call. At 1:15 a reply arrives in a different inbox saying no trucks are available. Nobody sees it until 4:00. The second carrier on the routing guide is called the next morning, voicemail. The load is finally covered at a spot rate, late in the day, and when the transportation manager asks why the contracted carriers were skipped, there is no record that shows who was offered the load, when, or what they said.',
    'None of that is unusual. Load tenders often go out by email or phone, replies arrive through EDI, portals, email and calls, routing guides live in a spreadsheet away from the shipment data, and the person chasing confirmations is also doing five other jobs. **Load tender management automation** turns that into a structured process: every shipment is checked before it is offered, carriers are chosen by rules your team approved, every offer and reply is recorded, timeouts move the load forward on schedule, and nothing is marked as covered until a carrier has actually accepted the current version of the shipment.',
    'This guide is for US shippers, manufacturers, distributors, freight brokers and third-party logistics providers (3PLs), and for the transportation managers, logistics coordinators and operations leaders who run tendering every day. It covers the full tender lifecycle in ten stages, the EDI messages involved, the choice between sequential and parallel tendering, where AI fits and where it should not, and how to measure the result.',
  ],
  keyTakeaways: [
    'A **load tender is an offer,** not a booking. A shipment is assigned only when a carrier accepts the current version of the load.',
    'In X12 EDI, the **204 is the motor carrier load tender and the 990 is the response.** A 997 or 999 only says the message was received and its syntax checked; it is **not commercial acceptance.**',
    'A **timeout is not a rejection.** Record it as its own outcome, because the carrier may still answer and the two mean different things for performance and compliance.',
    'Parallel tendering is fast but needs **one atomic award step,** so two carriers can never both be treated as the assigned carrier.',
    'People approve the routing guide, the selection policy, spot escalation and overrides. **Automation applies the approved policy** and records why each carrier was chosen.',
  ],
  sections: [
    {
      heading: 'What is load tender management?',
      blocks: [
        {
          type: 'p',
          text: 'A **load tender** is an offer to a carrier to move a specific shipment under defined conditions: pickup and delivery locations and times, equipment, commodity, weight, special instructions and the agreed rate or rate reference. **Load tendering** is the act of sending that offer and getting a response. The carrier accepts, declines or, where your process allows it, proposes different terms.',
        },
        {
          type: 'p',
          text: 'In trucking, you will also hear it called a **load tender request** or a carrier load tender: the shipper or broker is asking the carrier to commit a truck. In logistics generally, "tendering freight" can mean the same thing, which is why the word causes confusion (more on that below).',
        },
        {
          type: 'p',
          text: '**Load tender management** is the work around those offers: deciding which carrier gets the tender first, sending it through the right channel, watching for a reply, moving to the next carrier when the answer is no or never comes, handling changes, and recording the final assignment. It is the execution step between "this shipment is ready" and "this carrier has committed to move it."',
        },
        {
          type: 'p',
          text: 'In everyday use, "tender" means two different things. In procurement, a tender is a bid event, such as an annual request for proposal (RFP) where carriers quote on lanes. In transportation execution, a tender is a single load offered to a single carrier. This article is about the second meaning.',
        },
      ],
      subsections: [
        {
          heading: 'Load tendering vs carrier onboarding, procurement, spot bidding, booking and tracking',
          blocks: [
            {
              type: 'p',
              text: 'Tendering sits in the middle of a chain of related processes. Keeping them apart makes it clear what a tender workflow should own and what it should only read from:',
            },
            {
              type: 'table',
              caption: 'Where load tendering fits in transportation operations',
              head: ['Process', 'What it decides', 'Relationship to load tendering'],
              rows: [
                ['Carrier onboarding and qualification', 'Which carriers you may use, based on authority, insurance, agreements and compliance', 'Supplies the list of eligible carriers; tendering should never offer a load to a carrier that is not approved'],
                ['Freight procurement (RFPs and contracts)', 'Lane awards, contracted rates and routing guide positions for a period', 'Produces the routing guide and rates that tendering applies'],
                ['Spot bidding or spot quoting', 'A one-off price for a load, usually when contracted capacity is not available', 'An escalation path when the routing guide is exhausted; the winning quote still becomes a tender'],
                ['Load tendering', 'Which carrier is offered this load, in what order, and whether it accepted', 'The execution step this article covers'],
                ['Freight booking and dispatch', 'Pickup appointments, driver and equipment, the bill of lading', 'Starts after acceptance, using the confirmed assignment'],
                ['Shipment tracking', 'Where the freight is and whether it is on time', 'Starts after pickup; status messages are a different EDI transaction'],
              ],
            },
            {
              type: 'p',
              text: 'If you need to qualify carriers before they ever see a tender, the discipline is the same one we describe in [vendor onboarding automation](/blog/vendor-onboarding-automation): documented checks, an approved status and a record of who approved it. Tracking after pickup and the exceptions that follow belong to [shipment exception management](/blog/shipment-exception-management-automation).',
            },
          ],
        },
        {
          heading: 'Load tender vs bill of lading',
          blocks: [
            {
              type: 'p',
              text: 'The two are often confused because both describe the same shipment. They do different jobs at different times:',
            },
            {
              type: 'table',
              caption: 'Load tender and bill of lading compared',
              head: ['', 'Load tender', 'Bill of lading'],
              rows: [
                ['When', 'Before pickup, while a carrier is being found', 'At pickup, when the carrier takes the freight'],
                ['Purpose', 'Offers the load and asks the carrier to commit', 'Records the goods received and the terms they move under'],
                ['Who issues it', 'The shipper or broker', 'Issued by the carrier, often on a form the shipper prepares'],
                ['What a reply means', 'Acceptance means the carrier agrees to move the load', 'A signature means the carrier received the freight as described'],
                ['X12 EDI', '204 Motor Carrier Load Tender', '211 Motor Carrier Bill of Lading'],
              ],
            },
            {
              type: 'p',
              text: 'Federal law requires a motor carrier to "issue a receipt or bill of lading for property it receives for transportation" ([49 U.S.C. 14706(a)](' + USC_14706 + ')). An accepted tender is not that document; it is the commitment that comes first. X12 draws the same line, noting that the 211 bill of lading is not to be used to send a carrier data about a load tender ([X12](' + X12_SETS + ')). In a tender workflow, the accepted tender feeds the bill of lading, and if the details differ at pickup, that difference is worth an exception.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Why manual freight tendering breaks down',
      blocks: [
        {
          type: 'p',
          text: 'Manual tendering works when one planner handles a small number of loads with carriers they know well. It breaks when volume, lanes, carriers or people multiply, because the knowledge of what was offered to whom lives in inboxes and memory.',
        },
        {
          type: 'table',
          caption: 'Manual tendering problems and what automation changes',
          head: ['Manual problem', 'Operational consequence', 'Automation opportunity'],
          rows: [
            ['Carriers contacted one by one by phone and email', 'Planners spend their day chasing answers; loads wait while they do', 'Tenders generated and sent from the shipment record through each carrier’s supported channel'],
            ['Outdated routing guides kept in spreadsheets', 'Loads offered at expired rates or to carriers no longer on the lane', 'Routing guide stored with effective dates and versions; expired entries blocked'],
            ['Missed acceptance windows', 'Loads sit with a carrier that never answers while pickup gets closer', 'Response deadlines set per shipment, with timers and escalation'],
            ['Rejections not recorded', 'No evidence for carrier reviews; the same carrier is offered loads it keeps declining', 'Every response stored with time, channel and reason code where provided'],
            ['Shipment details changed after the tender went out', 'The carrier accepts a load that no longer matches reality', 'Shipment versions tracked; material changes trigger an amendment or re-tender'],
            ['Duplicate tenders', 'Two carriers think they have the same load; one arrives to an empty dock', 'One open award per shipment, enforced by the system, with duplicate checks on every send'],
            ['Replies through email, portals, EDI and phone', 'Status is wherever the last person left it', 'All channels feed one tender record and one status'],
            ['Slow fallback decisions', 'The next carrier is contacted hours late, or the load goes straight to spot', 'Waterfall moves to the next eligible carrier as soon as a rejection or timeout is recorded'],
            ['No tender audit trail', 'Nobody can show why a carrier was chosen or skipped', 'Each decision logged with the rule, routing guide version and person involved'],
            ['No view of routing guide compliance', 'Leaders cannot tell how often contracted carriers actually move the freight', 'Compliance calculated from recorded tenders and assignments'],
          ],
        },
        {
          type: 'p',
          text: 'The pattern behind every row is the same: the facts exist, but they are not attached to the shipment in a form a system can act on. Automation fixes that first, and speed follows.',
        },
      ],
    },
    {
      heading: 'The complete automated load tender workflow',
      blocks: [
        {
          type: 'p',
          text: 'The freight tendering process below takes a shipment from release to a confirmed carrier in ten stages. Each stage has a defined output, and each one that changes who moves the freight or what it costs either follows a policy people approved or goes to a person.',
        },
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: 'Load tender workflow in ten stages from shipment release to confirmed carrier. 1. Validate shipment readiness; incomplete records are held for correction. 2. Retrieve the routing guide version in effect for the lane, equipment and date. 3. Select the next eligible carrier by approved rules and record why. 4. Generate the tender and send it by EDI 204, API, portal or email, as the carrier supports. 5. Capture the response: accept, reject, counteroffer, clarification, no response or technical failure; a 997 or 999 is not acceptance. 6. Run the acceptance window; a timeout is its own outcome. 7. Move down the waterfall to the next carrier, or to approved spot escalation. 8. Route exceptions with a status, owner and next action. 9. Confirm the assignment only after acceptance matches the current shipment version, then update the TMS and notify dispatch. 10. Handle changes after acceptance with an amendment, reconfirmation or cancel and re-tender. The status ladder runs ready, offered, received, accepted, confirmed and dispatched.',
          width: 1920,
          height: 3174,
          caption: 'The load tender lifecycle. Automation checks, sends, tracks and moves the waterfall; people approve the routing guide, overrides and spot escalation.',
        },
      ],
      subsections: [
        {
          heading: 'Stage 1: Validate shipment readiness',
          blocks: [
            {
              type: 'p',
              text: 'A tender is only as good as the shipment record behind it. Before anything goes to a carrier, the workflow checks that the record is complete and consistent:',
            },
            {
              type: 'list',
              items: [
                '**Shipment ID** and any customer or order references the carrier will need.',
                '**Pickup and delivery locations,** with full addresses and facility names.',
                '**Pickup and delivery windows,** with time zones.',
                '**Commodity,** including hazardous materials flags where they apply.',
                '**Weight, dimensions** and piece or pallet count.',
                '**Equipment requirements,** such as dry van, reefer with a temperature range or flatbed.',
                '**Handling requirements,** such as liftgate, driver assist or team service.',
                '**Special instructions** for the shipper or receiver.',
                '**Required service level,** such as expedited or standard.',
                '**Contracted rate or pricing reference** for the lane, if one applies.',
              ],
            },
            {
              type: 'p',
              text: 'Records that fail a check are held with a reason, not sent. A missing delivery window, a weight that exceeds the equipment limit or a pickup date already in the past should go back to the person who can fix it. Sending a tender with wrong information wastes a carrier’s time, invites a rejection that is not about capacity and can lead to an acceptance for a load that does not exist in that form. Simple rules catch most of these problems; [automated data quality monitoring](/blog/automated-data-quality-monitoring) covers how to measure and fix the ones that keep coming back.',
            },
          ],
        },
        {
          heading: 'Stage 2: Retrieve the routing guide',
          blocks: [
            {
              type: 'p',
              text: 'A **routing guide** is the approved list of carriers for a lane, in the order they should be offered loads, usually with the contracted rate for each. The workflow finds the routing guide entry that applies to this shipment using:',
            },
            {
              type: 'list',
              items: [
                '**Origin and destination,** or the lane they map to.',
                '**Equipment type** and **mode,** such as truckload or less-than-truckload.',
                '**Shipment characteristics,** such as hazardous materials, temperature control or overweight.',
                '**Carrier eligibility,** from the carrier master: active status, insurance and approved lanes.',
                '**Contract validity,** so only rates in effect on the ship date are used.',
                '**Service requirements,** such as transit time or team service.',
              ],
            },
            {
              type: 'p',
              text: 'Most routing guides name a **primary carrier** and one or more **secondary or backup carriers** for each lane. The positions come from procurement decisions, and changing them is a business decision, not something the workflow should do on its own. A simple routing guide example for one lane:',
            },
            {
              type: 'table',
              caption: 'Routing guide example (fictional carriers and rates)',
              head: ['Lane and equipment', 'Rank', 'Carrier', 'Contract rate', 'Effective', 'Acceptance window'],
              rows: [
                ['Columbus, OH to Nashville, TN, dry van', '1 (primary)', 'Keystone Transport', '$1,450', 'Oct 1 to Mar 31', '2 hours'],
                ['Columbus, OH to Nashville, TN, dry van', '2', 'Prairie Line Carriers', '$1,520', 'Oct 1 to Mar 31', '3 hours'],
                ['Columbus, OH to Nashville, TN, dry van', '3 (backup)', 'Ridgeway Freight', '$1,575', 'Oct 1 to Mar 31', '3 hours'],
              ],
            },
            {
              type: 'p',
              text: 'How many positions a lane has, and how far down them loads usually travel before someone accepts, is often called **routing guide depth.** A deep guide gives more fallback options; loads that regularly reach the bottom are a sign the guide no longer matches the market.',
            },
            {
              type: 'p',
              text: 'Two details matter more than they seem. First, keep **versions with effective dates,** so you can always say which routing guide was in force when a load was tendered. Second, never let the system **silently fall back to expired rates or a guide for a different lane.** If no valid entry exists, the shipment goes to a person with the reason "no current routing guide entry," not to the nearest match.',
            },
          ],
        },
        {
          heading: 'Stage 3: Select the carrier',
          blocks: [
            {
              type: 'p',
              text: 'Carrier selection is where most of the risk sits, so the rules should be written down, approved and applied the same way every time. A configured selection policy can weigh:',
            },
            {
              type: 'list',
              items: [
                '**Routing guide rank,** usually the first factor.',
                '**Contracted rates** in effect for the lane and date.',
                '**Lane coverage,** so a carrier is offered only lanes it agreed to serve.',
                '**Equipment availability,** if carriers share it with you.',
                '**Service requirements** the shipment carries.',
                '**Carrier performance,** such as recent acceptance and on-time history.',
                '**Capacity signals,** where carriers or your own data provide them.',
                '**Customer-specific restrictions,** such as carriers a customer has asked you not to use.',
              ],
            },
            {
              type: 'p',
              text: '**The lowest price should not override everything else.** A cheaper carrier that is not approved for hazardous materials, lacks the right equipment or is outside its contracted lanes is not eligible, whatever the rate. Eligibility comes first, then the order your routing guide and documented priorities set. If the business wants price to win in some cases, write that rule down and approve it, so the decision can be traced later.',
            },
            {
              type: 'p',
              text: 'AI can help here, but in a supporting role: summarizing a carrier’s recent history on the lane, pointing out that a carrier has declined the last several loads, or flagging an unusual pattern for a planner. The selection itself should come from **explicit, auditable rules,** and each tender record should store which rule chose the carrier and which routing guide version it used. "Automated carrier assignment" means applying that approved policy without someone retyping it, not handing the decision to a model.',
            },
          ],
        },
        {
          heading: 'Stage 4: Generate and send the load tender',
          blocks: [
            {
              type: 'p',
              text: 'The workflow builds a standard tender from the shipment record and the selected routing guide entry. It should contain:',
            },
            {
              type: 'list',
              items: [
                '**Shipment references,** including a unique tender reference for this offer.',
                '**Pickup and delivery details** with location names, addresses and contacts.',
                '**Commodity and equipment requirements.**',
                '**Dates and time windows,** with time zones stated.',
                '**Agreed commercial terms,** such as the contracted rate and any accessorials.',
                '**Special instructions.**',
                '**A response deadline** the carrier can see.',
              ],
            },
            {
              type: 'table',
              caption: 'Load tender example: what one tender might contain (fictional values)',
              head: ['Field', 'Example value'],
              rows: [
                ['Tender reference', 'HD-58213-T1, for shipment version 1'],
                ['Shipper and pickup', 'Harborline Distribution, Columbus, OH; Tue 8:00 am to 2:00 pm Eastern'],
                ['Consignee and delivery', 'Retail distribution center, Nashville, TN; Wed 6:00 am to 12:00 pm Central'],
                ['Equipment', '53-foot dry van'],
                ['Commodity and weight', 'Packaged housewares, 24 pallets, 40,000 lb'],
                ['Rate', '$1,450 linehaul per routing guide version 12; fuel per contract schedule'],
                ['Instructions', 'Driver assist not required; appointment reference to follow'],
                ['Respond by', 'Mon 12:07 pm Eastern'],
              ],
            },
            {
              type: 'p',
              text: 'Treat this as a load tender template to adapt, not a standard. EDI tenders carry the same information in coded segments defined by each trading partner’s implementation guide; email and portal tenders show it as a form.',
            },
            {
              type: 'p',
              text: 'The tender then goes out through the channel the carrier supports. Common options are **EDI,** usually an X12 204 sent directly or through an EDI provider; a **carrier API;** a **TMS-to-TMS connection;** a **carrier portal** where the carrier logs in to respond; and **email** with a structured reply link or form, as an approved fallback. Not every carrier supports every method. Large carriers often run EDI or APIs; smaller fleets may respond only by portal or email. The carrier master should record each carrier’s channel, so the workflow never guesses.',
            },
            {
              type: 'p',
              text: 'Whatever the channel, the workflow logs the send time, the channel, the message or tender reference and the version of the shipment that was offered. That record is what the rest of the process checks responses against.',
            },
          ],
        },
        {
          heading: 'Stage 5: Capture carrier acceptance or rejection',
          blocks: [
            {
              type: 'p',
              text: 'Every tender ends in one of a small set of outcomes, and the workflow should record exactly which one, with the time and the source:',
            },
            {
              type: 'list',
              items: [
                '**Acceptance:** the carrier agrees to move the load on the tendered terms.',
                '**Rejection:** the carrier declines, ideally with a reason.',
                '**Counteroffer,** where your process supports it, such as a different rate or pickup time.',
                '**Request for clarification,** such as a question about the dock or the commodity.',
                '**No response** before the deadline.',
                '**Technical transmission failure,** where the tender never reached the carrier or was rejected by its system.',
              ],
            },
            {
              type: 'p',
              text: 'A counteroffer is not an acceptance. It is a new proposal, and it needs a person, or a rule your team approved in advance, to accept it before the load is assigned. The same goes for any acceptance that arrives with changed terms written into an email.',
            },
          ],
        },
        {
          heading: 'EDI 204, EDI 990 and EDI 997: technical receipt vs commercial acceptance',
          blocks: [
            {
              type: 'p',
              text: 'In X12 EDI, three kinds of messages are involved in the tender itself, and two more are often confused with it (EDI 204 vs 214 is a common question). According to the [X12 transaction set list](' + X12_SETS + '):',
            },
            {
              type: 'table',
              caption: 'The EDI messages around a load tender, and what each one proves',
              head: ['Transaction set', 'X12 name', 'What it is used for', 'Is it carrier acceptance?'],
              rows: [
                ['204', 'Motor Carrier Load Tender', 'Lets shippers or other parties offer (tender) a shipment to a full load (truckload) motor carrier, with scheduling, equipment, commodities and shipping instructions', 'No. It is the offer'],
                ['990', 'Response to a Load Tender', 'The response to a 204 that was used as a load tender', 'It can be. It carries the carrier’s answer, which may be an acceptance or a decline'],
                ['997', 'Functional Acknowledgment', 'Reports the results of the syntactical analysis of the EDI documents received', 'No. X12 says it does not cover the semantic meaning of the information'],
                ['999', 'Implementation Acknowledgment', 'Reports the results of syntactical and relational analysis, based on a full or implemented subset of X12', 'No. Also does not cover semantic meaning'],
                ['211', 'Motor Carrier Bill of Lading', 'Provides a legal bill of lading for a shipment; not for load tender data', 'No. It belongs to pickup, not the tender'],
                ['214', 'Transportation Carrier Shipment Status Message', 'Lets a carrier report shipment status: dates, times, locations, route and identifying numbers', 'No. It reports progress after the load is moving'],
              ],
            },
            {
              type: 'p',
              text: 'The practical rule follows directly: **a 997 or 999 from the carrier means its system received your 204 and could read it. It does not mean the carrier will move the load.** Only the commercial response, a 990 or its equivalent in an API, portal or email, can do that. A workflow that marks a load covered when a 997 arrives will report false coverage, and someone will find out when no truck shows up.',
            },
            {
              type: 'p',
              text: 'Inside the 990, the carrier’s answer typically sits in the B1 segment, which holds the carrier’s Standard Carrier Alpha Code (SCAC), the shipment identification number, a date and a **reservation action code** ([B1 segment reference](' + STEDI_B1 + ')). The [published code list for that element](' + STEDI_558 + ') includes values such as reservation accepted, conditional acceptance, counter proposal made and reservation declined, and a separate element can carry a **decline reason,** such as capacity unavailable or equipment unavailable ([decline reason codes](' + STEDI_1658 + ')). Many of these elements are optional, and each trading partner’s implementation guide decides which ones are used, so map your carriers’ actual 990s rather than assuming a standard set.',
            },
            {
              type: 'p',
              text: 'The 204 itself carries a **transaction set purpose code** in its [B2A segment](' + STEDI_B2A + '), with [values such as original, cancellation and change](' + STEDI_353 + '). That is how an EDI-based workflow tells a carrier that a tender has been updated or withdrawn, which matters in Stage 10. The same distinction between a receipt and a commitment shows up with suppliers; our guide to [supplier purchase order acknowledgement automation](/blog/supplier-purchase-order-acknowledgement-automation) deals with it on the purchasing side.',
            },
          ],
        },
        {
          heading: 'Stage 6: Manage acceptance windows and tender timeouts',
          blocks: [
            {
              type: 'p',
              text: 'An **acceptance window,** sometimes called a tender acceptance period, is how long a carrier has to respond before the workflow moves on. It is different from **tender lead time,** the gap between sending the tender and the pickup appointment; short lead times leave room for fewer fallback steps. One window for every load is the easy setting and usually the wrong one. Things to configure:',
            },
            {
              type: 'list',
              items: [
                '**Urgent versus routine shipments:** a load picking up tomorrow morning cannot wait as long as one picking up next week.',
                '**Carrier-specific windows,** where contracts or carrier practice set a response time.',
                '**Pickup proximity:** the window can shrink as the pickup time approaches, so there is still time to cover the load if the answer is no.',
                '**Time zones:** calculate deadlines in one reference time and show each party the deadline in their own local time.',
                '**Business hours:** decide whether the clock runs overnight and on weekends for carriers whose dispatch offices close.',
                '**Escalation notifications:** alert the planner before a window expires on a load at risk, not after.',
                '**Timeout state:** store the expiry as a status with a timestamp, so it can be reported and audited.',
              ],
            },
            {
              type: 'p',
              text: '**A timeout is not the same as a rejection.** A rejection is the carrier’s answer; a timeout means no answer arrived in time. Keep them separate in your data. They mean different things in carrier reviews, and a late acceptance can still arrive after the workflow has moved on. Decide in advance what happens then: usually the late acceptance is logged, the carrier is told the load is no longer available, and the tender is formally withdrawn so there is no doubt about who has the load.',
            },
          ],
        },
        {
          heading: 'Stage 7: Execute the tender waterfall',
          blocks: [
            {
              type: 'p',
              text: 'The **tender waterfall** is the order in which the workflow offers the load to carriers until one accepts. A typical sequential waterfall:',
            },
            {
              type: 'list',
              items: [
                'Offer the shipment to the primary contracted carrier.',
                'Wait for the configured response window.',
                'If the carrier rejects or times out, evaluate the next eligible carrier against current rules.',
                'Send the next tender.',
                'Continue until an eligible carrier accepts.',
                'If every contracted option fails, route the shipment to an authorized spot-market or manual escalation process.',
              ],
            },
            {
              type: 'p',
              text: 'Two points are easy to miss. Re-check eligibility at each step rather than trusting a list built hours earlier, because insurance, capacity or the shipment itself may have changed. And make the end of the waterfall a defined handoff, with a named owner and any spending limits your team set, instead of a silent stop. Spot quoting can be fast, but it is a pricing decision, so either a person approves it or a written rule with limits does.',
            },
            {
              type: 'table',
              caption: 'Tendering strategies compared',
              head: ['Strategy', 'How it works', 'Appropriate use', 'Risk'],
              rows: [
                ['Sequential tendering', 'One carrier receives the tender at a time, in routing guide order', 'Controlled routing guides where contract priority matters', 'Longer response cycle when several carriers decline or time out'],
                ['Parallel tendering', 'Several eligible carriers receive offers at the same time', 'Time-sensitive capacity, short notice loads', 'Conflicting acceptances unless awards are controlled'],
                ['Hybrid waterfall', 'A configured mix, such as the primary alone first, then the next two in parallel', 'Complex networks with mixed urgency', 'Needs clear award rules and careful testing'],
              ],
            },
            {
              type: 'p',
              text: 'Parallel tendering needs one extra control: **atomic assignment.** When two carriers accept within seconds of each other, the system must award the load to exactly one, by a rule set in advance (first valid acceptance received, or routing guide rank among acceptances within a short window), and must withdraw the others immediately. In practice that means a single database operation or lock that checks "no carrier assigned yet" and sets the assignment in the same step, so two processes can never both succeed. Without it, two trucks can be sent for one load.',
            },
          ],
        },
        {
          heading: 'Spot vs contract freight: when the routing guide runs out',
          blocks: [
            {
              type: 'p',
              text: '**Contract freight** moves at rates agreed in advance, usually through the routing guide. **Spot freight** is priced load by load at current market rates, often through a broker, a load board or a spot quote request. A tender workflow uses contract carriers first and treats spot as a controlled exit, not a default:',
            },
            {
              type: 'list',
              items: [
                '**Trigger:** the waterfall is exhausted, or pickup is too close to wait for the next window.',
                '**Limits:** a maximum rate or premium over contract, set by the transportation manager in advance.',
                '**Approval:** a person approves anything outside those limits.',
                '**Same rules after the price is agreed:** the spot carrier still receives a tender, must be eligible and must accept the current shipment version.',
                '**Reporting:** every spot move is tagged, so spot escalation rate and its cost show up next to routing guide compliance.',
              ],
            },
          ],
        },
        {
          heading: 'Stage 8: Handle rejections and exceptions',
          blocks: [
            {
              type: 'p',
              text: 'Every exception should have a status, an owner, a next action and a clear answer to "does the workflow stop here?" A starting map:',
            },
            {
              type: 'table',
              caption: 'Tender exceptions and how to route them',
              head: ['Exception', 'Status', 'Owner', 'Next action', 'Pause the workflow?'],
              rows: [
                ['Carrier rejection', 'Rejected, with reason if given', 'Workflow', 'Move to the next eligible carrier', 'No'],
                ['No response', 'Timed out', 'Workflow, planner alerted on urgent loads', 'Withdraw the tender and move on', 'No'],
                ['Invalid carrier response', 'Response error', 'Integration owner', 'Check the message; ask the carrier to resend', 'Yes, for that carrier'],
                ['Missing shipment details', 'Held: data incomplete', 'Shipment owner', 'Correct the record, then restart', 'Yes'],
                ['Unavailable equipment', 'Rejected: equipment', 'Workflow', 'Next eligible carrier with that equipment', 'No'],
                ['Capacity problems on the whole lane', 'Waterfall exhausted', 'Transportation manager', 'Approve spot escalation or a later pickup', 'Yes'],
                ['Expired rates', 'Held: no valid rate', 'Procurement or rate owner', 'Update the routing guide or approve an exception', 'Yes'],
                ['Integration failure', 'Send failed', 'Integration owner', 'Retry safely; switch to the backup channel if approved', 'Yes, after retries'],
                ['Conflicting carrier acceptances', 'Award conflict', 'Transportation manager', 'Confirm the awarded carrier; withdraw the other', 'Yes'],
                ['Customer-specific restriction', 'Held: restricted carrier', 'Account owner', 'Skip the carrier or approve a documented exception', 'Yes'],
              ],
            },
            {
              type: 'p',
              text: 'Some of these will happen daily and some rarely. Track them all, because the rare ones are where loads get lost. [AI automation monitoring](/blog/ai-automation-monitoring) explains how to watch queues like these so nothing waits silently.',
            },
          ],
        },
        {
          heading: 'Stage 9: Confirm the final carrier assignment',
          blocks: [
            {
              type: 'p',
              text: 'An accepted tender becomes a confirmed assignment only after the workflow checks that the acceptance matches the tender it sent and the shipment version that is current now. The confirmed assignment should record:',
            },
            {
              type: 'list',
              items: [
                '**Final carrier identity,** including the SCAC or carrier ID.',
                '**Tender reference** that was accepted.',
                '**Accepted rate** and any accessorials.',
                '**Acceptance timestamp** and channel.',
                '**Pickup and delivery details** as accepted.',
                '**Carrier confirmation,** such as the carrier’s own load or reference number.',
                '**TMS and ERP updates,** so both show the same carrier and rate.',
                '**Dispatch notification** to the warehouse and anyone booking appointments.',
                '**Audit record** of every tender, response and decision on the shipment.',
              ],
            },
            {
              type: 'p',
              text: '**A shipment must never be marked assigned just because a tender was sent.** "Tendered" and "assigned" are different states. Mixing them up is the most common way a tender system reports coverage that does not exist. Once the assignment is confirmed, freight cost data flows on to settlement; our guide to [freight invoice audit automation](/blog/freight-invoice-audit-automation) picks up where the accepted rate becomes the expected charge on the carrier’s invoice.',
            },
          ],
        },
        {
          heading: 'Stage 10: Handle shipment changes after acceptance',
          blocks: [
            {
              type: 'p',
              text: 'Shipments change after a carrier says yes. Common examples are a new pickup or delivery address, different equipment, a moved pickup window, a change in commodity or weight, and outright cancellation. **Never assume an accepted tender stays valid after a material change.** The carrier agreed to a specific load; a different load needs a new answer.',
            },
            {
              type: 'table',
              caption: 'Responding to changes after acceptance',
              head: ['Change', 'Typical response', 'Why'],
              rows: [
                ['Reference or note correction', 'Update the record and inform the carrier', 'Does not change what the carrier committed to'],
                ['Pickup window moved within the same day', 'Amend the tender and ask the carrier to reconfirm', 'The truck may not be available at the new time'],
                ['Weight or commodity change', 'Amend and reconfirm; re-check equipment and rate', 'May affect legal limits, equipment or price'],
                ['Equipment type change', 'Usually cancel and re-tender', 'The carrier may not have the new equipment on that lane'],
                ['Pickup or delivery address change', 'Amend and reconfirm, or cancel and re-tender if the lane changes', 'A different lane may mean a different routing guide entry'],
                ['Shipment cancelled', 'Send a cancellation and record the carrier’s acknowledgment', 'Frees the carrier’s truck and closes the tender'],
              ],
            },
            {
              type: 'p',
              text: 'Which changes count as material should be your rule, agreed with carriers where contracts say so. In EDI, updates and withdrawals are typically sent as a 204 with a change or cancellation purpose code, and the carrier answers again. Until the carrier reconfirms, the assignment should show "change pending," not "confirmed." Changes often start upstream in the order itself; [sales order change management automation](/blog/sales-order-change-management-automation) covers catching those before they reach transportation.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Sequential vs parallel tendering: which strategy is better?',
      blocks: [
        {
          type: 'p',
          text: 'Neither is better in every case. The right choice depends on the lane, the urgency and how much your contracts depend on routing guide order. Here is how they compare on the factors that usually decide it:',
        },
        {
          type: 'table',
          caption: 'Sequential and parallel tendering trade-offs',
          head: ['Factor', 'Sequential tendering', 'Parallel tendering'],
          rows: [
            ['Speed', 'Slower when carriers decline; each step waits for a window', 'Faster to coverage, since several carriers answer at once'],
            ['Carrier relationships', 'Carriers see loads they were promised in the order agreed', 'Carriers may accept loads they then lose, which can wear on relationships'],
            ['Contractual routing priorities', 'Honors routing guide rank directly', 'Needs an award rule if rank must still win among acceptances'],
            ['Cost', 'Primary carriers, often at contract rates, get first refusal', 'Can award to a higher-ranked or a cheaper carrier depending on the rule'],
            ['Capacity', 'Works well when contracted capacity is reliable', 'Helps when capacity is tight and the first answer matters'],
            ['Duplicate acceptance risk', 'Low, as only one tender is open at a time', 'Real; needs atomic award and fast withdrawal of other offers'],
            ['Shipment urgency', 'Suits loads with time to spare', 'Suits short notice and critical loads'],
            ['Operational complexity', 'Simple to configure, explain and audit', 'More states, more messages and more testing'],
          ],
        },
        {
          type: 'p',
          text: 'Many teams settle on a hybrid: sequential for the primary carrier, because contracts usually promise it the first look, then parallel among a small group of backups when pickup is close. Whatever you choose, write the rule down per lane or shipment type and make it visible to the people who answer carrier questions. Carriers who understand how loads are offered are less likely to be surprised when a load they accepted goes to someone else.',
        },
      ],
    },
    {
      heading: 'AI vs rules-based automation in load tendering',
      blocks: [
        {
          type: 'p',
          text: 'Most of load tender management automation is deterministic: checks, lookups, timers and state changes that should give the same answer every time. AI is useful at the edges, mostly where data arrives in messy forms.',
        },
        {
          type: 'table',
          caption: 'Which technology fits each tendering task',
          head: ['Task', 'Suitable technology', 'Human control'],
          rows: [
            ['Shipment field validation', 'Rules and structured validation', 'Resolve incomplete or conflicting records'],
            ['Routing guide retrieval', 'Deterministic rules and data integration', 'Approve policy changes'],
            ['Carrier eligibility checks', 'Rules and verified data', 'Review ambiguous eligibility'],
            ['Carrier selection', 'Configured business logic, with AI-assisted insights where appropriate', 'Control exceptions and overrides'],
            ['Tender generation', 'Workflow templates', 'Review unusual terms'],
            ['Response capture', 'EDI and API integration and parsing; AI to read free-text email replies', 'Resolve ambiguous responses'],
            ['Timeout management', 'Rules and scheduled workflow events', 'Escalate exceptional shipments'],
            ['Tender waterfall', 'State machine and routing rules', 'Approve fallback policy'],
            ['Carrier performance analysis', 'Reporting and analytics', 'Interpret results and adjust policy'],
          ],
        },
        {
          type: 'p',
          text: 'Where AI genuinely helps is reading carrier replies that arrive as plain email ("can do it but not before 2 pm"), classifying them as acceptance, decline, counteroffer or question with a confidence score, and sending anything uncertain to a person. It can also summarize a carrier’s history for a planner. Our guide to [document extraction accuracy](/blog/document-extraction-accuracy) explains how to measure that kind of reading before you rely on it.',
        },
        {
          type: 'p',
          text: '**Generative AI should not independently award loads or resolve conflicting acceptances.** Awarding a load commits money, capacity and a customer promise; a model that misreads "can’t do Tuesday" as acceptance, or picks between two accepted carriers by its own judgment, creates exactly the problems the workflow is meant to prevent. Keep awards inside approved rules and the state machine, and keep people on overrides. The broader argument is in [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation), and our [AI workflow automation](/services/ai-workflow-automation) work follows it: AI steps inside a controlled workflow, with human approval where decisions carry risk.',
        },
      ],
    },
    {
      heading: 'Systems and integrations for automated freight tendering',
      blocks: [
        {
          type: 'p',
          text: 'A tender workflow connects to most of the systems in a transportation operation. Typical connections, depending on what you run:',
        },
        {
          type: 'list',
          items: [
            '**Transportation management system (TMS):** the shipment record, routing guide, tender status and assignment, if the TMS holds them.',
            '**Enterprise resource planning (ERP):** orders, customers and freight cost postings.',
            '**Warehouse management system (WMS):** ready-to-ship status, pallet counts and dock schedules.',
            '**Carrier portals:** for carriers that respond there.',
            '**EDI providers** or value-added networks that carry 204, 990 and acknowledgment messages.',
            '**Carrier APIs,** where carriers offer them.',
            '**Email and notification systems** for email tenders, alerts and escalations.',
            '**Rate and routing guide repositories,** if they live outside the TMS.',
            '**Reporting platforms** for tender KPIs and carrier reviews.',
          ],
        },
        {
          type: 'p',
          text: 'Which of these you connect, and how, depends on what each system’s API or export allows. The hard parts are rarely the connections themselves; they are the rules that keep the data consistent:',
        },
        {
          type: 'table',
          caption: 'Integration controls for a reliable tender workflow',
          head: ['Control', 'What it means in tendering'],
          rows: [
            ['Shipment identifiers', 'One internal shipment ID, mapped to order numbers, the TMS load ID and the reference sent to carriers'],
            ['Carrier identifiers', 'One carrier ID mapped to SCAC, EDI IDs, portal accounts and email addresses'],
            ['EDI transaction tracking', 'Each 204 linked to its control numbers, the 997 or 999 that acknowledged it and the 990 that answered it'],
            ['API retries', 'Retries with increasing waits for timeouts and temporary errors, and a limit before a person is alerted'],
            ['Idempotency', 'A unique key on each tender send, so a retry cannot create a second tender for the same offer'],
            ['Tender state synchronization', 'One system owns the tender status; others receive updates and do not overwrite it'],
            ['Duplicate prevention', 'Checks before every send for an open tender or confirmed assignment on the same shipment'],
            ['Error queues', 'Failed messages and unmatched responses held in a queue with an owner, not dropped'],
            ['Audit logs', 'Every send, response, timeout, override and assignment recorded with time and actor'],
            ['Time-zone consistency', 'Timestamps stored in one standard time; local times shown for each location and carrier'],
          ],
        },
        {
          type: 'p',
          text: 'Idempotency deserves a word on its own. Network calls fail in ways that leave you unsure whether the message got through. If the workflow simply sends again, a carrier can receive two tenders for one load, or one load can end up with two open offers. An idempotency key, a unique reference for each intended send, lets the receiving system or your own log recognize the repeat and ignore it. [Data reconciliation between systems](/blog/data-reconciliation-between-systems) covers how to catch the mismatches that slip through anyway, and our [data and integration](/services/data-and-integration) work is where these controls get built.',
        },
      ],
    },
    {
      heading: 'Illustrative example: an automated tender waterfall',
      blocks: [
        {
          type: 'p',
          text: 'This example is fictional. Harborline Distribution, Keystone Transport, Prairie Line Carriers and Ridgeway Freight are invented names, and the rates and times are for illustration only.',
        },
        {
          type: 'figure',
          src: `${IMG}/example-1920.webp`,
          srcSet: srcSet('example'),
          alt: 'Illustrative tender waterfall for a fictional distributor shipping one dry van truckload. Harborline Distribution releases a 40,000 lb load from Columbus, Ohio to Nashville, Tennessee for pickup the next day between 8 am and 2 pm. Readiness checks pass and the workflow retrieves routing guide version 12, in effect since October 1. The primary carrier, Keystone Transport at 1,450 dollars, receives an EDI 204 and returns a 997, which is recorded as received, not accepted. Keystone sends a 990 decline with the reason equipment unavailable. The workflow re-checks eligibility and sends a 204 to the secondary carrier, Prairie Line Carriers at 1,520 dollars, with a 3-hour window. Meanwhile, the warehouse corrects the weight to 38,500 lb, creating shipment version 2, and the workflow sends a change tender. Prairie Line accepts version 2 with a 990. The workflow confirms that the acceptance matches the current version, records the assignment, updates the TMS and notifies dispatch. The third carrier, Ridgeway Freight, is never contacted.',
          width: 1920,
          height: 2436,
          caption: 'Illustrative example. The waterfall moves on a decline, and the assignment is confirmed only against the current shipment version.',
        },
        {
          type: 'table',
          caption: 'How the fictional Harborline Distribution load moves through the workflow',
          head: ['Time', 'What happens', 'Who acts'],
          rows: [
            ['Mon 10:05', 'Load released: one dry van, 40,000 lb, Columbus, Ohio to Nashville, Tennessee; pickup Tue 8:00 am to 2:00 pm Eastern', 'Warehouse; TMS'],
            ['Mon 10:06', 'Readiness checks pass; routing guide version 12 (effective Oct 1) found: Keystone Transport primary at $1,450, Prairie Line Carriers secondary at $1,520, Ridgeway Freight backup at $1,575', 'Automation'],
            ['Mon 10:07', 'EDI 204 sent to Keystone with a 2-hour window; a 997 comes back a minute later and is logged as received, not accepted', 'Automation'],
            ['Mon 11:20', 'Keystone sends a 990 decline with the reason equipment unavailable; recorded as a rejection', 'Carrier; automation'],
            ['Mon 11:21', 'Eligibility re-checked; 204 sent to Prairie Line with a 3-hour window', 'Automation'],
            ['Mon 11:50', 'Warehouse corrects the weight to 38,500 lb; shipment version 2 created; a change 204 goes to Prairie Line', 'Warehouse; automation'],
            ['Mon 12:30', 'Prairie Line sends a 990 acceptance referencing the changed tender; the workflow checks it against version 2 and it matches', 'Carrier; automation'],
            ['Mon 12:31', 'Assignment confirmed at $1,520; TMS updated; dispatch and the shipping dock notified; Ridgeway never contacted', 'Automation'],
            ['Monthly review', 'Keystone’s equipment declines on this lane counted in the carrier review; the transportation manager decides whether to discuss it with the carrier or change the guide at the next update', 'Transportation manager'],
          ],
        },
        {
          type: 'p',
          text: 'Two details carry the lesson. The 997 from Keystone was never treated as coverage. And Prairie Line’s acceptance counted only because it matched the current version of the load. Had Prairie Line accepted the original 40,000 lb tender after the change was sent, the workflow would have asked for reconfirmation instead of confirming the assignment.',
        },
      ],
    },
    {
      heading: 'KPIs for load tender management automation',
      blocks: [
        {
          type: 'p',
          text: 'Measure from the tender records the workflow creates, over a fixed period, and split by carrier, lane and shipment type. These are definitions, not targets; set targets from your own baseline.',
        },
        {
          type: 'table',
          caption: 'Tender KPIs and how to calculate them',
          head: ['KPI', 'What it shows', 'How to calculate it'],
          rows: [
            ['Tender acceptance rate', 'How often carriers say yes', 'Tenders accepted ÷ tenders sent with a commercial response or timeout'],
            ['First-tender acceptance rate', 'How often the first carrier offered takes the load', 'Shipments accepted on the first tender ÷ shipments tendered'],
            ['Average time to acceptance', 'How long coverage takes', 'Average of (time of accepted response − time the first tender was sent), per shipment'],
            ['Tender rejection rate', 'How often carriers decline', 'Tenders rejected ÷ tenders sent'],
            ['Timeout rate', 'How often carriers do not answer in time', 'Tenders timed out ÷ tenders sent'],
            ['Average tenders per shipment', 'How far down the waterfall loads go', 'Total tenders sent ÷ shipments assigned'],
            ['Routing guide compliance', 'How often freight moves with the planned carrier', 'Shipments assigned to the routing guide primary ÷ shipments assigned (or define by rank, and say which)'],
            ['Spot-market escalation rate', 'How often contracted options run out', 'Shipments sent to spot or manual escalation ÷ shipments tendered'],
            ['Duplicate tender rate', 'How often controls fail', 'Shipments with more than one open tender or award conflict ÷ shipments tendered'],
            ['Tender-to-assignment cycle time', 'End-to-end speed', 'Average of (confirmed assignment time − first tender time), including escalations'],
            ['Carrier response time', 'How quickly each carrier answers', 'Average of (response time − tender sent time), per carrier, excluding timeouts'],
            ['Integration failure rate', 'How reliable the channels are', 'Tender sends or responses that failed technically ÷ total messages, per channel'],
            ['Routing guide depth reached', 'How far down the guide accepted loads go', 'Average routing guide rank of the accepting carrier, per lane'],
            ['Tender lead time', 'How much notice carriers get', 'Average of (pickup appointment start − first tender time)'],
          ],
        },
        {
          type: 'p',
          text: 'Two notes on definitions. Decide whether timeouts count in the acceptance rate denominator and keep that choice stable, because changing it changes the number without changing the operation. And report routing guide compliance next to spot escalation, since one tends to fall as the other rises. A **high tender acceptance rate** on your own freight usually means the routing guide matches what carriers want to haul at those rates; a falling one, especially on a few lanes, is an early sign to revisit the guide. There is no universal good number, so compare against your own history by lane and season. Market-wide measures, such as the tender rejection indexes freight data providers publish, describe the whole truckload market, not your network, and are best used as context. If you report these to leadership, [automating business reporting](/blog/how-to-automate-business-reporting) explains how to make the numbers arrive on schedule.',
        },
      ],
    },
    {
      heading: 'How to implement load tender management automation',
      blocks: [
        {
          type: 'p',
          text: 'Build in this order, so each step relies on the one before it:',
        },
        {
          type: 'list',
          items: [
            '**Map the existing tender process:** who tenders, through which channels, with what windows, and what happens on a decline.',
            '**Audit routing guides and carrier master data:** current versions, effective dates, carrier IDs, channels and eligibility.',
            '**Standardize shipment information:** required fields and validation rules for a tender-ready shipment.',
            '**Define carrier eligibility and selection rules,** written down and approved by the transportation manager.',
            '**Configure tender templates and communication channels** for each carrier, including fallbacks.',
            '**Implement acceptance and rejection tracking,** with the 997/999 versus 990 distinction built in from day one.',
            '**Add timeout and waterfall logic,** with windows by urgency and a defined end of the waterfall.',
            '**Introduce duplicate and conflicting acceptance controls:** idempotent sends and atomic awards.',
            '**Synchronize confirmed assignments with the TMS** and any downstream systems.',
            '**Monitor KPIs and refine exception handling** from what the queues show.',
          ],
        },
        {
          type: 'p',
          text: 'Start small: **one mode, one business unit or one set of lanes,** with carriers whose channels you already know. Run it beside the manual process long enough to compare results, then widen it. The general method is in our guide on [how to automate a business process](/blog/how-to-automate-a-business-process), and [workflow automation ROI](/blog/workflow-automation-roi) shows how to judge whether the effort pays off with your own numbers.',
        },
      ],
    },
    {
      heading: 'Common load tender automation mistakes',
      blocks: [
        {
          type: 'list',
          items: [
            '**Sending tenders before validating shipment data,** which produces declines and acceptances for loads that are wrong.',
            '**Using outdated routing guides,** or letting the system fall back to expired rates without telling anyone.',
            '**Treating technical EDI acknowledgments as carrier acceptance.** A 997 or 999 is a receipt, not a yes.',
            '**Using the same acceptance window for every shipment,** regardless of urgency, carrier or pickup time.',
            '**Allowing two carriers to accept the same shipment** because parallel tenders have no atomic award.',
            '**Retendering after a material shipment change without cancelling or amending** the first tender.',
            '**Failing to record why a carrier was selected,** which leaves no defense when a customer or carrier asks.',
            '**Retrying integrations without idempotency,** which turns a network hiccup into duplicate tenders.',
            '**Ignoring carrier communication preferences,** such as sending EDI to a carrier that only works by portal.',
            '**Allowing AI to make uncontrolled award decisions** instead of applying approved rules with human overrides.',
          ],
        },
        {
          type: 'p',
          text: 'Most of these are not technology failures. They come from skipping the design work: definitions, rules, states and owners. A tender workflow that gets those right can run on fairly simple tools.',
        },
      ],
    },
    {
      heading: 'When does load tender management automation make sense?',
      blocks: [
        {
          type: 'p',
          text: 'Automation tends to pay off when several of these are true:',
        },
        {
          type: 'list',
          items: [
            'Planners spend a large part of each day sending tenders and chasing replies.',
            'Carriers respond through a mix of EDI, portals, email and phone.',
            'Loads are covered late, or go to spot, because a decline was seen too late.',
            'Routing guides live in spreadsheets separate from shipment data.',
            'Nobody can say quickly how often the primary carrier actually moves the freight.',
            'Shipments change after acceptance and carriers are not always told.',
            'More than one person or site tenders loads on the same lanes.',
          ],
        },
        {
          type: 'p',
          text: 'If a TMS you already own has tendering features, the first step may be to configure them well, not to build anything new. A small shipper with a few loads a week and one or two trusted carriers may be better served by a clear checklist and a shared log. Automation earns its keep when volume, carriers or handoffs outgrow what one person can track. Logistics companies can see the wider operational picture on our page on [AI logistics automation](/products/industry-specific-ai-automation/ai-logistics-automation), and what happens when a covered load later goes wrong is in our guides to [proof of delivery automation](/blog/proof-of-delivery-automation) and [freight claims management](/blog/freight-claims-management-automation).',
        },
      ],
    },
    {
      heading: 'How Clickmasters can help',
      blocks: [
        {
          type: 'p',
          text: 'Clickmasters builds workflow automation around the systems you already run. We are not a TMS vendor or an EDI provider, and we do not tender loads or choose carriers for you. Founded in 2022, we have delivered more than 1,000 automation projects across many industries; that experience is not specific to transportation or load tendering.',
        },
        {
          type: 'list',
          items: [
            '**[Business process automation](/services/business-process-automation):** we map your tender process with the people who run it and agree one version to automate: readiness rules, routing guide use, windows, the waterfall, exception owners and approvals.',
            '**[AI workflow automation](/services/ai-workflow-automation):** the workflow itself, with AI steps such as reading free-text carrier replies and summarizing carrier history, inside rules and human approval for anything that commits a load or money.',
            '**[Data and integration](/services/data-and-integration):** connecting the TMS, ERP, WMS, EDI provider, carrier APIs, portals and email you already use, with identifiers, idempotent sends, status sync, error queues and audit logs. We connect around your existing systems; we do not implement or replace them.',
          ],
        },
        {
          type: 'callout',
          title: 'Start with one set of lanes',
          text: 'A [free automation audit](/free-automation-audit) is a 30-minute call about one workflow. We look at how your loads are tendered today, where they wait and whether automation is worth it for your volume. There is no obligation.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is load tender management?',
      answer:
        'It is the process of offering shipments to carriers and managing their responses: choosing which carrier gets the offer first from your routing guide, sending the tender, tracking acceptances, rejections and timeouts, moving to the next carrier when needed, handling changes and recording the final assignment.',
    },
    {
      question: 'What is automated freight tendering?',
      answer:
        'It is the use of software to send load tenders and handle responses by rules instead of by phone and email. The system checks the shipment, picks the carrier your approved routing guide and rules point to, sends the tender by EDI, API, portal or email, waits for the response window and moves on if the carrier declines or does not answer.',
    },
    {
      question: 'How does a tender waterfall work?',
      answer:
        'The load is offered to carriers one step at a time in a set order, usually starting with the primary carrier in the routing guide. If that carrier rejects or does not respond within the window, the load moves to the next eligible carrier, and so on. If every contracted option fails, it goes to an approved spot or manual process.',
    },
    {
      question: 'What happens when a carrier rejects a load tender?',
      answer:
        'The rejection is recorded with its time and reason, if the carrier gave one, and the workflow checks the next eligible carrier and sends a new tender. If no eligible carriers remain, the shipment goes to a person who can approve a spot rate, a different pickup time or another option.',
    },
    {
      question: 'What is the difference between EDI 204 and EDI 990?',
      answer:
        'The 204 is the Motor Carrier Load Tender, the offer sent to a truckload carrier with the shipment details. The 990 is the Response to a Load Tender, the carrier’s reply, which carries its acceptance or decline. A 997 or 999 is a separate technical acknowledgment that the message was received and readable, not an acceptance.',
    },
    {
      question: 'Can load tendering be automated through a TMS?',
      answer:
        'Often, yes. Many transportation management systems include tendering, routing guides and waterfalls. Workflow automation is useful around them: checking shipment data before it reaches the TMS, reading replies that arrive by email, syncing assignments to an ERP, and routing exceptions to the right person.',
    },
    {
      question: 'What is the difference between sequential and parallel tendering?',
      answer:
        'Sequential tendering offers the load to one carrier at a time, in routing guide order. Parallel tendering offers it to several eligible carriers at once and awards it to one of the carriers that accept. Sequential is simpler and respects contract order; parallel is faster but needs strict controls to prevent two awards.',
    },
    {
      question: 'How do businesses prevent multiple carriers from accepting the same load?',
      answer:
        'By allowing only one award per shipment and enforcing it in a single, atomic step, so that once one acceptance is recorded no other can succeed. Any other open tenders for that shipment are withdrawn at once, and late acceptances are answered with a notice that the load is no longer available.',
    },
    {
      question: 'What happens when a shipment changes after carrier acceptance?',
      answer:
        'It depends on the change. Small corrections can be shared with the carrier. Changes to time, weight, address or equipment usually need an amended tender and a new confirmation, and some need a cancellation and a fresh tender. Until the carrier reconfirms, the load should not show as confirmed.',
    },
    {
      question: 'How can businesses measure tender automation performance?',
      answer:
        'Track metrics such as tender acceptance rate, first-tender acceptance rate, rejection and timeout rates, average tenders per shipment, routing guide compliance, spot escalation rate, time to acceptance and integration failure rate, calculated from the tender records and compared against your own baseline.',
    },
    {
      question: 'What is the difference between a load tender and a bill of lading?',
      answer:
        'A load tender is the offer sent before pickup asking a carrier to commit to the load. A bill of lading is the receipt and shipping document issued when the carrier takes the freight. In X12 EDI the tender is a 204 and the bill of lading is a 211.',
    },
    {
      question: 'What is a good tender acceptance rate?',
      answer:
        'There is no universal benchmark. Acceptance depends on the lane, the season, the rates in your routing guide and the wider truckload market. Track your own rate by lane and carrier over time, and treat a sustained drop as a signal to review the routing guide or the rates behind it.',
    },
    {
      question: 'What is a routing guide in shipping?',
      answer:
        'A routing guide is a shipper’s list of approved carriers for each lane, in the order they should be offered loads, usually with contract rates and effective dates. The tender workflow follows it, starting with the primary carrier and moving down when carriers decline or do not respond.',
    },
    {
      question: 'Does a 997 functional acknowledgment mean the carrier accepted the load?',
      answer:
        'No. X12 defines the 997 as a report on the syntax of the documents received and says it does not cover the meaning of the information. It shows the carrier’s system received and could read your tender. The carrier’s commercial answer comes in a 990 or through another response channel.',
    },
  ],
  related: [
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/blog/freight-invoice-audit-automation', label: 'Freight invoice audit automation' },
    { href: '/blog/shipment-exception-management-automation', label: 'Shipment exception management automation' },
    { href: '/blog/freight-claims-management-automation', label: 'Freight claims management automation' },
  ],
  sources: [
    { label: 'X12 transaction sets: 204 Motor Carrier Load Tender, 990 Response to a Load Tender, 997 and 999 acknowledgments (X12)', url: X12_SETS, checked: '2026-12-28' },
    { label: '49 U.S.C. 14706: Liability of carriers under receipts and bills of lading (Cornell LII)', url: USC_14706, checked: '2026-12-28' },
    { label: 'X12 990 Response to a Load Tender (Stedi reference)', url: STEDI_990, checked: '2026-12-28' },
    { label: 'X12 B1 Beginning Segment for Booking or Pickup/Delivery (Stedi reference)', url: STEDI_B1, checked: '2026-12-28' },
    { label: 'X12 element 558 Reservation Action Code (Stedi reference)', url: STEDI_558, checked: '2026-12-28' },
    { label: 'X12 element 1658 Shipment or Work Assignment Decline Reason Code (Stedi reference)', url: STEDI_1658, checked: '2026-12-28' },
    { label: 'X12 B2A Set Purpose segment, used in the 204 (Stedi reference)', url: STEDI_B2A, checked: '2026-12-28' },
    { label: 'X12 element 353 Transaction Set Purpose Code (Stedi reference)', url: STEDI_353, checked: '2026-12-28' },
  ],
};
