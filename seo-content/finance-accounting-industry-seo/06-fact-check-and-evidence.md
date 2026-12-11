# 06 · Fact check and evidence

Re-verified 11 December 2026 on primary sources. Facts from the 8 December package were not carried over: each one was checked again. Only claims confirmed on the primary page are on the page.

## Laws and rules

| Claim on the page | Primary source | Status |
|---|---|---|
| Tax preparation firms are financial institutions under the FTC Safeguards Rule and must keep a written information security plan | ftc.gov "FTC Safeguards Rule: What Your Business Needs to Know"; IRS Pub 4557 (Rev. 6-2024) p.3, p.13; IRS Pub 5708 (Rev. 8-2024) p.2 | Confirmed |
| IRS guidance in Publication 4557; plan template in Publication 5708 | irs.gov/pub/irs-pdf/p4557.pdf, p5708.pdf | Confirmed (revision corrected from 5-2024 to 6-2024; not shown on page) |
| From 13 May 2024, a breach involving unencrypted information of at least 500 consumers reported to the FTC as soon as possible and no later than 30 days after discovery | FTC press release 27 Oct 2023; FTC business blog 14 May 2024; FTC guidance page | Confirmed |
| Section 7216 / Rev. Proc. 2013-14: knowing and voluntary consent; opt-out consent not permitted; consent required before disclosure to a preparer outside the US | irs.gov Section 7216 Information Center; irs.gov/pub/irs-drop/rp-13-14.pdf | Confirmed |
| Pub 1345 (Rev. 10-2026): remote e-signature on Forms 8879/8878 needs identity verification in line with NIST SP 800-63-4 and records including IP address and identity verification result | irs.gov/pub/irs-pdf/p1345.pdf | Confirmed; **changed** (new revision, NIST reference updated) |
| FinCEN removed BOI reporting for US companies and US persons by interim final rule (March 2025) and made it permanent by final rule announced August 2026; certain foreign companies still report | fincen.gov news releases 21 Mar 2025 and 11 Aug 2026 | Confirmed; **changed** (final rule) |
| FBI IC3: about $3.05 billion BEC losses in 2025, up from about $2.77 billion in 2024 | ic3.gov 2025_IC3Report.pdf ($3,046,598,558) and 2024_IC3Report.pdf ($2,770,151,146) | Confirmed; **changed** (2025 report) |
| SOX section 404: management's assessment of internal control over financial reporting in the annual report | SEC press release 2003-66 | Confirmed |
| UK MLR 2017: "external accountants and tax advisers" are covered (reg 8(2)(c)); CDD on establishing a business relationship (reg 27); supervised by professional bodies or HMRC (reg 7); amended in 2026 | legislation.gov.uk uksi/2017/692 regs 7, 8, 27; uksi/2026/621 | Confirmed; **changed** (wording corrected, 2026 amendment noted) |
| Companies House identity verification a legal requirement from 18 Nov 2025; 12-month transition ended; ACSPs registered with Companies House and an AML supervisor can verify on a client's behalf | gov.uk "Verifying your identity for Companies House" (updated 19 Nov 2026) | Confirmed; **changed** (transition ended) |
| MTD for Income Tax: over £50,000 in 2024–25 from 6 Apr 2026; over £30,000 in 2025–26 from 6 Apr 2027; over £20,000 in 2026–27 from 6 Apr 2028 | gov.uk "Find out if and when you need to use Making Tax Digital for Income Tax" | Confirmed (each threshold now tied to its tax year) |
| UK Corporate Governance Code 2024 Provision 29 applies to financial years beginning on or after 1 Jan 2026, comply-or-explain | frc.org.uk UK Corporate Governance Code page | Confirmed (provision text not quoted) |
| UK GDPR Article 28: processing on a controller's behalf governed by a binding contract | legislation.gov.uk eur/2016/679/article/28 | Confirmed |

## Integrations

| Claim on the page | Primary source | Status |
|---|---|---|
| QuickBooks Online: official API, OAuth 2.0, webhooks | Intuit's official SDK repositories (github.com/intuit) | Confirmed |
| Intuit App Partner Program meters CorePlus API calls against a monthly allowance; blocked above it on the free Builder tier, charged on paid tiers | static.developer.intuit.com partner FAQ | Confirmed |
| Xero: OAuth 2.0; webhooks for contacts, invoices, credit notes, payments and more; per-organisation per-minute and per-day limits; Journals endpoint needs the Advanced tier and approval | github.com/XeroAPI/Xero-OpenAPI (incl. xero-webhooks.yaml); developer.xero.com/faq/limits; /faq/pricing-and-policy-updates | Confirmed |
| NetSuite: SuiteTalk REST; OAuth 2.0 for new integrations; no new TBA integrations from 2027.1; change events via SuiteScript; account-wide concurrency | docs.oracle.com NetSuite help (REST overview, SOAP removal FAQ, TBA end of support, N/https, concurrency governance) | Confirmed. "No native webhooks" is an absence in Oracle docs, phrased as such |
| Karbon: public API with bearer token and access key; webhooks; per-minute limit | developers.karbonhq.com (home, authentication guide) | Confirmed (120/min not stated on page) |
| Canopy: REST API with API keys on Plus and Premium; legacy external API retiring 2027 | support.getcanopy.com "Canopy API" (20 Oct 2026); getcanopy.com/api | Confirmed |
| Zapier apps: QBO, Xero, NetSuite, Karbon, Canopy, TaxDome, Dext. Make apps: QuickBooks, Xero, NetSuite, Dext. n8n built-in nodes: QBO, Xero (contacts and invoices only) | zapier.com/apps, make.com/en/integrations, n8n.io/integrations | Confirmed (no Make app found for Karbon, TaxDome, Hubdoc; Canopy only community) |
| Hubdoc is Xero's own data capture tool and publishes into Xero | apps.xero.com Hubdoc listing | Confirmed |

## Removed or not stated (unverified)

- "In the US, accountants are not generally covered by the Bank Secrecy Act's due diligence rules" (8 Dec version). Not re-verified on a primary source, so removed.
- QuickBooks Online throttle figures (500 requests per minute per company) and the CloudEvents webhook migration deadline: only seen in search snippets.
- A TaxDome public API: TaxDome's own pages conflict and returned 403. The page says "we do not assume a public API".
- A Dext Prepare public API: none documented.
- Karbon plan restrictions on API access: snippet only.
- The FinCEN final rule's effective date (14 Aug 2026 in a snippet only); the page says "announced in August 2026".
- The legislative status of the MTD £20,000 step (snippet only); the page gives the gov.uk dates without that claim.
- The detailed effect of S.I. 2026/621 on accountants; the page says firms check current guidance from their supervisor.
- Provision 29 wording (snippet only).

## Not used

- Any adoption, ROI, close-time or time-saving statistics.
- Any prices (vendors or Clickmasters).
- Claims of SOC 2, ISO 27001 or other certifications for Clickmasters.
