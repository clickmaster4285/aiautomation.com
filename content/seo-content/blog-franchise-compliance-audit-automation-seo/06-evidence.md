# Evidence: /blog/franchise-compliance-audit-automation

Every quote was read on the primary source on 22 December 2026. The eCFR text came from the versioner API (`/api/versioner/v1/full/2026-12-01/title-16.xml?part=436`, which needs a compressed request) and was compared with the linked section pages, both of which returned 200.

| Claim in the post | Source | Exact wording |
|---|---|---|
| Franchise definition: control or assistance | 16 CFR 436.1(h)(2), https://www.ecfr.gov/current/title-16/part-436/section-436.1 | "The franchisor will exert or has authority to exert a significant degree of control over the franchisee's method of operation, or provide significant assistance in the franchisee's method of operation" (the post quotes it from "will exert") |
| Item 9 franchisee obligations | 16 CFR 436.5(i), https://www.ecfr.gov/current/title-16/part-436/section-436.5 | Table rows: "g. Compliance with standards and policies/operating manual", "r. Records and reports", "s. Inspections and audits" |
| Item 11 ongoing franchisor obligations | 16 CFR 436.5(k)(3)(vi) | "Resolving operating problems encountered by the franchisee." |
| Item 17 cause and cure | 16 CFR 436.5(q) table | "“Cause” defined—curable defaults"; "“Cause” defined—non-curable defaults" |
| Food Code as a model | FDA, https://www.fda.gov/food/retail-food-protection/fda-food-code | "Local, state, tribal, and federal regulators use the FDA Food Code as a model to develop or update their own food safety rules" |
| Separation of duties (paraphrased, not quoted) | NIST SP 800-53 Rev. 5 AC-5 (OSCAL catalog, verified 22 Dec for the vendor bank post) | "Identify and document [Assignment: duties of individuals requiring separation]"; "Define system access authorizations to support separation of duties." |
| Idempotency | AWS Builders' Library, https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/ | "An idempotent operation is one where a request can be retransmitted or retried with no additional side effects" |

## Deliberately not used

- Every competitor statistic (FranConnect, Fieldpie, Taqtics and 1851 percentages, remediation-time ranges): these are vendor claims without a method.
- NLRB joint-employer material: nlrb.gov was unreachable from this machine, so the post makes no joint-employer claim.
- No audit frequency is presented as required. The frequency table is labeled as examples.

## Company facts

Founded 2022 and 1,000+ projects (owner-confirmed). The 40-location example is labeled hypothetical. There are no client names, testimonials, certifications, guarantees or benchmarks.
