# Regulatory verification

Date: 17 December 2026.

**Method:** each claim was checked against official primary sources, read on this date.
- **PDFs:** the GAO Green Book, the impots.gouv.fr guidance sheet and the Commission annex were extracted to text and read in full.
- **EUR-Lex:** it blocks scripted access, so the Official Journal text was read from the legislation.gov.uk "adopted" copies.
- **Links:** every URL cited on the page resolves.
  - gao.gov returns 403 to scripts but loads in a browser; the PDF was read.
  - A legislation.gov.uk page returned a transient 500, then 200 on retry.

**Scope:** the page gives no legal advice. It already says: "Formal compliance is a shared responsibility that depends on your setup and is confirmed for your project. We do not provide legal, tax or accounting advice." It does not say that automation makes a business compliant.

| # | Claim (before) | Official source | Accuracy | Change made |
|---|---|---|---|---|
| 1 | GAO Green Book (2025 edition) adapts COSO for government; incompatible duties segregated, or alternative control activities where that is not practical | https://www.gao.gov/assets/gao-25-107721.pdf ¶10.21: "Where such segregation is not practical, management designs alternative control activities to mitigate the risk." Product page: published 15 May 2025, effective FY2026 | Correct | None |
| 2 | Three-way matching compares invoice price with the purchase order and invoice quantity with what was received (Microsoft Dynamics 365 documentation) | https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching | Correct | None |
| 3 | GDPR Article 22: the right not to be subject to solely automated decisions with legal or similarly significant effects, "with safeguards that include human intervention" | https://www.legislation.gov.uk/eur/2016/679/article/22/adopted, Art 22(1)–(3) | **Partly correct: too broad.** It left out the Art 22(2) exceptions (contract, law, explicit consent). The safeguards in Art 22(3) apply to those exceptions | **Reworded:** "…Exceptions apply, for example where the decision is necessary for a contract or based on explicit consent, and then the organization must provide safeguards, including at least the right to obtain human intervention, to express a view and to contest the decision." |
| 4 | UK Data (Use and Access) Act 2025 replaced Article 22 with Articles 22A–22D, fully in force from 5 February 2026 | https://www.legislation.gov.uk/ukpga/2025/18/section/80; S.I. 2026/82 reg 2(j): https://www.legislation.gov.uk/uksi/2026/82/regulation/2 | Correct. Section 80 commenced at Royal Assent only for regulation-making, and fully from 5 Feb 2026 | None |
| 5 | Belgium: structured B2B e-invoices mandatory from 1 January 2026 | https://einvoice.belgium.be/en: from 1 Jan 2026, Belgian VAT-liable enterprises must use structured e-invoices via Peppol; not for invoices to consumers | Correct; scope could be tighter | **Scope added:** "sent over the Peppol network, mandatory for B2B invoices between Belgian VAT-registered businesses" |
| 6 | Poland: KSeF made receiving mandatory from 1 February 2026 | https://ksef.podatki.gov.pl/wyjasnienia/krajowy-system-e-faktur-wystartowal/ ("Od 1 lutego 2026 r. wszystkie podmioty odbierają faktury za pośrednictwem systemu KSeF"); stages: https://ksef.podatki.gov.pl/etapy-wdrozenia-ksef/ | Correct | **Issuing phases added:** "with issuing phased in from February 2026 to January 2027 by company size". The stages page was added as a source |
| 7 | France: all businesses must receive e-invoices through an approved platform from 1 Sept 2026; large and mid-size firms issue from that date, smaller firms from 1 Sept 2027 | impots.gouv.fr guidance sheet (updated June 2026), cited on the page: "plateforme agréée", "factures émises entre professionnels en France" | Correct; scope could be tighter | **Scope added:** "all VAT-registered businesses … domestic B2B e-invoices … (plateforme agréée)" |
| 8 | Late Payment Directive 2011/7/EU: B2B terms limited to 60 days unless expressly agreed and not grossly unfair; public authorities 30 days in most cases | https://www.legislation.gov.uk/eudr/2011/7/article/3/adopted (Art 3(5)); https://www.legislation.gov.uk/eudr/2011/7/article/4/adopted (Art 4(3), (4), (6)) | Correct. "In most cases" covers the extensions of up to 60 days | None |
| 9 | The proposed late-payment regulation "stalled in the Council"; in November 2026 the Commission listed it for withdrawal | Commission work programme 2027, annexes, COM(2026) 710, dated 4 Nov 2026. Annex III item 8: "a sizeable number of Member States opposes further work… unlikely to secure support in the Council" | Correct | **Made more precise:** "stalled amid opposition from a sizeable number of Member States, and on 4 November 2026 the European Commission listed it for withdrawal in its 2027 work programme". The page still does not say it "was withdrawn" |
| 10 | UK statutory interest on late B2B payments: 8% above the Bank of England base rate | https://www.gov.uk/late-commercial-payments-interest-debt-recovery/charging-interest-commercial-debt | Correct, still current | None |

## Note for future review

The UK Commercial Payments Bill [HL] is before Parliament. Status on 8 Dec 2026, from the official Parliament bills API:
- Lords third reading 20 Oct 2026; Commons first reading 21 Oct 2026; no Commons second reading yet.

According to the government overview, it would:
- make 8%-above-base interest mandatory
- cap most payment terms at 60 days, and at 30 days for public authorities

It is **not added to the page**, because it is not law. Re-check when it receives Royal Assent.

## Date-sensitive items

All dates above should be re-checked by June 2027:
- KSeF small-business issuing from 1 January 2027
- French SME issuing from 1 September 2027
- the EU withdrawal, due within six months of 4 Nov 2026
- the UK bill

The page carries "Sources, checked 17 December 2026". `lastReviewed` drives the schema `dateModified`; update it only after a real re-check.
