# 02 - Competitor research: "ecommerce returns automation"

Planned article: "Ecommerce Returns Automation: How to Automate Returns from Request to Refund"
Primary keyword: ecommerce returns automation
Research date: 16 Dec 2026

## Method and limits

- 10 pages read: the 6 required pages plus 4 found with standard web searches for "ecommerce returns automation", "automated returns management", "RMA workflow automation" and "AI returns management".
- HTTP status was checked with curl (IPv4, follow redirects). All 10 returned 200. The Parcel Perform URL from the search results returns a 301 to perform.ai, and the final perform.ai page returns 200.
- Page content was read with WebFetch, which returns a model summary rather than raw HTML. The heading outlines and figures below come from those summaries. **Re-check any figure on the live page before quoting it.** Nothing in this file should be cited as a fact in our article. Each statistic is recorded only to show what competitors claim.
- Labels used: **[vendor]** means the figure comes from the publisher's own product or customer data. **[unsourced]** means no source is given. **[3rd-party: X]** means the page names source X. That does not mean we have verified X.
- Gorgias, Zendesk, Salesforce and Narvar did not have a returns-automation guide in the top results for these queries. Their positions appear here only through the eesel comparison (page 5). AfterShip ranked with a product page ("automation rules"), not a guide, so it was not analysed.

---

## 1. Shopify blog: "How Ecommerce Returns Management Works in 2026"

- URL: https://www.shopify.com/blog/ecommerce-returns-management (HTTP 200)
- Date: published and updated 30 Nov 2026. Author: Mina Son. About a 12-minute read.
- Main keyword: "ecommerce returns management". It also ranks for "ecommerce returns automation" and "automated returns management".
- Intent: informational guide with commercial support (Shopify built-in returns, Loop app).
- Structure:
  - H2 What is ecommerce returns management? (separates it from reverse logistics)
  - H2 Why ecommerce returns management matters in 2026 (margin, inventory, CX, fraud)
  - H2 How ecommerce returns management works
    - H3 Return initiation and eligibility
    - H3 RMA, labels, and customer communication
    - H3 Inspection, grading, and disposition
    - H3 Refunds, exchanges, and store credit
  - H2 How to build an ecommerce return policy
  - H2 How to automate ecommerce returns management with Shopify
    - H3 Start with built-in Shopify returns and exchanges
    - H3 Add returns apps when complexity grows
  - H2 Ecommerce returns management best practices
  - H2 FAQ (5 H3s: reducing returns; returns management vs reverse logistics; free returns; when to use a returns app; how exchanges retain revenue)
- Workflow detail:
  - Pre-approval checks: return window, final-sale status, condition, who pays return shipping, fraud or abuse flags.
  - RMA number on approval. Shopify return labels only when both the location and the customer address are in the US or Canada. Merchants can also upload a label, add tracking, or choose "no shipping required".
  - Inspection before refund "when needed".
  - **Table:** 7 return conditions mapped to an action (restock, repackage, replace packaging, refurbish, liquidate, recycle, dispose).
  - Refund vs exchange vs store credit is framed financially. Returnless refunds are suggested for low-value items.
  - Refund timing: none given. It only says the policy should state that refunds start after receipt and inspection.
  - No status model. Partial returns and missing parcels are not covered.
- AI: none in the returns content. No limits on refund authority are discussed.
- Claims (as stated on the page):
  - 79% of shoppers abandon if their preferred return method isn't offered. [3rd-party: DHL 2025]
  - 15.8% of annual sales returned in 2025, totalling $849.9bn. [3rd-party: NRF]
  - 82% say free returns are important. [3rd-party: NRF]
  - 40% / 40% of retailers that charge for returns cite processing and carrier costs. [3rd-party: NRF 2025]
  - 59% of brands resell 11-50% of returns. [3rd-party: Radial and Two Boxes]
  - 84% prefer box-free, label-free returns. [3rd-party: Happy Returns 2025, a returns vendor]
  - About 9% of returns are fraudulent. [3rd-party: NRF]
  - 90% check the return policy and 76% won't rebuy after a bad return. [3rd-party: Narvar 2025, a returns vendor]
  - Princess Polly: 55% fewer out-of-stocks and $1.23 upsell per return. [vendor: Shopify/Loop case study]
- Weak or missing: no status model, no refund-trigger rule, no partial returns, no duplicate-refund controls, no lost-parcel handling, no human-approval rules, no metrics definitions.
- Focus: **full lifecycle**, policy- and operations-led. Logistics is covered only at the level of labels and carriers.

## 2. Shopify Help: "Processing and managing returns"

- URL: https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/processing-returns (HTTP 200)
- Date: none shown.
- Main keyword: "process return Shopify". Navigational and instructional intent (help doc).
- Structure (H2): Process a return / Issue a refund for return items / Remove return items from a return / Cancel a return / Open a return / Close a return.
- Workflow detail (useful primary-source facts about the platform, to re-verify before use):
  - Cards are labelled "Return in progress" and "Return closed". Exchange items sit as "Unfulfilled".
  - A return can be processed partially or in full after items are received and inspected. Restock location is chosen per item.
  - The restocking fee depends on how many items are processed. The return shipping fee applies the first time the return is processed. Shipping can optionally be refunded.
  - Refund "Now" (Process and refund) or "Later" (Process return). A refund can be issued separately later.
  - Refund methods: original payment, store credit, or both. Store credit can have an expiry date. Staff need separate permissions for each refund method.
  - Exchange items awaiting payment are held. The merchant can release the hold.
  - Cancel only if the return is open, not refunded or restocked, has no label, and its fulfillment is not cancelled.
  - Items never sent back can be removed. Items already refunded or restocked cannot.
  - A return closes automatically when every item is processed and restocked.
- Tables, FAQs, statistics, AI, automation: none.
- Weak or missing (for our purpose): explains admin clicks only. It does not say when to refund, who approves, or how to automate.
- Focus: **admin processing step only** (receipt to refund).

## 3. Shopify Help: "Managing self-serve returns and cancellations"

- URL: https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/management (HTTP 200)
- Date: none shown.
- Main keyword: "Shopify self-serve returns". Instructional intent.
- Structure (H2): Approve a return request / Decline a return request / Resolve a cancellation request / Decline a cancellation request.
- Workflow detail:
  - Requests need the Orders permission. The Orders page can be filtered by "Customer request". Return requests appear in a "Return requested" card.
  - Approval steps: review request; optionally edit restocking or return shipping fee; optionally add exchange items or discounts; choose a label option (Shopify label, uploaded label, or no shipping required); approve. The customer gets a confirmation email.
  - Decline: choose an internal decline reason (not shown to the customer) and send a message, which is emailed.
  - After receipt: inspect, refund and restock. No refund timing is given.
  - A cancellation request does not cancel the order by itself. Declines are logged on the admin timeline with the staff name.
- Not covered: auto-approval, RMA, store credit, partial-return guidance, AI, statistics.
- Weak or missing: no eligibility rules and no automation. Approval is manual, per request.
- Focus: **request approval step** (support/admin).

## 4. 17TRACK: "How to Automate Ecommerce Returns from Request to Refund"

- URL: https://www.17track.net/en/blog/how-to-automate-ecommerce-returns-from-request-to-refund (HTTP 200)
- Date: published 8 Dec 2026. No updated date.
- Main keyword: "automate ecommerce returns" / "request to refund". **Its title is almost identical to our planned title.** This is the closest direct competitor.
- Intent: informational how-to with commercial intent (promotes 17RETURNS).
- Structure:
  - Intro: automate predictable returns and route exceptions to people
  - H2 Map the return before choosing automation rules
    - 1. Make return requests structured and self-service
    - 2. Turn policy into rules with explicit exceptions
    - 3. Issue the right instructions and follow the return shipment
    - 4. Decide when to refund, exchange, or inspect
    - 5. Make the refund reliable, not merely fast
  - H2 Choose a tool against the workflow, not a feature checklist (includes a list of test cases)
  - H2 Launch in stages and measure exceptions
  - H2 FAQ: Should every return be approved automatically? / Should a refund start when the customer prints a label? / What if tracking says delivered but the warehouse can't find it? / Can automation handle partial refunds and exchanges? / What is the first step for a small store?
  - Sources (two 17RETURNS vendor pages only)
- Workflow detail (the strongest among the pages reviewed):
  - Flow: request, eligibility, approve/review/decline, instructions, shipment, receipt, inspection if needed, resolution, notification.
  - Treats label created, carrier acceptance, carrier delivery and warehouse receipt as distinct events.
  - Warehouse outcomes: as expected, condition issue, wrong item, not found. A mismatch pauses automatic resolution.
  - Refunds are calculated from the actual transaction (partial returns, discounts, tax, shipping, prior refunds), not current prices.
  - One refund request per order item and case. Records the payment response, handles pending and failed states, and prevents duplicates.
  - Exchanges check inventory before promising a replacement and need a fallback option.
  - Says which system is authoritative for refunds.
  - Not covered: RMA by name, store credit, refund timeframes (it advises against promising bank-posting times), a full lost-parcel process.
- Tables and diagrams: none (hero image only).
- AI: not discussed. It routes exceptions to a person and authorises refunds on a defined event through one execution path.
- Claims: no statistics. Banner says 17RETURNS can "reduce support costs and retain more revenue". [vendor, unsourced]
- Metrics suggested (named, not defined): request-to-decision time, receipt-to-resolution time, cases awaiting review, duplicate or failed refund attempts, status-related contacts.
- Weak or missing: no tables, no examples, no approval matrix, no metric formulas, no AI section, no store credit, no lost-parcel procedure. Its sources are vendor pages only.
- Focus: **full lifecycle**, strongest on logistics handoffs and refund integrity.

## 5. eesel AI: "The 11 best AI for ecommerce returns in 2026"

- URL: https://www.eesel.ai/blog/best-ai-for-returns (HTTP 200)
- Date: published 17 Jul 2026, updated 15 Dec 2026. Prices are stated as checked in December 2026. Author works for eesel (disclosed). About a 24-minute read.
- Main keyword: "best AI for returns". Commercial-investigation listicle.
- Structure: TL;DR / What "AI for returns" means (logistics vs conversation) / How I picked / comparison table / quiz / 11 tool H2s (eesel, Gorgias, Richpanel, Yuma, Zendesk AI, Loop, ReturnGO, AfterShip Returns, Narvar, ReturnLogic, Manifest AI) / Can a support AI and a returns platform work together? / What it actually costs / eesel CTA / FAQ (7: best AI; cost; free option; can AI handle returns and refunds automatically; best on Shopify; can a returns platform answer emails; do I need a returns platform if I have an AI helpdesk).
- Workflow detail: splits the market into **support AI (conversation)** and **returns platforms (logistics)**. The conversation flow is read order, check window and policy, then issue label and refund, draft, or escalate. Inspection, partial returns and disposition get little or no treatment. Narvar's agent is mentioned for missing-package claims.
- AI and refund authority (the most explicit of all pages): recommends refund value caps, approval before refund, draft mode first and simulation on past tickets. It cites Yuma "Hard Limits", eesel ask-first or approval settings, Richpanel copilot mode and Gorgias AI refunds (not on Starter). In the Question Beauty example, refund decisions stayed with a person.
- Claims: almost all **[vendor]**, taken from each tool's own site. Examples: eesel 85%+ tier-1 resolution; Gorgias "40% of Shopify brands" and 57%/50% returns automated; Richpanel Ridge 70% cost per ticket; Loop 76% fewer WISMO tickets; ReturnGO 39% retained revenue; AfterShip 50% revenue retained; Narvar 60% retained and 40% savings; ReturnLogic 30% fewer returns. Pricing per vendor, with a worked cost example for 2,000 tickets a month. None are independently verified.
- Weak or missing: no end-to-end process, no inspection-before-refund logic, no status model, and the content is self-promotional.
- Focus: **support conversations** (plus a tool-buying guide).

## 6. Workhint: "AI Returns Management Workflow for Ecommerce Teams"

- URL: https://blog.workhint.com/blog/ai-returns-management-workflow/ (HTTP 200)
- Date: published 20 Aug 2026. No updated date. Author: Mia Ali.
- Main keyword: "AI returns management workflow". Informational intent with a soft vendor pitch.
- Structure: What's in this article / Why AI returns management workflow design matters / The core AI returns management workflow / Use AI for interpretation, not unchecked authority / Ground returns AI in the right knowledge / Build the workflow before choosing software / Common mistakes to avoid / Where Workhint fits / FAQ (4: what is it; can AI approve returns automatically; what to measure; does it replace support) / Conclusion.
- Workflow detail: **a 6-row control table** with columns step / AI role / control rule / business owner. Rows: intake (support), eligibility (operations), risk review (fraud/ops lead), resolution routing (support manager; automated refunds limited by amount, category and risk score), logistics and inventory (warehouse; no restock before inspection), refund and reporting (finance). It lists resolution paths but has no RMA, refund timing, partial returns or missing parcels.
- AI: interpretation, classification, summarising, risk flags and drafting. It explicitly says AI should not be the authority for refund policy, fraud action, write-offs or exceptions. Hard policy facts are checked deterministically. Low, medium and high risk tiers.
- Claims: $849.9bn projected 2025 returns [3rd-party: NRF]. NIST AI RMF, AWS (RAG) and FTC consumer guidance are cited as frameworks, not statistics. General assertions are [unsourced].
- Weak or missing: abstract. There are no testable rule examples, no worked case, no metric definitions, and no handling of integration failures or duplicate refunds.
- Focus: **full lifecycle, governance-weighted**.

## 7. ReturnGO: "The Complete Guide to eCommerce Returns Automation"

- URL: https://returngo.ai/complete-guide-to-returns-automation/ (HTTP 200). Found via the "ecommerce returns automation" search.
- Date: published 6 Apr 2025 (Rebecca Lazar). No updated date.
- Main keyword: "ecommerce returns automation" (exact match). Informational intent with a strong vendor pitch.
- Structure: What is returns automation? / Benefits (H3: efficiency, costs, CX, ROI) / Key features (H3: label generation, integrations, portal, tracking, automation rules, analytics) / How to implement (5 steps) / Case studies (One Project, Travelpro) / Future (AI, circular economy, omnichannel) / CTA.
- Workflow detail: rules are Trigger > Condition > Action. Triggers: item validation, RMA approval, in transit, received. Actions: auto-refund, auto-exchange, auto-approve, auto-mark done. Exchanges are released when the item is in transit (via a Shopify draft order). Store credit is offered and can be auto-approved. Notifications go out at request, receipt and refund. There is no inspection detail, no partial returns, and no refund timing.
- AI: presented only as a "future" trend (insights, personalised incentives). No limits on refund authority are stated.
- Claims: 65% say refund speed affects where they buy [3rd-party: Trustly]; 80% of companies use or plan automation [3rd-party: IBM 2021, dated]; 78% use multiple channels [3rd-party: Salesforce]; Travelpro 20 min to 90 s per return [vendor case study]; fewer errors and less fraud [unsourced].
- Weak or missing: feature list rather than process, and **refund-on-transit is presented without discussing its risk**. No exceptions handling.
- Focus: **full lifecycle at a feature level**, with a CX/ROI emphasis.

## 8. Loop Returns: "How automated returns improve ecommerce business efficiency"

- URL: https://www.loopreturns.com/blog/automated-returns-improve-ecommerce-business-efficiency/ (HTTP 200)
- Date: published 28 Nov 2023 (Kelli Trapnell). No updated date. **Stale.**
- Main keyword: "automated returns". Informational and commercial intent.
- Structure: H2 What are automated returns? / H2 Key benefits (5 bold items: fewer support demands via portal; guided recommendations; reverse logistics savings via workflows; returns data insights; customised return options) / H2 The bottom line.
- Workflow detail: contrasts manual (agent sets up RMAs, multiple contacts) with portal self-service and rules-based eligibility. Exchange suggestions with price difference credited or debited. Store credit "immediately" on initiation. Keep-the-item, recycle or donate when return shipping isn't cost-effective. Label or drop-off. Covers no statuses, inspection, refund timing, partial returns or missing parcels.
- AI: none.
- Claims: up to 30% of products returned [3rd-party: Shopify]; returns nearly double in-store rates [unsourced]; reverse logistics costs up to 66% of item cost [3rd-party: Logistics Management]; 9.5bn lbs to landfill [3rd-party: Business Insider 2023].
- Weak or missing: short and promotional. It describes benefits, not a process.
- Focus: **support deflection and logistics cost**.

## 9. LateShipment.com: "Returns Management Automation: The Complete Ops Guide to Eliminating Manual Returns"

- URL: https://www.lateshipment.com/blog/returns-management-automation/ (HTTP 200). Found via the "automated returns management" search.
- Date: "Last updated 24 Mar 2026". The browser title still says "in 2025". About a 26-minute read.
- Main keyword: "returns management automation". Commercial-informational intent.
- Structure: Quick answer / Key takeaways / What is returns management automation? / What manual returns cost your ops team (table) / What automation handles (H3: authorization, labels, multi-warehouse routing, tracking, fraud and policy enforcement, exchange-first, refund and resolution, analytics) / Why ops teams can't stay manual / Benefits (6) / How to automate (8 H3s: self-serve, tracking, policies and workflows, portal, branding, return methods, analytics, integrations) / Conclusion / FAQ (6: what is it; how much it cuts processing time; multi-warehouse routing; fraud prevention; integrations needed; LateShipment pricing).
- Workflow detail: request, policy validation, approve or flag, label, warehouse routing, notifications, receipt and inspection, resolution, inventory update. Resolutions include full or partial refund, store credit, exchange and custom deductions. Frequent returners are flagged for manual review. Lost packages are mentioned only generically. No status list, no refund timing.
- AI: the article describes rules-based automation. The site header promotes an "autonomous AI workforce" (Ellis AI) without describing its refund authority.
- Claims: $103bn return fraud and abuse in 2024 [3rd-party: NRF, no link]; 40% of revenue from repeat customers [3rd-party link]; 85% turn away after a bad return [3rd-party: Klarna]; 92% would rebuy [3rd-party: Invesp]; 33% [3rd-party: Mailmodo]; 70% of returns are size/fit [unsourced]; up to 90% less processing time, 80% fewer tickets, 40% converted to exchanges [vendor, unsourced]; manual vs automated table figures (15-30 min vs <2 min; 25-40 vs 5-8 tickets per 100; 10-15% routing errors vs near zero) [vendor, unsourced]; carriers "1,200+" vs "1,600+" (inconsistent on its own site).
- Weak or missing: unsourced benchmark table, no approval thresholds, no refund-trigger logic, no failure handling.
- Focus: **logistics and operations**.

## 10. Perform.AI (formerly Parcel Perform): "AI Returns Management: How Agents Triage and Route Ecommerce Returns"

- URL searched: https://www.parcelperform.com/insights/ai-returns-management-how-agents-triage-route-ecommerce (301 redirect). Final: https://www.perform.ai/insights/ai-returns-management-how-agents-triage-route-ecommerce (HTTP 200). Found via the "AI returns management" search.
- Date: published 6 Aug 2026. No updated date.
- Main keyword: "AI returns management". Informational intent with a vendor pitch.
- Structure: H2 AI returns management: triaging ecommerce returns / H2 The breaking point for manual returns processing / H2 How AI agents augment the returns queue (H3 How AI triage executes a return) / H2 Building trust after the buy button / H2 Connecting outbound and return data / H2 FAQ (5: what is AI returns triage; reducing reverse logistics cost; preventing fraud; what data AI needs; future).
- Workflow detail: portal intake (order ID, SKU, comments, photos). The AI compares the photo with the comment and checks order history, lifetime value, item value and reason. Outcomes: auto-approve with credit and label, flag damaged items as non-return, or route to a human. High-value items go to a specific warehouse and low-value items to donation. Notifications at approval, drop-off and refund. It names `return_status` / `refund_method` fields without values. No partial returns, no store-credit detail, no missing-parcel workflow.
- AI: **the AI is given authority to auto-approve and issue credit.** Customer lifetime value is used as a decision input. No refund caps, confidence thresholds, override rules or audit trail are stated.
- Claims: "reverse logistics rates projected to reach 24.5% in 2025" [unsourced]; 40% of cart abandoners cite extra costs [3rd-party: Baymard, about purchase checkout, not returns]; 1,100+ carriers and "milliseconds" [vendor].
- Weak or missing: lets AI issue credit with no controls, and uses customer value as a decision input with no fairness or policy discussion.
- Focus: **AI triage (support/logistics hybrid)**.

---

## (a) Summary table

| # | Page | HTTP | Date | Main keyword / intent | Focus | Process depth | AI stance on refunds | Tables / FAQ | Stats quality |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Shopify blog | 200 | 30 Nov 2026 | ecommerce returns management / info + product | Full lifecycle (policy-led) | Medium: stages, disposition table | No AI | 1 table, 5 FAQ | Mostly 3rd-party (NRF, DHL); some vendor (Narvar, Happy Returns, Loop case) |
| 2 | Shopify Help: processing | 200 | none | process Shopify return / how-to | Receipt to refund (admin) | High for clicks, none for policy | None | None | None |
| 3 | Shopify Help: self-serve | 200 | none | Shopify self-serve returns / how-to | Request approval | Medium (manual approve/decline) | None | None | None |
| 4 | 17TRACK | 200 | 8 Dec 2026 | automate returns request to refund / how-to + product | Full lifecycle, logistics events + refund integrity | **High** (events, duplicates, partials) | No AI; exceptions to people; one refund path | 5 FAQ, no tables | None (vendor sources only) |
| 5 | eesel AI | 200 | 17 Jul / upd. 15 Dec 2026 | best AI for returns / commercial listicle | Support conversations + tool buying | Low | **Explicit limits**: caps, approval, draft mode | Comparison table, 7 FAQ | Almost all vendor |
| 6 | Workhint | 200 | 20 Aug 2026 | AI returns management workflow / info | Full lifecycle, governance | Medium (control table) | **Explicit**: AI advisory; rules and people own refunds | 6-row control table, 4 FAQ | Little (NRF); frameworks cited |
| 7 | ReturnGO | 200 | 6 Apr 2025 | ecommerce returns automation / info + product | Lifecycle at feature level | Low-medium (trigger/condition/action) | AI as "future"; auto-refund rules with no limits | None | 3rd-party (Trustly, IBM 2021, Salesforce) + vendor case |
| 8 | Loop Returns | 200 | 28 Nov 2023 | automated returns / info + product | Support deflection + logistics cost | Low | None | None | 3rd-party, partly dated |
| 9 | LateShipment | 200 | upd. 24 Mar 2026 | returns management automation / commercial | Logistics and ops | Medium (feature list) | Rules only; frequent returners to manual review | Manual vs auto table, 6 FAQ | Heavy vendor/unsourced |
| 10 | Perform.AI | 301 then 200 | 6 Aug 2026 | AI returns management / info + product | AI triage | Low-medium | **AI auto-approves and credits**, no controls stated | 5 FAQ | Unsourced + vendor |

---

## (b) Content gap: what an operations manager needs that the ranking pages don't explain well

1. **Eligibility rules written as testable checks.** Every page lists "return window, final sale, condition". None writes them as pass/fail checks with the data field each check reads (order date vs delivery date, SKU tag, prior returns on the same line, region). None gives a test case per rule. 17TRACK suggests test cases but shows none.
2. **Human approval matrix.** Workhint has a risk tier (low/medium/high) and eesel mentions value caps. No page gives a concrete matrix (value band x reason x customer history x item type, mapped to auto / review / decline and who approves). Nobody covers who can override a decline, or how overrides are logged.
3. **Separating conversation automation from process automation.** Only eesel makes the split, and only to sell tools. No page explains that a chatbot answering "where is my refund" is different from the system that decides and executes the refund, or where the hand-off sits. Perform.AI blurs the two by letting a triage AI issue credit.
4. **Refund trigger: what event releases the money.** ReturnGO releases exchanges on "in transit" and Perform.AI credits on approval. Neither discusses the risk. 17TRACK says not to refund on label print but doesn't compare the options (on request, on carrier scan, on carrier delivery, on warehouse receipt, after inspection) by item value or risk.
5. **Inspection before refund.** Shopify has a disposition table and Workhint says no restock before inspection. No page defines an inspection checklist, grading outcomes that change the refund amount (partial refund or deduction), photo evidence, or an inspection SLA.
6. **Partial returns and refund calculation.** Only 17TRACK mentions calculating from the actual transaction (discounts, tax, shipping, prior refunds). Nobody works an example: a multi-item order with an order-level discount where one item is returned.
7. **Duplicate refund prevention and idempotency.** Only 17TRACK covers it, in one paragraph. Not covered anywhere: idempotency keys per return line, retry on a failed payment call, reconciliation between the returns app, the store platform and the payment processor, and what happens when two systems can both refund.
8. **Integration failures.** No page covers what to do when the carrier webhook doesn't fire, the label API fails, an inventory sync errors, or the refund API times out. That means no alerting, retry queue, dead-letter or manual fallback.
9. **Missing and lost parcels.** 17TRACK covers "delivered but not found" as a question only. LateShipment mentions it in passing, and eesel only mentions a Narvar feature. Nobody gives a process: no-scan after N days, carrier claim, customer contact, when to refund anyway.
10. **Status model.** No page defines a clear set of return statuses (requested, approved, label issued, in transit, received, inspected, resolved, closed, plus exception states) with allowed transitions. Shopify Help only shows its own card labels.
11. **Exchanges and store credit mechanics.** Topics not covered: stock reservation timing, price-difference handling, what happens if the exchange item goes out of stock, store-credit expiry and liability. Shopify Help touches on credit expiry and payment holds only as admin features.
12. **Metrics with definitions.** 17TRACK names metrics but doesn't define them. No page gives formulas or start and end events (for example, request-to-decision time from request created to approved/declined; receipt-to-refund time; automation rate as the share auto-resolved with no human touch; exception rate; duplicate or failed refund count; refund accuracy).
13. **Audit trail and evidence.** Workhint mentions keeping evidence. Nobody specifies what to log per decision (rule version, data inputs, who or what decided, timestamps) or why it matters for chargebacks and disputes.
14. **Rollout plan with a kill switch.** 17TRACK mentions staged launch and pause controls in general terms. eesel mentions draft mode and simulation. No page gives a phased rollout (shadow mode, low-value auto-approve, expand) with exit criteria.
15. **Fairness and policy risk of AI inputs.** Perform.AI uses customer lifetime value to decide outcomes without discussion. No page discusses consistent policy application or consumer-law obligations on refunds. This is region-specific and must be verified on primary sources if we cover it.
16. **Small-store path.** Most pages assume a returns app. Few show what a small store can automate with native platform features plus a workflow tool before buying a platform. 17TRACK raises this only in its FAQ.

---

## (c) Do NOT copy: headings, examples, tables and claims

Headings and phrasing to avoid (ours must be original):
- 17TRACK's numbered H3s: "Make return requests structured and self-service", "Turn policy into rules with explicit exceptions", "Issue the right instructions and follow the return shipment", "Decide when to refund, exchange, or inspect", "Make the refund reliable, not merely fast". Also its H2s "Map the return before choosing automation rules", "Choose a tool against the workflow, not a feature checklist" and "Launch in stages and measure exceptions". Our title overlaps with 17TRACK's ("from Request to Refund"), so our outline, angle and FAQ must differ clearly.
- 17TRACK FAQ questions word-for-word, especially "Should a refund start when the customer prints a return label?" and "What if tracking says delivered but the warehouse cannot find the item?" If we cover these topics, use our own wording and answer structure.
- 17TRACK's four warehouse outcomes list (as expected / condition issue / wrong item / not found) as a ready-made list.
- Workhint's H2 "Use AI for Interpretation, Not Unchecked Authority", and its 6-row control table (step / AI role / control rule / business owner) with its row content and owner assignments.
- Shopify blog's H3 set "Return initiation and eligibility / RMA, labels, and customer communication / Inspection, grading, and disposition / Refunds, exchanges, and store credit", and its 7-row condition-to-disposition table.
- eesel's framing "logistics vs conversation" as an H2 or as two named categories, its comparison table, quiz and worked cost example (2,000 tickets a month). We may make the conversation-vs-process distinction in our own terms.
- ReturnGO's "Trigger > Condition > Action" rule model as a heading device, and its feature-list H3s.
- LateShipment's "Manual vs automated" benchmark table and its 500 returns x 15 min = 125 hours example.
- Loop's five bold benefit statements.
- Perform.AI's triage example (photo vs comment comparison plus lifetime value) and its H2 "Building Trust After the Buy Button".
- Shopify Help admin steps and UI labels. We can describe platform behaviour only after re-reading the help doc, in our own words, and with a link.

Claims we must not carry over without primary-source verification:
- All vendor figures: Loop 76% WISMO, ReturnGO 39% and $1.95, AfterShip 50%, Narvar 60% and 40%, ReturnLogic 30% and $5, Gorgias 57%/50% and "40% of Shopify brands", eesel 85%+, Richpanel 70%, LateShipment 90%/80%/40% and its table, Travelpro 20 min to 90 s, Princess Polly 55% and $1.23, Perform.AI "24.5%" and "milliseconds".
- Second-hand third-party figures (NRF $849.9bn / 15.8% / 9% fraud / $103bn; DHL 79%; Narvar 90%/76%; Happy Returns 84%; Trustly 65%; IBM 80% (2021); Klarna 85%; Invesp 92%; Logistics Management 66%; Business Insider 9.5bn lbs). Use only if we open and confirm the original report ourselves.
- LateShipment's unsourced "70% of returns are size/fit related".
