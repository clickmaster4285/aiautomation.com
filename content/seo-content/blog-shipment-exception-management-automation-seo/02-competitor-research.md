# 02 - Competitor research: shipment exception management automation

Research date: 2026-12-19.

**Method and limits:** I ran US web searches with the research tool in standard mode and read the competitor pages with the page-fetch tool. That tool is not Google, and its result order is not a Google rank position, so "top results" below means "returned in the result set, in the order returned". No rank-tracking or keyword tool was used. All vendor claims are recorded as vendor claims. Two AfterShip blog URLs returned HTTP 403 and could not be read in full. They are described from search snippets only and are not counted in the gap table.

Type key: SOFTWARE/VENDOR (vendor blog, product or help page), CARRIER DOC, EDUCATIONAL GUIDE (neutral or non-selling explainer), AGENCY/SERVICE, DIRECTORY/LISTICLE, OTHER (ERP docs, patents, trade press, forums, unrelated meanings).

## 1. SERP snapshots (12 required queries)

### 1.1 shipment exception management automation
| # | Domain | Title as returned | Type |
|---|---|---|---|
| 1 | aftership.com | The 5 steps of an effective shipping exception management workflow | SOFTWARE/VENDOR |
| 2 | aftership.com | Shipping exceptions, handled: how AfterShip Agent resolves delivery problems before customers feel them | SOFTWARE/VENDOR |
| 3 | freightwaves.com | Stricter shipper requirements drive automation of exception management | OTHER (trade press, freight) |
| 4 | docs.oracle.com | Using Shipping Exceptions (EBS 12.2) | OTHER (ERP docs) |
| 5 | docs.oracle.com | Overview of Shipping Exceptions (Fusion SCM) | OTHER (ERP docs) |
| 6 | support.aftership.com | Handle exception shipments with exception agent | SOFTWARE/VENDOR (help doc) |
| 7 | aftership.com | Top 5 Shipment Exception Tools for Retailers in 2026 | DIRECTORY/LISTICLE (vendor-authored) |
| 8 | locus.sh | Shipment Exception Management Software: An Ops Playbook for Proactive Alerts, Recovery, and Fewer Chargebacks | SOFTWARE/VENDOR |
| 9 | gmelius.com | Shipment Exception Automation: How to Streamline Logistics Email Coordination (FR/JA/DE variants) | SOFTWARE/VENDOR |
| 10 | project44.com / cargowise.com | In-platform collaboration / cutting the cost of exceptions to your ocean shipments | SOFTWARE/VENDOR (freight/ocean) |

Read: coherent "how do I automate exception handling" intent, but three shipment modes are mixed: parcel e-commerce (AfterShip), freight/ocean (FreightWaves, project44, CargoWise, Gmelius) and ERP warehouse "shipping exceptions" (Oracle, a different meaning: pick/ship discrepancies logged in the ERP). No agency or integrator page appears.

### 1.2 delivery exception management
| # | Domain | Title as returned | Type |
|---|---|---|---|
| 1 | quickbooks.intuit.com | Delivery exception (QuickBooks blog) | EDUCATIONAL GUIDE (SMB publisher) |
| 2 | docs.oracle.com | Using Shipping Exceptions | OTHER (ERP docs) |
| 3 | lot.dhl.com | Delivery Exception (glossary) | CARRIER DOC (DHL glossary) |
| 4 | shopify.com | What is a delivery exception | EDUCATIONAL GUIDE (platform blog) |
| 5 | bringg.com | Delivery exception | SOFTWARE/VENDOR (last-mile fleet) |
| 6 | ascm.org | How to avoid the dreaded delivery exception | EDUCATIONAL GUIDE (association) |
| 7 | 17track.net | Delivery Exception Management: How to Handle Failed and Delayed Deliveries before Customers Complain | SOFTWARE/VENDOR (low-sell guide) |
| 8 | 17track.net | Shipping exception management: how to identify and fix recurring problems | SOFTWARE/VENDOR (low-sell guide) |
| 9 | aftership.com | Shipping exceptions, handled (AfterShip Agent) | SOFTWARE/VENDOR |
| 10 | project44.com, qad.com, shipium.com, perform.ai (Parcel Perform), dispatchtrack.com, item.com, burqup.com, wisesystems.com, clickup.com | Various "delivery exception" guides and solution pages | SOFTWARE/VENDOR |

Read: the most parcel/e-commerce-weighted SERP of the set, but it pulls in definitional "what is a delivery exception" pages and last-mile fleet vendors (Bringg, DispatchTrack, Wise Systems, Burq) whose readers run their own drivers.

### 1.3 automated shipment exception handling
AfterShip Agent blog (VENDOR); USPTO US 12,380,397 B2 "Automated exception event handler for resolving shipping exceptions" (OTHER, patent); Oracle Fusion Shipping Exceptions x4 (OTHER); AfterShip 5 steps (VENDOR); FreightWaves (OTHER); AfterShip help docs x3 (VENDOR); nshift.com "shipping automation delivery exceptions" (VENDOR); bringg.com (VENDOR); locus.sh (VENDOR). Read: vendor docs and ERP docs; same mixed-mode problem.

### 1.4 shipment delay automation
zapier.com templates x2 (VENDOR, workflow template); lantern.splunk.com shipping delay detection (VENDOR); docs.datarobot.com late shipment prediction x2 (VENDOR, ML); eesel.ai AI for shipping delay notifications (VENDOR); sendcloud.com delay email templates x2 (VENDOR); starshipit.com causes (VENDOR); blueyonder.com causes (VENDOR); taskade.com (VENDOR template); n8n.io reroute delayed shipments workflow (VENDOR template); kumo.ai delay prediction (VENDOR, ML). Read: split between no-code alert recipes and ML delay prediction. Few process pages.

### 1.5 failed delivery management
parcellab.com how to manage failed deliveries x2 (VENDOR); help.usenash.com (VENDOR doc); USPTO redelivery patents x2 (OTHER); Adobe Campaign, GitHub webhooks, IBM, Omni docs (OTHER, unrelated meaning: email/webhook delivery failures); NetSuite community (OTHER, forum); golocad.com glossary (VENDOR); freightwaves.com last-mile failures (OTHER); help.eshopbox.com (VENDOR doc, India). Read: ambiguous; about half the results are software "delivery failure" meanings. Weak primary candidate.

### 1.6 delivery exception workflow
QuickBooks x2; USPTO patent; Oracle x2; AfterShip 5 steps; Bringg; ASCM; Shopify; 17TRACK; DHL glossary; ShipBob; Shipium; ShipStation alerts guide; ShipMonk; eLogii; ClickUp knowledge-base template; ClickPost; Routific; FedEx Canada FAQ (CARRIER DOC); Bigblue help. Read: nearly identical to 1.2, dominated by definitional pages.

### 1.7 logistics exception management
logisticsmgmt.com (OTHER, trade press); Oracle (OTHER); infios.com (VENDOR, TMS); locus.sh (VENDOR); freightwaves.com (OTHER); loginextsolutions.com (VENDOR); logisticsviewpoints.com "Anatomy of a Supply Chain Exception" (EDUCATIONAL/trade); aftership.com (VENDOR); GitHub/npm "logistics-exception-management" skill files (OTHER); supplychainbrain.com (OTHER); yalantis.com management-by-exception (AGENCY/SERVICE, software dev shop); arcweb.com Autonomous Exception Management (OTHER, analyst); onerail.com (VENDOR); beacon.com (VENDOR); etowertech.com (VENDOR). Read: freight, TMS and supply-chain intent. Overlaps the site's /products/industry-specific-ai-automation/ai-logistics-automation page. Not this article's SERP.

### 1.8 automated carrier tracking alerts
IBM Sterling TMS alert docs x3 (OTHER, TMS docs); chrobinson.com "How Carriers Can Resolve Tracking Status Alerts" x6 locales (OTHER, broker guide for carriers); shopify.com shipping notifications (EDUCATIONAL); zapier.com templates x4 (VENDOR template); help.shippypro.com internal alerts (VENDOR doc); shipstation.com (VENDOR); enveyo.com alerting (VENDOR). Read: freight broker/TMS alerts plus no-code templates. Not a target.

### 1.9 AI shipment tracking
v7labs.com agent (VENDOR); dhl.com AI in logistics (CARRIER content); bdc.ca (EDUCATIONAL, bank); supplychaindive.com sponsored (OTHER); zapier.com (VENDOR); berkeley.edu RouteAI student project (OTHER); fareye.com (VENDOR); dev.to (OTHER); clickpost.ai (VENDOR); loginextsolutions.com x2 (VENDOR); shipwell.com (VENDOR); wismolabs.com (VENDOR); linbis.com x2 (VENDOR); cogoport.com listicle (DIRECTORY/LISTICLE); lyzr.ai (VENDOR); aviationpros.com (OTHER, air cargo news). Read: visibility-platform and freight tracking intent. Not a target.

### 1.10 non-delivery report automation
Microsoft, clean.email, MSDN, sparkmailapp, retarus, ManageEngine, Trellix, Palo Alto, Mailgun, Exchange Online, Wikipedia "Bounce message" (OTHER, email bounce meaning); help.delhivery.com SmartNDR, shiprocket.in, eshopbox.com, clickpost.ai x2, wareiq.com, qikink.com (VENDOR, India COD courier meaning). Read: two unrelated meanings; the shipping meaning is India-market courier/COD vocabulary. Avoid.

### 1.11 what is a delivery exception
shopify.com x2; quickbooks.intuit.com x2; lot.dhl.com; shipbob.com x3; aftership.com; routific.com; fedex.com x2 (CARRIER DOC); clickpost.ai; trackingmore.com. Read: pure definitional intent, a mix of consumers checking a parcel and merchants. A short plain-language definition in the article is enough; do not target.

### 1.12 shipment exception management
docs.oracle.com x2 (OTHER); aftership.com 5 steps (VENDOR); 17track.net recurring problems (VENDOR guide); aftership.com agent (VENDOR); locus.sh (VENDOR); freightwaves.com (OTHER); mercurygate.com glossary (VENDOR, TMS); help.delhivery.com B2B exceptions (VENDOR); qad.com (VENDOR); windward.ai (VENDOR, maritime); shipium.com (VENDOR); cdata.com shippingexceptions table (OTHER); ncosc.gov (OTHER); lot.dhl.com (CARRIER glossary); globaltrademag.com (OTHER); quickbooks.intuit.com; eliteextra.com (VENDOR). Read: process-and-workflow intent ("identify, investigate, respond, act, track"), mixed parcel/freight/ERP.

### Cross-SERP observations
- No AGENCY/SERVICE or integrator page appears in any of the core queries except Yalantis (software dev shop) on "logistics exception management". The SERPs are vendor-dominated. A vendor-neutral implementation guide (how to build the workflow across tools you already have) is an open slot.
- AfterShip appears in 7 of the 12 SERPs. 17TRACK has a dense cluster of low-sell guides (delivery exception management, recurring problems, carrier status normalization, unknown carrier events, normalized vs original status, delivered-but-not-received, failed-delivery templates, proactive notification timeline). 17TRACK is the strongest content competitor on technical depth.
- "Delivery exception" is the carrier's word (FedEx, UPS, DHL glossaries). "Shipment exception" and "shipping exception" are the operator's words in vendor titles (AfterShip, Locus, Gmelius, MercuryGate, Oracle).

## 2. Pages read in full (N = 10)

### P1. AfterShip Help Center: Handle exception shipments with AfterShip Agent
URL: https://support.aftership.com/en/tracking/articles/15441341-handle-exception-shipments-with-aftership-agent
- **Covers:** a product help article. The agent detects exception shipments, investigates, recommends actions, and a human approves (it runs in "Copilot mode", so every action needs approval). Exception tasks page, custom exception types, task grouping rules, 9 FAQs. Availability: Enterprise and Premium plans, limited general availability.
- **Structure:** Overview, demo video, what the agent does, 7-step review workflow, tasks page, custom exception types, task grouping rules, FAQ.
- **Explains well:** concrete exception types (default carrier sub-status exception, stuck in transit, pre-transit delay, delayed, potentially lost; custom examples: no movement, slow standard shipping, carrier stall). Condition fields (shipment status, days without tracking updates, transit time in days, carrier, carrier service, shipping method). A shipment is flagged only when all conditions match. A shipment can belong to only one active task, and grouping uses exception type, carrier, carrier service and tracking event. This is the clearest dedupe/grouping description in the set.
- **Misses:** carrier code normalization, raw event retention, weekend or customs logic in thresholds, confirmed vs predicted distinction, data model, metrics, worked example, delivered-but-not-received, when not to automate. Product-specific; not transferable without AfterShip.

### P2. LateShipment.com: Delivery exception playbook
URL: https://www.lateshipment.com/blog/delivery-exception-playbook/
- **Covers:** definition, root-cause categories, impact (WISMO, CSAT, carrier refund exposure), a 5-step protocol (detect, triage, proactive communication, escalate and correct, post-resolution audit) with separate ops and CX actions per step, how to automate, product pitch, 4 FAQs.
- **Explains well:** the ops/CX split per step; tying each cause (address, recipient, carrier operations, weather, customs) to a different response; some response timeframes (same-day outreach for damage and past-EDD; 24 hours for address and operational issues; 48-hour check-in cadence).
- **Misses:** rules vs AI, the FedEx/UPS code reference table it promises in the intro (not on the page), data model, dedupe, multi-package, metric formulas, delivered-but-not-received, rollout, limits of automation (it argues automation is "the only way to scale").
- **Quality problems:** unsourced statistics (5–12% of parcels generate an exception; ~70% of post-purchase contacts are WISMO; up to 72% WISMO reduction; 84% of customers won't return), a 15-day claim window stated without source, and a leftover "Lorem ipsum" placeholder. Do not reuse any of these figures.

### P3. 17TRACK: Delivery Exception Management: How to Handle Failed and Delayed Deliveries before Customers Complain
URL: https://www.17track.net/en/blog/delivery-exception-management-how-to-handle-failed-and-delayed-deliveries-before-customers-complain
- **Covers:** carrier exception vs customer-facing delay, one working record per shipment needing attention, prioritization by harm that can still be prevented, a 5-step resolution loop (confirm facts, assign owners, take the smallest useful action, escalate with evidence, set the next checkpoint), when to notify, replace/refund/keep investigating, technology supports ownership, measurement, FAQ, sources.
- **Explains well:** the strongest operational page in the set. Keeps the carrier's original event text next to the standardized status; stores event time and receipt time; keeps order distinct from shipment and links a replacement to the original case; separates case owner from action owner; notifies customers only when the information changes their decisions; warns against universal waiting periods and against presenting estimates as guarantees; closes a case only when the customer outcome is recorded. No statistics.
- **Misses:** AI vs rules (barely mentioned), mapping method, numeric thresholds, idempotency and out-of-order mechanics (mentions a late-arriving scan only as a test case), delivered-but-not-received, rollout or shadow mode, worked timeline, metric formulas.

### P4. 17TRACK: Shipping exception management: how to identify and fix recurring problems
URL: https://www.17track.net/en/blog/shipping-exception-management-how-to-identify-and-fix-recurring-problems
- **Covers:** what counts as an exception, why recurring exceptions are process problems, a 5-step process (baseline, normalize carrier statuses into operational categories, owner and response rule, communicate at the right point, close and record outcome), finding recurring problems, prioritizing by impact, metrics, prevention, FAQ.
- **Explains well:** baselines should vary by service, origin, destination and calendar; confirmed events vs inferred risk signals with confidence levels; timestamps may reflect recording, transmission or display time; a tracking API cannot correct addresses, clear customs or guarantee delivery.
- **Misses:** AI, dedupe, multi-package, numeric thresholds, formulas, worked example, delivered-but-not-received, rollout.

### P5. Locus: Shipment Exception Management Software: An Ops Playbook
URL: https://locus.sh/blogs/shipment-exception-management-software/
- **Covers:** 3-stage playbook (proactive alerts, automated response playbooks, SLA recovery), live dispatch re-sequencing, product section, buyer evaluation questions, metrics list, FAQ.
- **Explains well:** signal tiers (informational, at-risk, actionable, critical) and a three-level governance model (automated for low-risk repeatable actions, dispatcher approval for commercial or SLA-sensitive decisions, manager review for ambiguous or high-impact cases). Retail compliance chargeback framing.
- **Misses / mismatch:** it is a last-mile fleet page (routes, stops, drivers, re-sequencing). A merchant shipping through UPS/FedEx/USPS cannot re-sequence the carrier's route. No normalization, dedupe, multi-package, data model, formulas, delivered-but-not-received, rollout. Vendor-reported figures (99.5% on-time SLA adherence, $320M+ savings) and an inconsistent Gartner claim ("seven consecutive years" vs "5 consecutive years").

### P6. Shipium: What Is a Delivery Exception? A Logistics Leader's Guide to Detection and Response
URL: https://hub.shipium.com/?p=1207
- **Covers:** impact, causes (internal, external, customer-related), six exception types, detect/prevent/respond, 5-step response (classify, triage, engage carriers, communicate, close the loop), product pitch.
- **Explains well:** cause taxonomy; claim of detecting risk before the carrier issues a formal exception. Cites linked sources (VML Future Shopper 2024, McKinsey handoffs, project44 peak on-time data) plus a self-reported 95.4% figure.
- **Misses:** everything operational (thresholds, normalization, dedupe, data model, formulas, worked example, delivered-but-not-received, rollout, limits). Proofreading problems (date mismatch, stray "&").

### P7. Perform.AI (formerly Parcel Perform): Delivery exception management glossary
URL: https://www.perform.ai/glossary/delivery-exception-management (301 from parcelperform.com)
- **Covers:** definition, causes, how AI anomaly detection works (baseline, compare, alert), why post-purchase monitoring matters, product pitch, FAQ.
- **Explains well:** states that carriers use different event codes and must be normalized into one format before detection works; delay vs exception distinction in the FAQ.
- **Misses:** raw retention, dedupe, multi-package, data model, formulas, example, delivered-but-not-received, rollout, limits. Unsourced stats ("1 in 10 retail shipments" in peak, "$8.01 per contact" attributed to Gartner without year, "55% of consumers" attributed to Capgemini without year). Do not reuse.

### P8. nShift: Shipping automation moves to delivery exceptions (2027 report, trend 7)
URL: https://nshift.com/blog/shipping-automation-delivery-exceptions
- **Covers:** AI needs access to shipment data; an exception starts with an alert and three steps follow (with a table of what software can take on vs what a person decides); automating one step moves the bottleneck; integration work is part of the AI case; 2027 moves; FAQ.
- **Explains well:** the clearest "software vs person" split per step; read-only AI answers differ from permission to act; keep rebookings and refunds with people until smaller steps prove out; measure the whole exception across departments, not one team. Hundreds of carrier statuses mapped to seven categories. Cites McKinsey, Gartner, BCG and Eurostat with names and dates, plus a vendor case study (50% fewer delivery questions, vendor-reported).
- **Misses:** data layer depth (retention, mapping method, dedupe, ordering, multi-package), only one threshold example (no new scan in 48 hours), formulas, worked example, delivered-but-not-received, shadow mode.

### P9. Gmelius: Shipment Exception Automation: How to Streamline Logistics Email Coordination
URL: https://gmelius.com/blog/shipment-exception-automation
- **Covers:** four-layer inbox workflow (classify on arrival, route and assign, draft response, track/escalate/report patterns), a sample exception day, exception types, why solo AI writing tools don't solve coordination, 5 setup steps.
- **Explains well:** the only full timeline example (a 6:47am carrier delay email through classification, assignment, drafting, tracking); concrete response-deadline thresholds (nudge after 2 hours without carrier reply; escalate a customs hold after 4 hours of silence).
- **Misses / mismatch:** freight and import/export email coordination (LTL, bills of lading, customs brokers), not parcel e-commerce tracking events. No normalization, dedupe, data model, formulas, delivered-but-not-received, limits. It also overlaps the site's own shared-inbox and support-triage articles, so its inbox-classification angle should not be copied.

### P10. ShipBob: What is a Delivery Exception? Impact + How to Solve & Avoid
URL: https://www.shipbob.com/blog/delivery-exception/
- **Covers:** meaning, business impact, 8 causes (customs, holidays, weather, labels, no one home, documentation, security, animal interference), prevention, per-carrier notes (FedEx, UPS, USPS, DHL), 3 responses (contact carrier, contact customer, refund or resend), product section, FAQ.
- **Explains well:** plain-language definition for merchants; per-carrier wording. Cites Loqate figures (62% of shoppers have experienced a delivery exception; 78% expect the retailer to resolve it; about 1 in 20 orders never reach the correct address).
- **Misses:** every automation and data topic in the gap table. Generic prevention list.

### Pages not readable (not counted)
- aftership.com/blog/shipping-exception-management (403). Snippets: defines exception management as identify, investigate, decide, act, track to resolution; says teams need context and flexibility, not just automation; mentions a check that prevents duplicate refunds or reshipments.
- aftership.com/blog/exception-handling-agent (403). Snippets: the agent gathers order history, tracking events and carrier performance and drafts a resolution for approval; marketing claims 58% faster resolution and 25% fewer WISMO tickets (vendor-reported).
- fedex.com delivery-exception FAQ (en-us) returned an access-denied page. Search snippets quote FedEx: "an unexpected event is delaying the delivery of your package" and that an exception "doesn't necessarily mean that your shipment will arrive late". Verify on a reachable FedEx locale before quoting in the article.

## 3. Gap table (N = 10 pages read in full)

"Full" = the page explains the topic with enough detail to act on. "Partial" = mentioned or implied without method. Counts are mine, from the page reads above.

| Topic | Full | Partial | None | Notes |
|---|---|---|---|---|
| Rules vs AI separation (what deterministic rules decide vs what AI interprets/drafts) | 0 | 5 (P1, P5, P7, P8, P9) | 5 | nShift's software-vs-person table is closest but is about people, not rules vs models. No page says "thresholds, deadlines, permissions and dedupe are rules; AI reads free text and drafts". |
| Carrier code normalization across carriers | 1 (P7, concept only) | 4 (P2 promised only, P3, P4, P8) | 5 | No page shows a mapping table with examples or an "unknown code" fallback. (17TRACK covers this in separate articles outside the set.) |
| Keeping raw carrier events alongside normalized status | 1 (P3) | 3 (P4, P5, P9) | 6 | Only P3 also records receipt time vs event time. |
| Stalled-shipment thresholds that vary by service level, weekends/holidays and customs | 0 | 5 (P1, P2, P3, P4, P7) | 5 | P1 lets you set days per carrier service; P4 says baselines should vary by service and calendar; nobody gives a worked threshold table or business-day logic. |
| Carrier-confirmed delay vs predicted risk | 0 | 6 (P1, P3, P4, P5, P6, P7) | 4 | P4 comes closest (confirmed vs inferred with confidence levels). None ties the distinction to what may be said to customers. |
| Case dedupe / idempotency / out-of-order events | 0 | 3 (P1 grouping, P3 test case, P4 timestamp caution) | 7 | No page explains event idempotency keys, late or out-of-order scans reopening or closing cases, or "one open case per shipment per exception type". |
| Multi-package and partial shipments | 1 (P3) | 0 | 9 | |
| Data model / schema (shipment, event, case, action, message) | 0 | 2 (P3, P4 field lists) | 8 | |
| Metrics with formulas | 0 | 0 | 10 | Metrics are named in about six pages (detection time, resolution time, exception rate, WISMO share, CSAT); no formulas anywhere. |
| Worked example with timeline | 1 (P9, freight email) | 1 (P5) | 8 | 0 of 10 for a parcel e-commerce timeline. |
| Customer communication rules (don't notify on every scan) | 2 (P3, P4) | 7 | 1 | Most pages say "be proactive" without saying when not to send. |
| "Delivered but not received" investigation | 0 | 0 | 10 | Exists only in consumer/merchant help pages (17TRACK consumer article, Printful, Reverb, retailer help centers) found in search. |
| Implementation roadmap / shadow mode | 0 | 3 (P1 approval mode, P8 pilot warning, P9 setup steps) | 7 | No page describes running detection in shadow before customer messages go live. |
| When NOT to automate | 0 | 3 (P3, P5, P8) | 7 | P2 argues the opposite. |

### Top gaps to exploit (ranked by absence and value)
1. Metrics with formulas: 0/10.
2. Delivered-but-not-received investigation inside an exception workflow: 0/10.
3. Data model / schema: 0/10 full (2 partial).
4. Dedupe, idempotency and out-of-order events: 0/10 full (3 partial).
5. Stalled thresholds by service, business days and customs: 0/10 full (5 partial).
6. Rules vs AI separation: 0/10 full (5 partial).
7. Shadow mode / rollout: 0/10 full (3 partial).
8. When not to automate: 0/10 full (3 partial).
9. Confirmed delay vs predicted risk tied to customer wording: 0/10 full (6 partial).
10. Parcel worked example with timeline: 0/10 (1 freight email example).
11. Multi-package handling: 1/10. Raw event retention: 1/10. Carrier normalization with method: 1/10 (concept only).

## 4. Weak or generic content not to copy
- Unsourced or vendor-only statistics: LateShipment (5–12%, ~70% WISMO, 72%, 84%, 15-day window), Perform.AI ("1 in 10", "$8.01 per contact", "55%"), Locus (99.5%, $320M+), AfterShip (58%, 25%, "up to 95%" EDD accuracy), ClickPost ("automate 90%"), Shipium (95.4%), parcelLab ("$17.20 per failed delivery", "10% of orders"), Sendcloud ("11 hours faster"), ShippyPro ("50 to 80%"). None of these should appear in the article.
- Generic cause lists (weather, holidays, "animal interference") repeated across ShipBob, Shipium, Perform.AI, Routific and others. One short plain-language table is enough.
- Fleet re-sequencing advice (Locus, Bringg, DispatchTrack, Wise Systems): not available to a merchant using parcel carriers.
- Inbox-classification framing (Gmelius): overlaps the site's support-ticket-triage and shared-inbox articles.
- "Automation is the only way to scale" framing (LateShipment) and "AI agent resolves it before customers feel it" framing (AfterShip). The article should separate detection, investigation and resolution, and say what stays human.
- Promised-but-missing reference tables (LateShipment's FedEx/UPS code table). If the article shows a carrier mapping table, it must be illustrative and labeled as such, or verified against carrier developer docs.
- Carrier-specific claim windows and deadlines quoted secondhand (USPS 15–60 days via eesel; "15-day" via LateShipment). Verify on carrier pages (UPS file-a-claim, FedEx claims, USPS) or leave out.

## 5. Positioning implications for the article
- Write as a vendor-neutral process and build guide for retailers and 3PL-light fulfillment teams that ship through parcel carriers, using the tracking source they already have (carrier APIs, a tracking aggregator, or a shipping platform) as input. That angle is missing from a vendor-dominated SERP.
- Lead with the detection / investigation / resolution split and the rules-vs-AI table, then the data model, thresholds, dedupe, communication rules, delivered-but-not-received, metrics with formulas, a worked parcel timeline, shadow-mode rollout and limits.
- Keep clear of freight/TMS/EDI 214 (site product page owns it), inbox triage (support triage article owns it), returns (returns article owns it) and chargebacks (chargeback article owns "item not received" disputes; link to it at the point where a delivered-but-not-received case becomes a card dispute).
