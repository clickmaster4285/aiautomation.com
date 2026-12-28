# 03 - Keywords: /blog/supplier-purchase-order-acknowledgement-automation

Date: 2026-12-23. Market: United States.

## Metrics availability

No keyword tool with US volume, keyword difficulty or CPC was available. **Search volume, KD and CPC: unavailable; none are stated.** Evidence used:

- Google and DuckDuckGo autocomplete, US locale, 2026-12-23: `autocomplete-2026-12-23.txt`.
- Google Trends, US, past 5 years, relative interest: `trends-2026-12-23.json`.
- US SERP review and competitor pages: `02-competitor-and-serp-research.md`.

## Google Trends (relative, US, 5 years)

| Group | Term | Avg relative interest |
|---|---|---|
| 1 | purchase order confirmation | 10.5 |
| 1 | edi 855 | 8.9 |
| 1 | purchase order acknowledgement / acknowledgment | 0.0 (below Trends threshold) |
| 1 | po acknowledgement | 0.0 |
| 2 | edi 856 | 27.6 |
| 2 | edi 850 | 23.8 |
| 2 | edi 855 | 8.4 |
| 2 | edi 860 | 0.7 |
| 2 | edi 997 | 0.6 |
| 3 | order confirmation | 45.8 (dominated by ecommerce/consumer order emails) |
| 3 | order acknowledgment | 0.8 |
| 3 | vendor confirmation | 0.7 |
| 3 | supplier confirmation | 0.5 |
| 4 | po confirmation | 4.4 |
| 4 | purchase order acknowledgment automation, supplier order confirmation, purchase order confirmation processing | 0.0 |

Relative only. 0.0 means below Google's reporting threshold, not zero searches. Every "automation" variant is below threshold.

## Autocomplete signals (US)

- purchase order acknowledgement: sample, email reply sample, template, **edi**, letter, form, **meaning**, **oracle fusion**; DDG: "edi 855 purchase order acknowledgement", "855 purchase order acknowledgement".
- purchase order acknowledgment (US spelling): mostly "acceptance letter/email/format" (supplier-side templates).
- po acknowledgement: email, in sap, edi, edi code, meaning.
- purchase order confirmation / po confirmation: letter to supplier, template, email, **d365**, **table in sap**, **confirmation control key**, batch job d365. Note: in Dynamics 365 "confirming" a purchase order is the buyer finalizing it, not the supplier's response, so this term is ambiguous.
- edi 855: definition, document, specification pdf, "and 856", "vs 856", **ack codes**, in sap, sample file.
- 855 vs 997: "edi 855 and 997" (confirms the distinction is searched).
- supplier acknowledgement: in oracle fusion, pending supplier acknowledgement in oracle fusion.
- unconfirmed purchase orders, purchase order acknowledgment automation: no Google suggestions.

## Decision

- **Primary: "purchase order acknowledgement"** (spelling as in the slug and the brief title). It names the exact subject (X12 calls 855 the "Purchase Order Acknowledgment"); autocomplete shows definition ("meaning"), EDI and ERP (Oracle Fusion, SAP) intent in addition to template intent. Trends cannot separate it from zero, so it is chosen on relevance, not on measured demand. The US spelling "acknowledgment" is used where X12 or vendor names require it.
- "purchase order confirmation" has the most measurable interest but mixes buyer-side ERP meanings (D365 confirmation = buyer finalizing the PO) and letter templates; used as a **secondary** term with the meaning stated.
- **Secondary:** purchase order confirmation, supplier order confirmation, PO acknowledgement, EDI 855, EDI 855 vs 997, supplier confirmation, purchase order discrepancy, unconfirmed purchase orders, acknowledgment codes.
- **Semantic:** confirmed delivery date, accepted with changes, revised acknowledgement, PO change order (EDI 860/865).
- **Not targeted:** template / letter / email-sample intent (supplier-side writing help); "order confirmation" (ecommerce); "edi 856"/"edi 850" (other documents; mentioned only for context).
