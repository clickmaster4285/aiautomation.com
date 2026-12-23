# 03 - Keywords: /blog/freight-invoice-audit-automation

Date: 2026-12-23. Market: United States.

## Metrics availability

No keyword tool with US volume, keyword difficulty or CPC was available. **Search volume, KD and CPC: unavailable; none are stated.** Evidence used instead:

- Google and DuckDuckGo autocomplete, US locale, 2026-12-23: `autocomplete-2026-12-23.txt`.
- Google Trends, US, past 5 years, relative interest (0-100 within each group, averaged): `trends-2026-12-23.json`.
- US SERP review and 12 fully read pages: `02-competitor-and-serp-research.md`.

## Google Trends (relative, US, 5 years)

| Group | Term | Avg relative interest |
|---|---|---|
| 1 | freight audit | 9.1 |
| 1 | accessorial charges | 0.6 |
| 1 | freight audit and payment | 0.1 |
| 1 | freight bill audit | 0.1 |
| 1 | freight invoice audit | 0.0 |
| 2 | freight audit software | 1.1 |
| 2 | freight invoice audit | 0.4 |
| 2 | freight audit automation, carrier invoice audit, freight invoice processing | 0.0 |
| 3 | detention charges | 10.7 |
| 3 | freight audit | 9.1 |
| 3 | freight audit software, process, companies | 0.1 or less |

Relative numbers only, not volumes. "detention charges" is broad (includes ocean container detention and non-US searches).

## Autocomplete signals (US)

- freight invoice audit: "auditing software", "auditor", "freight bill audit", "freight bill auditing services", "audit and payment companies".
- freight audit: "companies", "and payment", "software", "process", "services", plus job queries (auditor, salary, jobs).
- freight audit automation: only "what is freight audit", "freight audit companies".
- carrier invoice audit / reconciliation: "carrier invoice meaning", "invoice reconciliation meaning".
- accessorial charges: "in logistics", "in trucking", "meaning", "examples", "list", "ups".
- liftgate fee: carrier-specific (fedex, estes, abf, xpo, central transport). reweigh fee: "fedex freight reweigh fee", "xpo reweigh fee".
- detention charges: "calculation", "policy", "in trucking", "vs demurrage".
- freight overcharge: "fedex freight overcharge claim form".
- No suggestions: accessorial charge audit, carrier billing dispute, automated freight invoice processing.

## Decision

**Primary keyword: "freight invoice audit".**

- Exact match for the topic (auditing carrier invoices before payment). SERP intent is informational (Wikipedia, FreightWaves, nShift, WWEX, glossaries): a practical guide can compete.
- "freight audit" has far more relative interest but mixes vendor/service shopping, job searches and definitions; it is used throughout as a secondary term and in H2s, not as the target.
- "freight audit and payment" is a commercial service category dominated by trade press and outsourced providers; supporting mention only.
- "carrier invoice audit" has a parcel-refund sub-intent; used once, parcel kept out of scope.
- Fits all three services: data and integration (invoices, shipments, rates, ERP), BPA (routing, holds, approvals), AI workflow automation (extraction, classification, evidence summaries).

| Keyword | Role | Intent | Where used |
|---|---|---|---|
| freight invoice audit | primary | informational / procedural | title, meta, H1, opening, H2 |
| freight invoice audit automation / freight audit automation | angle | commercial investigation | title, H1, workflow H2 |
| freight audit, freight audit process | secondary | informational | definition, workflow |
| freight bill audit / freight bill auditing | synonym | informational | definition paragraph |
| accessorial charges, accessorial charge audit | secondary | informational | accessorial H2 and table |
| liftgate fee, residential delivery fee, detention charges, reweigh fee, reclassification, redelivery, inside delivery, additional handling | semantic | informational | accessorial H3s |
| fuel surcharge calculation | semantic | informational | rate validation H2 |
| freight overcharge, overcharge claim | secondary | informational / navigational | discrepancy types, disputes |
| duplicate freight invoice | secondary | informational | duplicate H2 |
| freight audit and payment | supporting | commercial | integration and CTA |
| EDI 210 freight invoice | semantic entity | informational | ingestion and integration |

## Questions covered (FAQ and body)

- What is a freight invoice audit? / What is freight bill auditing?
- What does a freight audit check?
- What are accessorial charges and how are they verified?
- How is a fuel surcharge calculated and checked?
- How do you dispute a freight invoice / how long do you have?
- How are duplicate freight invoices detected?
- Pre-payment vs post-payment audit.
- Can AI audit freight invoices?

## Cannibalization

- ai-three-way-invoice-matching: PO / receipt / supplier invoice; freight appears only as a charge line. Linked.
- duplicate-invoice-detection-automation: repeated supplier invoices; freight-specific keys added here, link for general method.
- supplier-statement-reconciliation-automation: statement vs ledger. Linked.
- proof-of-delivery-automation: POD capture; provides delivery evidence. Linked.
- shipment-exception-management-automation: delays and failures in transit; source of redelivery/detention events. Linked.
- /solutions/invoice-automation/for-logistics is noindexed and generic; /products/industry-specific-ai-automation/ai-logistics-automation covers logistics documents broadly (mentions EDI 210); linked once.
