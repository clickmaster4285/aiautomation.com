# 06 Evidence: /blog/load-tender-management-automation

Every technical fact in the article and where it was verified on 28 Dec 2026. Saved texts are in the session scratchpad (`tender/`). The article contains no statistics, benchmarks, vendor figures, client names or results.

| Claim in article | Source | Verified wording (excerpt) |
|---|---|---|
| 204 = Motor Carrier Load Tender, used to offer a shipment to a truckload carrier | X12 transaction sets, https://x12.org/products/transaction-sets | "allow shippers or other interested parties to offer (tender) a shipment to a full load (truckload) motor carrier including detailed scheduling, equipment requirements, commodities, and shipping instructions" |
| 990 = Response to a Load Tender | Same page | "The Response to a Load Tender is used as the response to a Motor Carrier Load Tender Transaction Set (204) which has been used as a load tender." |
| 997 reports syntax only | Same page | "indicate the results of the syntactical analysis of the electronically encoded documents ... This standard does not cover the semantic meaning of the information encoded in the transaction sets." |
| 999 reports syntax and relational analysis only | Same page | "results of the syntactical and relational analysis ... based upon a full or implemented subset of X12 transaction sets ... does not cover the semantic meaning" |
| 990 communicates acceptance or rejection of a 204 | Stedi, https://www.stedi.com/edi/x12/transaction-set/990 | "communicates the acceptance or rejection of an EDI 204 Motor Carrier Load Tender" |
| B1 holds SCAC, shipment identification number, date, reservation action code; decline reason | Stedi B1, https://www.stedi.com/edi/x12/segment/B1 | B1-01 SCAC, B1-02 Shipment Identification Number, B1-03 Date, B1-04 Reservation Action Code (optional), B1-06 Decline Reason Code (optional) |
| Reservation action values incl. accepted, conditional acceptance, counter proposal made, declined | Stedi element 558, https://www.stedi.com/edi/x12/element/558 | "A Reservation Accepted, B Conditional Acceptance, C Counter Proposal Made, D Reservation Cancelled, E Reservation Declined". The article deliberately gives no letters: Stedi's B1 note says decline is "D" while the code list says E = declined, so partner guides govern. |
| Decline reasons incl. capacity unavailable, equipment unavailable | Stedi element 1658, https://www.stedi.com/edi/x12/element/1658 | "CPU Capacity Unavailable ... EQU Equipment Unavailable" |
| 204 carries a transaction set purpose code in B2A | Stedi B2A, https://www.stedi.com/edi/x12/segment/B2A | B2A-01 353 Transaction Set Purpose Code; "Appears in ... 204 Motor Carrier Load Tender" |
| Purpose code values include original, cancellation, change | Stedi element 353, https://www.stedi.com/edi/x12/element/353 | "00 Original 01 Cancellation ... 04 Change" |
| A motor carrier must issue a receipt or bill of lading (load tender vs bill of lading H3) | 49 U.S.C. 14706(a)(1), https://www.law.cornell.edu/uscode/text/49/14706 (saved text from the freight claims research) | "shall issue a receipt or bill of lading for property it receives for transportation under this part" |
| 211 = Motor Carrier Bill of Lading, not for load tender data | X12 transaction sets page | "provide a legal bill of lading for a shipment. It is not to be used to provide a motor carrier with data relative to a load tender" |
| 214 = carrier shipment status | X12 transaction sets page | "provide shippers, consignees, and their agents with the status of shipments in terms of dates, times, locations, route, identifying numbers, and conveyance" |
| Response timing and reason codes vary by trading partner | Partner 990 guides in SERP (Best Buy, General Mills and others on Stedi) | Partner-specific requirements; the article says partner guides govern and gives no universal window |

## Non-technical facts

- **Company facts:** founded 2022 and 1,000+ projects are owner-confirmed (memory: company-facts-confirmed). The article says this experience is not specific to transportation.
- **Service descriptions:** these match the live service pages, AI workflow automation (AI steps and human approval), data and integration (connect and synchronize systems) and business process automation (map, fix, automate; approvals and exceptions). It adds the site's standing wording: "We connect around your existing systems; we do not implement or replace them." There are no partnerships and no claim of vendor status.
- **Illustrative example:** Harborline Distribution, Keystone Transport, Prairie Line Carriers and Ridgeway Freight are fictional. The rates ($1,450 / $1,520 / $1,575), weights and times are invented, and the article labels them so.

## External links (all HTTP 200 on 28 Dec 2026)

- **x12.org:** the transaction sets page.
- **Cornell LII:** 49 U.S.C. 14706, added in keyword round 2; HTTP 200.
- **Stedi:** 990, B1, B2A, 558, 1658 and 353.
- **Body links:** six of these are cited inline in the EDI H3. All seven appear in the sources list.
