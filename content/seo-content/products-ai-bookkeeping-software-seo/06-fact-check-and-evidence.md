# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (37 entries).

## Notes

- quickbooks.intuit.com times out to direct download, so QuickBooks pages were read through a summarising fetch. The page paraphrases them (Ready to post on Essentials/Plus/Advanced in the US; AI never overrides bank rules; review limit; bank rules and auto-add warning; forwarding address; expert categorisation on higher plans). Re-quote before quoting word for word.
- Names as of December 2026: QuickBooks "Accounting AI" (launched July 2025 as Accounting Agent); Xero "Smart Document Capture" (Hubdoc still included in Early/Growing/Established); "Dext" (no longer "Dext Prepare"); AutoEntry by Sage.
- Bench paused operations in December 2024, was acquired by Employer.com within days and resumed service in January 2025 (bench.co/about).
- 1099-NEC/MISC $2,000 applies "for tax years beginning after 2025"; 1099-K $20,000 and more than 200 transactions applies to payment apps and marketplaces only.
- Companies Act 2006 s.388: 3 years for private companies; HMRC: 6 years. The page says plan for 6.
- A fixed 90-day bank-feed reconnect is outdated (Xero, November 2024); the page says connections need renewing from time to time.

## Deliberately not used

Sage Copilot (sage.com blocked); "Wave AI" (not found); QuickBooks receipt auto-match logic; whether the 1099-K change applies to earlier years; every price and statistic in 02.

---

# Appendix A · Vendor research notes


Method: curl first (raw text in `books/raw/<name>.txt`). [WF] = WebFetch fallback (quickbooks.intuit.com times out to curl; Xero Central renders empty). "Date" = date shown on page; "fetched 10 Dec 2026" where the page shows none. No prices recorded.

## 1. QuickBooks Online (Intuit)

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| QBO | Current name is "Accounting AI" (help article never says "Accounting Agent", but the URL slug still does) | "Accounting AI ... is included with QuickBooks Online Essentials" (also lists Plus, Advanced, Intuit Enterprise Suite) | https://quickbooks.intuit.com/learn-support/en-us/help-article/bank-transactions/accounting-agent-features/L6pl9rv94_US_en_US [WF] | Updated 11/3/2026 |
| QBO | Accounting AI features: Ready to post, Auto-post (payroll/Bill Pay matches), Request more information (receipts), AI-powered reconciliation (flags issues), Report insights (anomalies). Reconciliation and report insights only on Plus, Advanced, IES | (WF paraphrase. Not verbatim, so re-quote before publishing) | same | Updated 11/3/2026 |
| QBO | Ready to post = AI categorisation in bank feed; plans | "Ready to post is part of the automated categorization experience in your bank feed." / "an Accounting AI feature, available with QuickBooks Online Essentials, Plus, and Advanced in the United States." / "isn't available in QuickBooks Online Simple Start or Intuit Enterprise Suite." | https://quickbooks.intuit.com/learn-support/en-us/help-article/account-management/use-ready-post-quickbooks-online/L9jzjf8Xe_US_en_US [WF] | Updated 10/20/2026 |
| QBO | How suggestions work: history plus your criteria | "compares each one to transactions you've already categorized and to your Ready to post criteria." | same | Updated 10/20/2026 |
| QBO | User reviews and posts | "You stay in control. You review them, make any edits, and post them when you're ready." | same | Updated 10/20/2026 |
| QBO | AI vs bank rules | "AI never overrides your bank rules or causes your rules to auto-post a transaction." | same | Updated 10/20/2026 |
| QBO | Amount threshold | "Transactions above this amount are never marked ready." | same | Updated 10/20/2026 |
| QBO | Older global agent page: approval required | "All category and matching suggestions must be approved by you or your Advisor before any transaction can be posted." | https://quickbooks.intuit.com/global/resources/product-update/quickbooks-accounting-agent/ [WF] | metadata 2025-11-25 / 2026-01-20 |
| QBO | Auto-categorize (history-based) | "We find categories based on vendors and categories you've used in the past." / "Review the categorized expenses for accuracy." | https://quickbooks.intuit.com/learn-support/en-us/help-article/manage-expenses/automatically-categorize-expenses-quickbooks/L2I4JyDvA_US_en_US [WF] | Updated 8/5/2026 |
| QBO | Bank rules | "You can set a single rule with up to 5 conditions." / "QuickBooks can only apply one rule per transaction." / auto-add: "Remember to use this with caution, because if you leave it on you won't get a chance to review transactions." | https://quickbooks.intuit.com/learn-support/en-us/help-article/banking/set-bank-rules-categorize-online-banking-online/L0mjJl0nD_US_en_US [WF] | Updated 9/11/2026 |
| QBO | Receipt capture by email and mobile | "A custom forwarding email address at @assist.intuit.com" / "You can send multiple receipt images in one email." / "match it to an existing transaction in the Receipts menu." Mobile: tap "Snap receipt" | https://quickbooks.intuit.com/learn-support/en-us/help-article/accounts-payable/email-receipts-bills-quickbooks-online/L7r2LAQ7C_US_en_US [WF] | Updated 8/5/2026 |
| QBO | Aug 2026 release note | "Accounting AI learns your business's financial picture and categorizes transactions for you, with a human reviewing in the background for accuracy." (plan context not given in the WF output; probably expert-assisted tiers) | https://quickbooks.intuit.com/learn-support/en-us/help-article/intuit-subscriptions/new-quickbooks-online/L66q5XLC5_US_en_US [WF] | Updated 11/16/2026 |
| QBO | Oct 2026: "Intuit AI" branding on more plans | "Get more done with Intuit AI, now available on more plans." / Free & Lite: "Get help connecting bank accounts, creating invoices, and answering setup questions through Intuit AI chat." / "Intuit AI also captures receipts and syncs transactions to help you reconcile your books." | same | Updated 11/16/2026 |
| QBO | Human bookkeeper option | "An Intuit bookkeeping expert reviews and categorizes your bank transactions to help keep your books up-to-date." Plus = Smart Expert Categorization; Advanced = Expert Books Upkeep. Advanced: "At the end of every month, your Expert reviews your books to confirm all data entry is complete and accurate." | https://quickbooks.intuit.com/learn-support/en-us/help-article/bookkeeping-processes/expert-bookkeeping-help-quickbooks-online/L4u14ocvx_US_en_US [WF] | Updated 8/24/2026 |
| Intuit | Original Accounting Agent launch (historical) | "Automates bookkeeping and transaction categorization, and assists in reconciliation, delivering cleaner, more accurate books." / rolling out "on July 1 to a range of QuickBooks Online products and customers in the US." | https://investors.intuit.com/news-events/press-releases/detail/1258/intuit-introduces-ground-breaking-virtual-team-of-ai-agents-to-fuel-growth-for-businesses [WF] | July 01, 2025 |

**Renames:** "Accounting Agent" (Jul 2025) is now called **"Accounting AI"** in US help docs. "Intuit Assist" is now **"Intuit AI"** in the Oct 2026 release notes. No explicit rename notice was found, so describe both as current names and don't say when the names changed.

## 2. Xero

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Xero | JAX auto bank reconciliation | "JAX reconciles them for you when it's highly confident. You review the rest, and your books stay up to date." / "Otherwise, it suggests a match and learns from your corrections." | https://www.xero.com/us/accounting-software/reconcile-bank-transactions/ | fetched 10 Dec 2026 |
| Xero | 4 methods + labels | "Put your bank rules to work with Rule" / "Pair transactions with existing Xero records using Match" / "Reconcile similar transactions the way you did before, thanks to Memory" / "Tap into how other Xero users reconciled similar transactions with Prediction" / "Every reconciled transaction carries a label: Rule, Match, Memory, Prediction or Manual." | same | fetched 10 Dec 2026 |
| Xero | Plans / per account | "You'll find automatic bank reconciliation on the Growing plan and above. A subscriber or admin can turn it on or off for each bank account." | same | fetched 10 Dec 2026 |
| Xero | Bank rules + cash coding | "Use cash coding to code similar transactions together, and set up bank rules so repeat transactions are handled the same way each time." / "Set up bank rules that handle repeat transactions and help JAX automate reconciliation" | same | fetched 10 Dec 2026 |
| Xero | Auto Bank Rec still beta | "While Auto Bank Reconciliation is still in beta, it has automatically reconciled more than 100 million transactions" / "JAX works alongside the bank rules you've already set, handling predictable transactions consistently when it's confident." | https://blog.xero.com/product-updates/auto-bank-rec-updates/ | published 13 Aug 2026 (modified 18 Aug 2026) |
| Xero | JAX chat: cost and scope | "There's currently no additional charge to Xero subscribers to use JAX chat experience. However, we reserve the right to change the terms and conditions of using JAX, including the pricing." / "Yes, JAX chat is available to all Xero subscribers and users." / "help with admin tasks like creating invoices or quotes." | https://www.xero.com/us/jax/ | fetched 10 Dec 2026 |
| Xero | JAX data/training | "No, JAX chat doesn't use your data to train the LLMs it uses." | same | fetched 10 Dec 2026 |
| Xero | Receipt capture (Smart Document Capture) | "Use your phone to snap a receipt or forward it to your Xero email" / "you can use the Xero Smart Document capture feature for free, whatever your small business pricing plan." / "You can easily double-check all the captured details before you create your financial records" | https://www.xero.com/us/accounting-software/store-files/ (the old /hubdoc/ URL redirects here) | fetched 10 Dec 2026 |
| Xero | Hubdoc inclusion | "Hubdoc is included in Early, Growing and Established plans." / "For clients on Xero Cashbook or Xero Ledger, Hubdoc is still available at retail price" | https://www.xero.com/us/partner-toolkit/switch-to-xero/start-using-hubdoc/ | fetched 10 Dec 2026 |
| Hubdoc | What it extracts | "Supplier names, amounts, invoice numbers and due dates are extracted for you to create transactions in Xero and QuickBooks Online with the source document attached." | https://www.hubdoc.com/ | fetched 10 Dec 2026 |

**Change:** xero.com/hubdoc/, /us/.../hubdoc/ and /uk/.../hubdoc/ all redirect to the "Smart Document Capture" (store-files) page. Xero is promoting built-in capture over Hubdoc. Hubdoc still runs and is still included in plans. No retirement notice was found.

## 3. Sage
| Sage | Sage Copilot | NOT VERIFIED (sage.com returns 403 to curl and WebFetch for en-gb/sage-copilot and en-us/ai) | - | - |
|---|---|---|---|---|
| AutoEntry (Sage) | Ownership + function | "© AutoEntry by Sage 2023. All rights reserved." / "Automatically grab data from receipts, invoices, statements and other financial documents." | https://www.autoentry.com/ | footer 2023; fetched 10 Dec 2026 |

## 4. FreshBooks / Wave

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| FreshBooks | Receipt capture + approval | "Forward digital bills and receipts from your email inbox directly to a unique FreshBooks email address for scanning" / "Scanned expenses await your approval in FreshBooks." / "Receive automated vendor and merchant suggestions based on existing contacts" | https://www.freshbooks.com/receipt-scanner | fetched 10 Dec 2026 |
| FreshBooks | Bank import | "Every day your FreshBooks account will be updated with your most recent spending" | https://www.freshbooks.com/expenses-and-receipts-tracking | fetched 10 Dec 2026 |
| Wave | Bank import/merge | "automatically import, merge, and categorize your bank transactions." / "Automated bank connections and advanced receipt matching require a paid Pro Plan subscription. Bank connections are facilitated by Plaid." | https://www.waveapps.com/accounting | fetched 10 Dec 2026 |
| Wave | Receipts | "Our smart receipts feature automatically extracts important details and organizes them for bookkeeping" / upload or "send them directly to Wave via your unique email forwarding address." Mobile scanning needs the Pro Plan or Receipts Plan | https://www.waveapps.com/receipts | fetched 10 Dec 2026 |

## 5. Dext

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Dext | Extraction fields | "extracting complete invoice fields including date, amount, supplier, tax, currency, and invoice number." Capture by app, email, WhatsApp, upload | https://dext.com/en/business/product/capture-receipts-and-invoices | fetched 10 Dec 2026 |
| Dext | Supplier rules | "Categorise a supplier once. Dext remembers from then on." / "Anything Dext is unsure of comes to you first." / "Nothing is published to your accounting software without your review." | same | fetched 10 Dec 2026 |
| Dext | Publish to QBO/Xero | "it syncs your Chart of Accounts, Suppliers, Customers, Tracking Categories, and Payment Methods. You can then send Dext items directly to your accounting software using the 'Publish' button." | https://dext.com/en/features/accounting-software-integrations | fetched 10 Dec 2026 |
| Dext | AI Assist agent | "it applies nothing you have not approved." / "Review mode or full auto apply. Your call, either way." | https://dext.com/en/business/product/dext-ai-assist-bookkeeping-agent | fetched 10 Dec 2026 |

**Naming:** dext.com/en/prepare returns 404. The site now sells it as "Dext" (no "Prepare"), though the Xero App Store listing slug is still `dext-prepare`.

## 6. Bench
| Bench | Status | "Bench paused operations in December 2024 and was acquired within days by Employer.com, resuming service in January 2025." / "Bench is an online bookkeeping service for U.S.-based businesses ... operating today as an Employer.com company." | https://bench.co/about | fetched 10 Dec 2026 |
|---|---|---|---|---|

## 7. Bookkeeping services (people + software)
| Pilot | Model | "It's 50/50 people and software—smart tools for instant insights, expert people for strategic guidance." | https://pilot.com/ | fetched 10 Dec 2026 |
|---|---|---|---|---|
| Bench | Model | "A dedicated bookkeeper does your books. Simple software keeps your financials at your fingertips." | https://bench.co/ | fetched 10 Dec 2026 |

## 8. Ramp / Brex / Mercury

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Ramp | AI coding + rules | "Using AI and historical data, Ramp's Accounting Agent can automatically code your transactions" / "Accounting rules still take priority over AI coding." | https://support.ramp.com/hc/en-us/articles/7317831293203-Accounting-rules-and-automation | fetched 10 Dec 2026 |
| Ramp | Plan | "Accounting Agent AI coding is available on Ramp Plus." | https://support.ramp.com/llms-full.txt (Admin guide section) | fetched 10 Dec 2026 |
| Ramp | QBO sync | "Ramp syncs transactions to QuickBooks as expenses." / "Receipts uploaded in Ramp are automatically attached to transactions in QuickBooks." | https://support.ramp.com/hc/en-us/articles/4435536594067-QuickBooks-Online-overview | fetched 10 Dec 2026 |
| Brex | QBO suggestions need confirmation | "Brex now suggests accounts for you, based on your QuickBooks Online chart of accounts and transaction history." / "You always confirm each account before it is used." / "Exported Brex expenses will match with Bank Feed entries in QuickBooks Online for seamless reconciliation." | https://www.brex.com/support/quickbooks-online-integration | updatedAt 2026-11-04 |
| Mercury | Auto-categorisation + sync | "Mercury automatically applies GL codes based on similar transactions in your account and using AI models." / "Mercury currently supports direct integrations with QuickBooks Online, NetSuite, and Xero." / "Automatically match receipts to transactions via email" | https://mercury.com/accounting-automations | fetched 10 Dec 2026 |

## 9. Bank feed basis

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Xero | Daily import | "A bank feed is an automatic connection between your bank account and your accounting software that imports transactions daily." | https://www.xero.com/us/accounting-software/bank-feeds/ | fetched 10 Dec 2026 |
| Xero | Feed vs reconciliation | "The bank feed automates the data import; reconciliation is the review step that keeps your books accurate." | same | fetched 10 Dec 2026 |
| Xero (UK) | Read-only | "As an AISP we have 'read-only' access to bank account information ... Rest assured we do not have the ability to move a customer's money." | https://www.xero.com/uk/accounting-software/connect-your-bank/open-banking-faq/ | undated; written for 2019 PSD2 changes (outdated on 90 days) |
| Xero (UK) | OLD 90-day rule | "After 90 days, you'll need to re-authenticate your bank connection." / "You can only import 90 days of historical transactions when re-authenticating your bank feed." | same | undated (2019-era) |
| Xero (UK) | Newer: 90-day rule relaxed | "What's more, the days of entering your bank details every 90 days are behind us. Re-authentication is now quick and hassle-free, with the option to 'renew' the bank feed in Xero." | https://blog.xero.com/product-updates/bank-feeds-myth-busting/ | 19 Nov 2024 |
| Wave | Connectivity caveat | "Supported financial institutions vary; connectivity cannot be permanently guaranteed." | https://www.waveapps.com/accounting | fetched 10 Dec 2026 |

Recommended wording: say feeds are read-only and import daily, and that they sometimes need re-consent or renewal. Don't state a fixed 90-day reconnect as current.

## NOT VERIFIED
- Sage Copilot / Sage Accounting AI features: sage.com returned 403 to curl and WebFetch.
- "Wave AI": no such product found on waveapps.com/accounting or /receipts.
- QBO "Intuit Assist" as a current name: the Oct 2026 notes say "Intuit AI". No rename notice was found.
- QBO exact US receipt-to-bank auto-match logic (amount/date matching): it came only from a CA help article and community posts in search results, not fetched. The US email article only says "match it to an existing transaction".
- QBO Accounting AI feature list (help article L6pl9rv94) was paraphrased by WF. Re-quote before using verbatim. WF also said the article doesn't state English-only.
- Xero Central bank-rule / auto-reconcile help articles render empty (JS). The UK article's "Grow plan" and "open beta" wording comes from a search snippet only.
- QBO bank-feed read-only / reconnect wording: not fetched (used Xero instead).
- FreshBooks AI categorisation: no AI claim found. The receipt-scanner page only says "automated vendor and merchant suggestions".

# Appendix B · Rules research notes

Checked 10 Dec 2026. All fetched by curl (no WebFetch used). Raw text: C:/Users/pc/AppData/Local/Temp/claude/s/451142287310/scratchpad/books/raw/<name>.txt
Already verified elsewhere, not redone: IRS retention 3/6/7 yrs + employment 4; Rev. Proc. 97-22; HMRC company 6 yrs; self-employed 5 yrs after 31 Jan; VAT 6 yrs; VAT Notice 700/21 s.6.

## US (IRS / eCFR)
| Topic | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| 1 Supporting documents | Types of supporting documents | "Supporting documents include sales slips, paid bills, invoices, receipts, deposit slips, and canceled checks. These documents contain the information you need to record in your books. It is important to keep these documents because they support the entries in your books and on your tax return." | https://www.irs.gov/businesses/small-businesses-self-employed/what-kind-of-records-should-i-keep (raw: whatkind) | Page Last Reviewed or Updated: 03-Aug-2026 |
| 1 Records show income/expenses | Any system allowed if it clearly shows income and expenses | "You may choose any recordkeeping system suited to your business that clearly shows your income and expenses. Except in a few cases, the law does not require any special kind of records." | https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping (raw: recordkeeping) | 19-Nov-2026 |
| 1 Books content | Books must show gross income, deductions, credits | "Your books must show your gross income, as well as your deductions and credits. For most small businesses, the business checking account is the main source for entries in the business books." | whatkind page (above) | 03-Aug-2026 |
| 1 Pub 583 | Same list in Pub 583 | "Supporting documents include sales slips, paid bills, invoices, receipts, deposit slips, and canceled checks." / "Your books must show your gross income, as well as your deductions and credits." | https://www.irs.gov/publications/p583 (Publication 583 (12/2024)) (raw: p583) | 30-Apr-2026 |
| 1 Expense documents | What expense documents must identify | "Your supporting documents should identify the payee, the amount paid, proof of payment, the date incurred, and include a description of the item purchased or service received that shows the amount was for a business expense." ... "Note: A combination of supporting documents may be needed to substantiate all elements of the expense." | whatkind page | 03-Aug-2026 |
| 2 $75 rule (reg) | Documentary evidence required for lodging and other expenditures of $75+ | "documentary evidence, such as receipts, paid bills, or similar evidence sufficient to support an expenditure, is required for— (1) Any expenditure for lodging while traveling away from home, and (2) Any other expenditure of $75 or more except, for transportation charges, documentary evidence will not be required if not readily available." | 26 CFR 1.274-5(c)(2)(iii)(A), https://www.ecfr.gov/current/title-26/section-1.274-5 (raw: cfr1274) | eCFR current; last amendment cited T.D. 10043, 91 FR 13502, Mar. 20, 2026 |
| 2 $75 rule (Pub 463) | Plain-English version | "You must generally have documentary evidence such as receipts, canceled checks, or bills, to support your expenses." Exception: "Your expense, other than lodging, is less than $75." | https://www.irs.gov/publications/p463 (Publication 463 (2025)) (raw: p463) | 30-Apr-2026 |
| 2 Adequate evidence | What a receipt must show | "Documentary evidence will ordinarily be considered adequate if it shows the amount, date, place, and essential character of the expense." | p463 | 30-Apr-2026 |
| 3 Electronic/scanned records | Imaging systems acceptable if legible, complete, accurate; originals may be destroyed after testing | "An electronic storage system is any system for preparing or keeping your records either by electronic imaging or by transfer to an electronic storage media. The electronic storage system must index, store, preserve, retrieve, and reproduce the electronically stored books and records in legible format. All electronic storage systems must provide a complete and accurate record of your data that is accessible to the IRS." + "The original hard copy books and records may be destroyed provided that the electronic storage system has been tested to establish that the hard copy books and records are being reproduced in compliance with IRS requirements..." | p583, "Electronic records" | 30-Apr-2026 |
| 4 1099-NEC/MISC | Threshold $2,000 for tax years beginning after 2025; inflation-indexed from 2027 | "For tax years beginning after 2025, the minimum threshold amount for reporting certain payments required to be reported on certain information returns and/or perform backup withholding on those payments increased to $2,000 and may be adjusted for inflation beginning in calendar year 2027." / "File Form 1099-NEC, Nonemployee Compensation, for each person in the course of your business during the year to whom you have paid at least $2,000 in: Services performed by someone who is not your employee..." | https://www.irs.gov/instructions/i1099mec (Instructions for Forms 1099-MISC and 1099-NEC (12/2026)) (raw: i1099nec) | 01-Jul-2026 |
| 4 1099-NEC exception | Attorney gross proceeds stay at $600 (1099-MISC box 10) | "Enter gross proceeds of $600 or more paid to an attorney in connection with legal services" | i1099mec | 01-Jul-2026 |
| 4 1099-K | TPSO threshold $20,000 AND more than 200 transactions | "Third party settlement organizations (TPSOs) (payment apps and online marketplaces) are required to report payments on Form 1099-K when the total amount of payments you receive for goods or services through the platform exceeds $20,000 in more than 200 transactions. You may receive a Form 1099-K even when total payments or transactions are less than the reporting threshold." | https://www.irs.gov/businesses/understanding-your-form-1099-k (raw: 1099k) | 17-Nov-2026 |
| 4 1099-K card payments | No threshold for card processors | "If your customers or clients pay you directly by credit, debit or gift card, you'll get a Form 1099-K from your payment card processor no matter how many payments you got or how much they were for." | 1099k page | 17-Nov-2026 |
| 9 Cash method 2025 | $31M | "For taxable years beginning in 2025, a corporation or partnership meets the gross receipts test of § 448(c) for any taxable year if the average annual gross receipts of such entity for the 3-taxable-year period ending with the taxable year which precedes such taxable year does not exceed $31,000,000." | Rev. Proc. 2024-40 s.3.31, https://www.irs.gov/irb/2024-45_IRB (raw: irb2445) | IRB 2024-45; page reviewed 30-Apr-2026 |
| 9 Cash method 2026 | $32M | "For taxable years beginning in 2026, a corporation or partnership meets the gross receipts test of § 448(c) ... does not exceed $32,000,000." (full sentence identical in form to 2025) | Rev. Proc. 2025-32 s.3.30, https://www.irs.gov/irb/2025-45_IRB (raw: irb2545) | IRB 2025-45; page reviewed 30-Apr-2026 |
| 9 Pub 538 context | Base rule | "A corporation or partnership meets the test if its average annual gross receipts for the 3 prior tax years were $26 million or less (indexed for inflation)." | https://www.irs.gov/publications/p538 (Pub 538 (01/2022), stale revision) | 30-Apr-2026 |

## UK (gov.uk / legislation.gov.uk)
| Topic | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| 5 MTD ITSA thresholds | £50k/£30k/£20k phases | "£50,000 for the 2024 to 2025 tax year, you should've started using Making Tax Digital for Income Tax from 6 April 2026 ... £30,000 for the 2025 to 2026 tax year, you will need to use it from 6 April 2027 ... £20,000 for the 2026 to 2027 tax year, you will need to use it from 6 April 2028" | https://www.gov.uk/guidance/check-if-youre-eligible-for-making-tax-digital-for-income-tax (raw: mtditsa) | Published 23 Sep 2021; Last updated 26 March 2026 |
| 5 Who | Sole traders/landlords; partnerships later | "you're a sole trader or a landlord registered for Self Assessment" ... "Partnerships will also need to use Making Tax Digital for Income Tax in the future. We'll set out the timeline for this at a later date." | same | 26 Mar 2026 |
| 5 Digital records + quarterly updates | Software requirement | "You, or your agent if you have one, will need to use software that works with Making Tax Digital for Income Tax to: create, store and correct digital records of your self-employment and property income and expenses; send your quarterly updates to HMRC; submit your tax return and pay tax due by 31 January the following year" | https://www.gov.uk/government/publications/making-tax-digital/overview-of-making-tax-digital (raw: mtdoverview) | Published 10 Feb 2020; Last updated 24 August 2026 |
| 5 HMRC auto sign-up | New fact | "From September 2026, HMRC will start signing up anyone who needs to use Making Tax Digital for Income Tax for the 2026 to 2027 tax year and has not already signed up." | same | 24 Aug 2026 |
| 6 MTD VAT scope | All VAT-registered businesses | "Making Tax Digital for VAT requires all VAT-registered businesses to keep records digitally and file their VAT Returns using software." | https://www.gov.uk/government/publications/vat-notice-70022-making-tax-digital-for-vat/vat-notice-70022-making-tax-digital-for-vat (raw: mtdvat) | "Updated 1 April 2022" (page metadata updated-at 30 Sep 2026) |
| 6 Digital links | Transfers must be digital | "Once data has been entered into software that you use to keep and maintain your electronic account, any further transfer, recapture or modification of that data must be done using digital links." | Notice 700/22 para 3.2.1 | 1 Apr 2022 |
| 6 Copy/paste | Not a digital link | "HMRC does not consider the use of 'cut and paste' or 'copy and paste' to select and move information, as a digital link." | Notice 700/22 para 3.2.1 | 1 Apr 2022 |
| 6 Scanned invoices in MTD software | Useful for OCR claims | "A business has functional compatible software that scans the invoices received and puts the information in its ledger. If the image is retained and contains all the detail required for VAT purposes, the business does not need to keep the original invoice, unless it's required for another purpose." | Notice 700/22 para 3.1 | 1 Apr 2022 |
| 7 MTD ITSA penalties | Points-based; 4-point threshold, £200 | "The new late submission penalties are points based." / "For each quarterly update or tax return deadline you miss, you'll get a penalty point." / "The penalty point threshold is 4 points. If you reach this, you'll get a: £200 penalty; £200 penalty each time you miss another submission deadline" / "There are no penalty points for late quarterly updates for your first tax year." | https://www.gov.uk/guidance/penalties-for-making-tax-digital-for-income-tax (raw: mtdpen) | Published 12 March 2026; Last updated 19 November 2026 |
| 8 CA 2006 s.386 | Duty to keep adequate records | "(1) Every company must keep adequate accounting records. (2) Adequate accounting records means records that are sufficient— (a) to show and explain the company's transactions, (b) to disclose with reasonable accuracy, at any time, the financial position of the company at that time..." "(3) Accounting records must, in particular, contain— (a) entries from day to day of all sums of money received and expended by the company and the matters in respect of which the receipt and expenditure takes place, and (b) a record of the assets and liabilities of the company." | https://www.legislation.gov.uk/ukpga/2006/46/section/386 (raw: ca386) | Latest available (Revised); no outstanding effects; fetched 10 Dec 2026 |
| 8 CA 2006 s.388(4) | 3 yrs private / 6 yrs public | "(4) Accounting records that a company is required by section 386 to keep must be preserved by it— (a) in the case of a private company, for three years from the date on which they are made; (b) in the case of a public company, for six years from the date on which they are made." | https://www.legislation.gov.uk/ukpga/2006/46/section/388 (raw: ca388) | Latest available (Revised); fetched 10 Dec 2026 |
| 10 Cash basis default | Default from 6 April 2024 | "From 6 April 2024, cash basis became the default method of accounting." / "Cash basis accounting is the standard way to record your income and expenses if you're a sole trader or partnership without corporate partners." | https://www.gov.uk/simpler-income-tax-cash-basis (print view /print) (raw: cashbasis, cashbasis_print) | Mainstream guide, no visible date; metadata updated-at 5 Oct 2026 |
| 10 Exclusions | Who cannot | "You cannot use cash basis if your business is a: limited company; limited liability partnership; partnership with one or more corporate partners" | https://www.gov.uk/simpler-income-tax-cash-basis/who-can-use-cash-basis (raw: cashbasis_who) | as above |

## Notes / caveats
- s.388 3-year company-law minimum is shorter than HMRC's 6-year tax rule for companies; page should say keep 6 years (tax) even though CA 2006 requires 3 for private companies.
- 1099 threshold: IRS wording is "tax years beginning after 2025" (not "payments after 31 Dec 2025"); attorney gross proceeds and fish-purchase cash payments remain $600.
- 1099-K: $20,000 / 200 applies to payment apps/marketplaces (TPSOs) only; card processors report regardless of amount. The OBBBA provisions page (irs.gov/newsroom/one-big-beautiful-bill-provisions, 10-Nov-2026) did not itself state the 1099 figures.
- Pub 538 is still the 01/2022 revision showing $26M base; use Rev. Procs for annual figures.

## NOT VERIFIED
- An irs.gov line using the specific words "scanned receipts are acceptable": none found; use Pub 583 "electronic imaging ... legible format" wording instead.
- The 1099-K restoration being retroactive to 2022 (statutory detail) was not checked; not on the pages fetched.
