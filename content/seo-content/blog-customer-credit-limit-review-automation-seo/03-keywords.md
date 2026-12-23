# Keywords: /blog/customer-credit-limit-review-automation (23 Dec 2026)

**Sources**
- Google Trends, US, last 5 years. Relative values inside each comparison group, not volumes. Raw data: `trends-2026-12-23.json` (groups g1–g3) and `trends-2026-12-23-g4.json`.
- Google and DuckDuckGo autocomplete (gl=us / kl=us-en): `autocomplete-2026-12-23.txt`.
- SERP and competitor review: `02-competitor-and-serp-research.md`.
- **No search volume, keyword difficulty or CPC.** No keyword tool was available (see the keyword-research fallback note). None are given anywhere.

**Google Trends results (5-year averages, relative within each group)**

| Group | Term | Average | Note |
|---|---|---|---|
| g1 | credit limit approval | 16.8 | Autocomplete: SAP and Business Central workflow queries, plus consumer approval odds |
| g1 | credit limit review | 15.7 | Autocomplete dominated by Asian card issuers (DBS, UOB, Maybank, Standard Chartered) |
| g1 | customer credit limit | 12.8 | Navigational ERP queries (SAP table, tcode, Oracle Fusion, Odoo, Zoho Books) |
| g1 | credit limit management | 6.2 | |
| g1 | credit management automation | 6.0 | |
| g2 | credit hold | 49.5 | Strongest related term; B2B order holds |
| g2 | credit exposure | 11.3 | Mixed bank counterparty and B2B |
| g2 | customer credit limit | 6.2 | |
| g2 | credit review process | 5.4 | |
| g2 | credit risk monitoring | 1.5 | Banking |
| g3 | customer credit limit | 25.5 | |
| g3 | credit limit policy | 14.8 | |
| g3 | b2b credit management | 4.9 | |
| g3 | customer credit risk assessment | 0.1 | |
| g3 | credit limit approval workflow | 0 | Below Trends threshold; autocomplete still shows ERP variants |
| g4 | customer credit review | 17.2 | Ambiguous: also "consumer credit reviews" of lenders |
| g4 | customer credit limit | 14.8 | |
| g4 | credit review automation | 5.1 | |
| g4 | credit limit monitoring | 1.0 | Consumer card alerts |
| g4 | customer credit limit review | 0.1 | Low interest, but unambiguous B2B intent |

**Decision**
- **Primary: "customer credit limit review"** (with "customer credit limit review automation" as the title phrase). It is the only phrase whose SERP is consistently B2B and procedural (ERP documentation, a few B2B guides) rather than consumer card issuers. Interest is low, so the post is built to rank for the cluster, not one head term.
- **"Credit limit review"** has more interest but its autocomplete and SERP are consumer cards (mostly Asian banks). Used in the body and meta keywords only.
- **"Credit hold"** has the highest relative interest in the set. It is used in an H3, the exposure example and a FAQ ("what happens when a customer exceeds its credit limit"), not forced into the title.
- **"Credit limit monitoring"** and **"credit risk monitoring"** are consumer or banking. Not targeted.

**Secondary keywords (headings, body and keywords meta)**
1. credit limit approval workflow
2. customer credit exposure (how to calculate it)
3. credit hold / order hold release
4. customer credit review
5. automated credit review process
6. credit limit increase request (supplier side)
7. B2B credit management automation

**Semantic variations:** periodic credit review, event-triggered credit review, temporary credit limit, credit limit expiration date, effective credit limit, available credit, credit limit utilization, credit policy exception, approval authority matrix, review packet.

**Long-tail queries the post answers**
1. how often should you review customer credit limits
2. what triggers a credit limit review for an existing customer
3. how to calculate customer credit exposure
4. who should approve a customer credit limit increase
5. what happens when a customer exceeds its credit limit
6. can AI recommend a customer credit limit
7. temporary vs permanent credit limit
8. do you have to notify a business customer when you reduce its credit limit

**Cannibalization**
- No page on the site targets credit-limit, credit-review, credit-hold or credit-exposure terms (repo grep, 23 Dec 2026). Live /blog lists 76 posts; none on credit limits. The slug returned 404 live.
- Mentions elsewhere are single lines: accounts-receivable-automation (credit limits "stay with people"), BPA service order-to-cash row (credit holds), ai-assistant-connected-to-company-data (credit holds off the write list), quote-approval-workflow (credit limits as a finance input).
- Boundaries kept: invoice-to-cash, reminders and cash application stay with /blog/accounts-receivable-automation (linked, not repeated; its DSO definition is not repeated). Quote and purchase approvals stay with their posts. "Accounts receivable automation" and "approval workflow automation" (BPA service keyword) are not used in headings.
