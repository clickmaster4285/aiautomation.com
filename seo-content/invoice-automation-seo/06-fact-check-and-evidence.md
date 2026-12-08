# 06 · Fact-check and evidence

Sources opened 7 December 2026 by the fact-check research agent and reviewed before use. Full notes: `06b-fact-research-notes.md`. Re-verify time-sensitive rows before **1 March 2027**.

| # | Claim on page | Source | Source date | Confidence | Verdict |
|---|---|---|---|---|---|
| 1 | Xero: repeating invoices, automatic reminders before/after due date; Hubdoc capture on UK plans; Ignite capped at 20 invoices and 10 bills | Xero product and pricing pages (see 06b) | checked 7 Dec 2026 | High | Used, "as published in December 2026" |
| 2 | Xero API: 60 calls a minute per organisation | Xero developer docs (06b) | checked 7 Dec 2026 | High | Used (daily limit not quoted: depends on developer plan) |
| 3 | QuickBooks Online: recurring transactions scheduled/reminder/unscheduled; up to 3 automatic reminders within 90 days of due date | Intuit QuickBooks help (06b) | checked 7 Dec 2026 | High | Used |
| 4 | NetSuite: vendor bill approval routing with SuiteFlow; Bill Capture with prerequisites | Oracle NetSuite docs (06b) | checked 7 Dec 2026 | High | Used |
| 5 | Business Central: E-Documents with Peppol BIS 3, XRechnung, ZUGFeRD; Payables Agent reads bills | Microsoft Learn (ms.date 3 Nov 2026); Payables Agent GA 7 Nov 2025 | 2025–2026 | High | Used |
| 6 | Ardent Partners State of ePayables 2025: 204 respondents; average $9.84 and 8.2 days per invoice; 18.4% exceptions; best-in-class $2.65 / 2.9 days vs $12.42 / 13.5 days for others | Ardent Partners report (06b) | June 2025 | High | Used; "$12.42 average" mislabel explained |
| 7 | EU Directive 2011/7/EU Art. 3(5): B2B terms max 60 calendar days unless expressly agreed and not grossly unfair | legislation.gov.uk copy of the Directive | 2011 | High | Used |
| 8 | Peppol lets buyers and suppliers exchange business documents through the Peppol Network | peppol.org | checked 7 Dec 2026 | High | Used (paraphrased: "certified access points") |
| 9 | Belgium: structured B2B e-invoices mandatory since 1 Jan 2026 via Peppol | einvoice.belgium.be | 2026 | High | Used |
| 10 | Poland KSeF: mandatory 1 Feb 2026 (largest) and 1 Apr 2026 (others) | ksef.podatki.gov.pl | modified 29 May 2026 | High | Used ("largest companies" for sales above PLN 200m) |
| 11 | France: since 1 Sep 2026 all must receive; large and mid-sized must issue; SMEs/micro issue from 1 Sep 2027 | entreprendre.service-public.gouv.fr A18953 | 2 Sep 2026 | High | Used |
| 12 | Germany: issuers with prior-year turnover above €800,000 must issue B2B e-invoices from 1 Jan 2027; all from 1 Jan 2028 | § 27(38) UStG, gesetze-im-internet.de | statute | High | Used. Receipt duty from 2025 (medium) not stated |
| 13 | EU ViDA: in force April 2025; member states may require domestic e-invoicing; cross-border B2B digital reporting from 1 Jul 2030 | taxation-customs.ec.europa.eu | 11 Mar 2025 | High (dates) / Medium (exact "no derogation" wording) | Used, worded generally |
| 14 | UK: VAT invoices to be issued as e-invoices from 1 Apr 2029, using Peppol | GOV.UK e-invoicing implementation roadmap | 28 Oct 2026 | High | Used ("announced") |
| 15 | US: no federal mandate; DBNAlliance exchange framework voluntary | fedpaymentsimprovement.org | checked 7 Dec 2026 | High | Used |
| 16 | FBI IC3 2025 report: 24,768 BEC complaints, $3,046,598,558 losses | ic3.gov 2025_IC3Report.pdf | Apr 2026 | High | Used ("just over $3 billion") |
| 17 | AFP 2026 Payments Fraud and Control Survey: 74% targeted by BEC in 2025; fraudsters primarily impersonate vendors or executives | AFP press release | 14 Apr 2026 | High | Used |
| 18 | HMRC: keep VAT records at least 6 years | VAT Notice 700/21 | updated 18 Mar 2024 | High | Used |
| 19 | IRS: 3 years in most cases; 7 years for bad-debt deduction claims | IRS "How long should I keep records" | reviewed 30 Jun 2026 | High | Used |

## Company claims

Process statements already published on the service pages (free audit, six phases with gates, accounts the client owns, no fixed prices, subscriptions paid directly, automation never releases payments, monitoring scope per project). Platform list carried from the old page; SAP and Oracle reduced to "other ERPs" pending [CONFIRM].

## Claims deliberately not used

| Claim | Reason |
|---|---|
| Germany receive duty since 1 Jan 2025 | Medium (BMF blocked); not needed |
| APQC "$6.00 median per invoice" | Page blocked; only a 2018 figure verified |
| "$15–$40 per paper invoice", "e-invoicing saves 60–80%" | No primary source |
| UK "£11bn a year" late payment cost | Underlying study not opened |
| UK Commercial Payments Bill (60-day cap) | Not yet law (no Royal Assent); omitted to avoid confusion |
| EU Late Payment Regulation | Listed for withdrawal; not relevant to buyers |
| QuickBooks API throttling (500/min) | Intuit page did not render |
| Xero "5 reminders maximum" | Forums only |
| Competitor and vendor prices | Not ours |
| Peppol sending built into Xero | Not verified; replaced with Business Central E-Documents or a certified provider |
