# 02 · Competitors and SERP: proof of delivery automation

Searched 21 December 2026 (US web search). Vendor pages were read only through search results and their own documentation; no wording or structure was copied.

## What ranks

| Type | Examples | What they cover | What they leave out |
|---|---|---|---|
| ePOD capture apps | Onfleet, Descartes knowledge center, Samsung Insights, Locus, DispatchTrack, Upper | Driver captures signature, photo, barcode, GPS, timestamp; paper vs electronic | What happens after capture: matching, validation, exceptions, system updates |
| Telematics platforms | Samsara (Driver Documents, document webhook and API), Motive (driver app documents, Documents API) | Capture in the driver app; API access to the image | Classification, extraction, matching to loads, exception ownership |
| Visibility platforms | project44 (document retrieval incl. POD, eBOL), FourKites (ePOD and eBOL in 2020 mobile package) | Getting documents from carriers | Back-office checks; mostly press releases and feature lists |
| IDP vendors | Affinda, Klippa, V7 Go, Nanonets, PackageX | Extraction of POD fields, signature detection, some matching to invoices | Vendor-neutral process design; rely on accuracy claims (e.g. V7's 99%, not verified, not used) |
| Freight finance/media | FreightWaves, Truckstop, Triumph, BrokerPro | POD before invoicing, freight bill audit | Step-by-step workflow across TMS/ERP |

Motive's developer docs render only with JavaScript and could not be verified, so Motive is not cited in the article. FourKites' ePOD material is from 2020.

## Content gap the post fills

1. Captured vs extracted vs verified as three states, with rules between extraction and system updates.
2. Matching rules in order of reliability, and no silent fuzzy matches.
3. What a detected signature does and does not prove (Textract SIGNATURE block, ESIGN on form only).
4. Shortage/damage remarks as exceptions that start a claims process, not claims (49 CFR 370.3(c)).
5. Field ownership across TMS, ERP, WMS, billing and support; idempotency for webhook retries (Samsara).
6. Retention set by policy, with one role-specific rule (49 CFR 371.3, brokers) and no general retention claim.
7. POD supports invoice readiness, not a payment decision.
