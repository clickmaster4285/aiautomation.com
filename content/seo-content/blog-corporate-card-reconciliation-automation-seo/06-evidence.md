# Corporate card reconciliation: primary-source fact sheet

Researched 19 Dec 2026. Every quote below was read today on the URL given. "Vendor says" items are vendor claims about their own product, not independent proof.

Status key: VERIFIED = exact text read on an official page. PARTIAL = official page read but it covers only part of the claim, or the source is an official forum or search summary rather than a help article. NOT FOUND = could not verify on a primary source.

---

## 1. Xero

**Access problem:** central.xero.com articles (both the /s/article/ and /0/article/ URL forms) return an empty, JavaScript-rendered page to the fetcher, so no Xero Central help article could be read. I used three official Xero alternatives: Xero's OpenAPI spec on GitHub, the xero.com product page, and Xero staff replies on productideas.xero.com.

### 1a. Bank feeds support credit card accounts, and statement lines carry an optional bank transaction ID used for duplicate detection. VERIFIED
- Source: Xero Bank Feeds API OpenAPI spec, version 21.0.0. https://raw.githubusercontent.com/XeroAPI/Xero-OpenAPI/master/xero_bankfeeds.yaml (repository: https://github.com/XeroAPI/Xero-OpenAPI). No page date; spec version 21.0.0.
- Quotes:
  - transactionId: "Financial institute's internal transaction identifier. If provided this field is factored into duplicate detection."
  - postedDate: "The date that the transaction was processed or cleared as seen in internet banking"
  - accountType: "BANK CREDITCARD BANK encompasses all bank account types other than credit cards." and "Only the last 4 digits must be supplied for Credit Card numbers."
  - Error: "duplicate-statement ... Duplicate Statement Received ... 409 ... The received statement was marked as a duplicate."
  - Idempotency-Key header: "This allows you to safely retry requests without the risk of duplicate processing."
- Safe wording: "Xero's Bank Feeds API supports credit card accounts as well as bank accounts. Each statement line can carry the bank's own transaction identifier, which Xero factors into duplicate detection when it is provided."
- Caveat: this API is used by financial institutions and feed providers to push statements. It shows what data a feed line can carry, not what every card feed actually sends.

### 1b. Xero suggests matches and auto-reconciles only high-confidence lines (JAX). VERIFIED (marketing page, official)
- Source: https://www.xero.com/us/accounting-software/reconcile-bank-transactions/ (no date shown)
- Quotes: JAX reconciles automatically "only when it's highly confident"; for other lines "it suggests a match and learns from your corrections"; "You review the rest, and your books stay up to date."; "JAX automates high-confidence matches, and you can check or change any of them."; "See why JAX made each match". Methods named: Rule, Match, Memory, Prediction. "Attach receipts and files to reconciled transactions."
- Safe wording: "Xero says its JAX assistant reconciles a statement line automatically only when it is highly confident, suggests matches for the others, and lets users check or change any automatic match."
- Note: this page talks about bank accounts and does not mention credit cards specifically. "Find & Match" could not be confirmed on an official help page. It appears only in community posts and feature requests. Do not describe the exact Find & Match steps.

### 1c. Duplicate statement lines are not deleted automatically, and a report helps find them. PARTIAL (Xero staff reply on Xero's official product ideas forum, not a help article)
- Source: https://productideas.xero.com/forums/967136-banking-chart-of-accounts/suggestions/45978244-bank-reconciliation-automatically-recognise-and-r (Kelly Munro, Xero Community Manager, 16 June 2025)
- Quotes: "Xero won't automatically delete duplicate statement lines for you". She points users to the Duplicate statement lines report and the Statement exceptions report, which "show where statement lines have been deleted in an account due to being a duplicate."
- Safe wording: "Xero staff have said Xero won't automatically delete duplicate statement lines; it offers a Duplicate statement lines report to help identify them."

### 1d. Hubdoc and receipt capture. PARTIAL
- The official Xero Central article "About publishing documents to Xero" (https://central.xero.com/0/article/About-publishing-documents-to-Xero) could not be rendered.
- The only thing I read directly is the xero.com reconcile page (1b). It mentions attaching receipts to reconciled transactions and "Smart Document Capture" to "keep receipts and files with those records."
- Safe wording: "Xero lets users attach receipts and files to reconciled transactions." Avoid detailed Hubdoc matching claims.

---

## 2. QuickBooks Online (Intuit, quickbooks.intuit.com/learn-support)

### 2a. QBO downloads only posted transactions, not pending ones. VERIFIED
- Source: https://quickbooks.intuit.com/learn-support/en-us/help-article/bank-feeds/cant-find-downloaded-transactions-quickbooks/L6XWbwrbG_US_en_US (Updated 8/5/2026)
- Quotes: "QuickBooks doesn't download pending transactions or transactions older than 90 days." "It only downloads posted transactions from your bank." "It may take up to 48 hours for transactions to come over to QuickBooks."
- Safe wording: "Intuit says QuickBooks Online doesn't download pending transactions; it only downloads posted ones, and they can take up to 48 hours to arrive."

### 2b. Match or categorize: matching prevents duplicates. VERIFIED
- Source: https://quickbooks.intuit.com/learn-support/en-us/help-article/bank-feeds/match-online-bank-transactions-quickbooks-online/L6qyw0PvP_US_en_US (Updated 8/14/2026)
- Quotes: Match: "Choose this option if you already entered a record for the transaction in QuickBooks." Categorize: "Choose this option if you don't have an existing record. This creates a brand-new record in QuickBooks." Downloaded transactions "won't affect your books until you match or categorize them." Matching "keeps your books accurate and prevents duplicate entries." For a transaction that is already reconciled, "exclude the transaction so it doesn't create a duplicate."
- Safe wording: "In QuickBooks Online you match a downloaded card transaction when a record already exists, and categorize it when none does. Intuit notes that matching prevents duplicate entries."

### 2c. New AI banking page: Pending and Posted tabs, confidence signals, review before posting. VERIFIED
- Source: https://quickbooks.intuit.com/learn-support/en-us/help-article/matching-rules/learn-updates-new-ai-powered-banking-page/L0hR7A9Zf_US_en_US (Updated 10/11/2026)
- Quotes: Pending transactions "have cleared your bank, but aren't accounted for yet in QuickBooks." "Once you post a transaction, it's officially tracked and accounted for." For the blue signal: "Confirm the suggestion is right before you select Post." For the orange signal: "Review the suggestion carefully, gather any context you need". It "only pre-fills categories with high-confidence suggestions." Ready to post: "You can review them and then post them all with a single click."
- Safe wording: "On Intuit's newer banking page, 'Pending' means downloaded but not yet accounted for in QuickBooks, which is not the same as a pending card authorization. AI category suggestions carry confidence signals, and Intuit tells users to confirm or review them before posting."
- Terminology warning: older Intuit articles call this tab "For review". The newer page calls it "Pending" and "Posted" instead of "For review" and "Categorized". Mention both names or neither.

### 2d. Receipt capture and matching. VERIFIED
- Source: https://quickbooks.intuit.com/learn-support/en-us/help-article/import-transactions/upload-receipts-bills-quickbooks-online/L862MmZHn_US_en_US (Updated 8/17/2026)
- Quotes: "Users with permission can take pictures of their receipts and send them to your custom email address." "Note they must send from the email address they use to sign into QuickBooks." "We extract info from it and create a transaction for you to review." "If QuickBooks can find any existing transactions that match your uploaded receipt, it shows the number of matches." "If QuickBooks couldn't identify a matching transaction but you know one exists, select Search manually."
- Safe wording: "QuickBooks Online extracts details from uploaded or forwarded receipts, shows any existing transactions that may match, and leaves the match for a user to confirm or search for manually."
- The page does not address duplicate receipts.

---

## 3. NetSuite (docs.oracle.com, ns-online-help; Oracle pages show no dates)

### 3a. Imported bank or credit card data is auto-matched by reconciliation rules, and the rest goes to manual matching. VERIFIED
- Source: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/chapter_N1550803.html (Bank Data Import)
- Quote: "When you import data for bank or credit card reconciliation, NetSuite uses reconciliation rules to automatically match your imported bank lines to account transactions. All imported bank lines that can't be matched by the system are available for manual matching on the Match Bank Data page."
- The same page lists import purposes: "Bank or credit card data for reconciliation and matching" and "Corporate card expense data for expense reporting".
- Safe wording: "NetSuite runs reconciliation rules on imported bank and credit card lines, and lines the system can't match are left on the Match Bank Data page for manual matching."

### 3b. Ambiguous matches are left for a person. VERIFIED
- Source: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N1551275.html (Intelligent Transaction Matching)
- Quotes: "If a rule finds two or more possible matches, NetSuite can't choose one, so you need to pick and match the correct transaction yourself." Built-in in-transit rule: "requires the transaction number and amount of the in-transit payment to match those of the imported bank line." "Any account transactions that are currently matched can't be matched again".
- Safe wording: "When a NetSuite matching rule finds more than one possible match, NetSuite doesn't choose. A user picks the correct transaction."

### 3c. Credit card account selectable on Match Bank Data. VERIFIED
- Source: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1006032229.html (Matching Bank Data Manually)
- Quote: "In the Account list, select HSBC Bank Account or HSBC Credit Card." Then select imported bank data on the left and the corresponding GL entries on the right, and click Submit.
- Safe wording: "NetSuite's Match Bank Data page works for credit card accounts as well as bank accounts."
- The legacy Reconcile Credit Card Statement page "is no longer supported as of NetSuite 2021.1" (https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N1550288.html). Don't describe the legacy page as current.

### 3d. Corporate card expense imports for expense reporting. VERIFIED
- Source: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_159062414952.html (Creating Format Profiles for Expense Reporting)
- Quotes: Profile Type "Corporate Card Expenses". "To view imported charges, see the Imported Employee Expenses page". "Link corporate credit card charges to corresponding employee records in NetSuite." The automatic profile "Uses a connectivity plug-in and transaction parser to configure a direct connection to American Express to retrieve corporate card charges automatically."
- Safe wording: "NetSuite can import corporate card charges for expense reporting, link them to employee records, and list them on an Imported Employee Expenses page. Oracle documents a direct automatic connection for American Express corporate cards."
- Transaction identifiers: NOT FOUND. No NetSuite page I read describes a unique bank transaction ID used for matching or deduplication.

---

## 4. Microsoft Dynamics 365 Business Central (learn.microsoft.com)

### 4a. Match Automatically, Reconcile with Copilot (preview), and Match Manually. VERIFIED
- Source: https://learn.microsoft.com/en-us/dynamics365/business-central/bank-how-reconcile-bank-accounts-separately (updated_at 2026-12-09)
- Quotes: There are "three ways to match": "Match Automatically", "Reconcile with Copilot" (part of "bank reconciliation assist (preview)"), and "Match Manually". Automatic matching is "based on a matching of text on a bank statement line (left pane) with text on one or more bank account ledger entries (right pane). You can overwrite the suggested automatic matching". Match Details shows "the names of the fields that contained matching values." Transaction Date Tolerance (Days) is "the span of days before and after the bank account ledger entry posting date". "If you manually matched entries, automatic matching won't overwrite your selections." "To remove a match, select the bank statement line, and then choose the Remove Match action." "You can't post a bank account reconciliation that has differences." A posted reconciliation can be reversed with "Undo".
- Safe wording: "Business Central can match statement lines to ledger entries automatically within a date tolerance, show which fields produced each match, and let users override or remove matches. A reconciliation with unresolved differences can't be posted."

### 4b. Credit card accounts and expense management. PARTIAL
- The Microsoft page talks only about bank accounts. "Credit cards" appear only as a deposit example, not as a card-account workflow. I found no native corporate card expense management in Business Central docs.
- Continia Expense Management is a third-party AppSource app. Per a search summary of Continia and AppSource pages, it imports card transactions and matches them to expenses. The Continia doc URL returned 404, so I could not read it today.
- Safe wording: "Card statement matching and receipt handling in Business Central are often added through third-party AppSource apps such as Continia Expense Management." Do not claim this is a native feature.

---

## 5. Card and expense providers (vendor claims; attribute them as "the vendor says")

### 5a. Ramp. VERIFIED (vendor help page, no date shown)
- Source: https://support.ramp.com/troubleshooting-transaction-receipt-matching/
- Quotes: Matching uses "details such as the amount, merchant, transaction date, and card information". "Ramp treats a receipt date within one calendar day before or after the transaction date as a date match." "Ramp can match receipts to pending transactions, so you do not need to wait for the charge to post." When no matching charge exists yet, "the receipt attaches to the closest existing same-vendor transaction". Wrong matches can happen with "Two same-vendor transactions on adjacent days for the same amount". Amazon order confirmations don't auto-match because the "order confirmation amount does not reliably match the final charge".
- Safe wording: "Ramp says it matches receipts using amount, merchant, date and card details, and treats dates within one day as a match. It also says same-amount charges from the same vendor on adjacent days can be matched to the wrong transaction."

### 5b. Brex. VERIFIED (vendor help pages, no dates shown)
- Sources: https://www.brex.com/support/receipts-for-expenses and https://www.brex.com/support/managing-your-expenses
- Quotes: "Receipts are considered validated if at least two out of the three fields (merchant, amount, purchase date) match the expense." "Only receipts less than two months old will match automatically." "When you submit a receipt that Brex can't automatically match to an expense, we save it for you to match manually." "A pending expense is a charge that Brex has approved, but the merchant's system hasn't yet cleared." "A cleared expense is one which has been approved both by Brex and the merchant." Refunds: "a credit will show on your account within 30 business days"; "If successful, the refund will appear as a note in the original expense's details instead of a separate expense". Otherwise the refund shows as a separate expense once it clears.
- Safe wording: "Brex says a receipt is validated when two of three fields (merchant, amount, purchase date) match. Refunds it can link to the original purchase appear on that expense; others appear as separate items."

### 5c. Expensify. VERIFIED (vendor help pages, no dates shown)
- Merge rules and duplicates: https://help.expensify.com/articles/new-expensify/reports-and-expenses/Why-Expenses-Duplicate
  - Merge conditions: "The amounts match exactly (or fall within the allowed tolerance)"; "The transaction dates match"; "The currencies match or fall within the allowed foreign exchange tolerance"; "Only one possible match exists". Timing: "A matching card transaction can merge automatically if it posts within seven days of the receipt being SmartScanned". For some direct connections a transaction "can also merge before posting if it imports as pending within that same seven-day window."
  - Duplicate causes: "A receipt and imported credit card transaction for the same purchase did not merge automatically"; "The same receipt was uploaded more than once"; "A card transaction was imported more than once".
- Feed types: https://help.expensify.com/articles/new-expensify/connect-credit-cards/connect-company-cards/Learn-About-Company-Card-Connections
  - Commercial feeds use Visa (VCF), Mastercard (CDF) and American Express (GL1025) files: "your bank delivers a daily file to Expensify containing card transactions." The other options are a direct connection and spreadsheet import.
- Spreadsheet deduplication: https://help.expensify.com/articles/new-expensify/connect-credit-cards/connect-company-cards/Import-Company-Card-Transactions-From-a-Spreadsheet
  - With Unique ID mapped, "Expensify skips the rows it has already imported and only adds the new ones." "Each Unique ID value must also be more than 5 characters long."
- Safe wording: "Expensify says it merges a receipt into a card transaction only when amount, date and currency line up and only one possible match exists. It lists unmerged receipts, re-uploaded receipts and re-imported card transactions as the usual causes of duplicates."

### 5d. American Express feeds. PARTIAL
- Only seen as a commercial feed format (GL1025, via Expensify) and as a NetSuite automatic connection (3d). I did not read an Amex help page on corporate card feeds.

---

## 6. Card transaction behavior (issuer and network pages)

### 6a. Merchant name on the statement can differ from the store name. VERIFIED
- Source: Capital One, https://www.capitalone.com/learn-grow/money-management/what-is-this-credit-card-charge/ (published March 10, 2026)
- Quotes: "Many businesses use different names for their store and their actual business registration. This can lead to confusion on credit card statements, because the name on your statement may not be the same as the one you did business with." "An unfamiliar business might be a parent company or a third-party partner that helps handle billings."
- Supporting: American Express, https://www.americanexpress.com/en-us/credit-cards/credit-intel/what-is-this-charge-on-my-credit-card/ (May 23, 2025): "a business lists itself with a coded name that doesn't correspond to the name you use for it".
- Safe wording: "The merchant name on a card statement often differs from the store's trading name. It may be the registered business name, a coded name, or a parent company or billing partner."

### 6b. Pending amounts can change or drop off, and posting timing varies. VERIFIED
- Source: Capital One, https://www.capitalone.com/help-center/credit-cards/card-pending-transactions/ (no date shown)
- Quotes: "A pending transaction amount may change or drop off of your account entirely." Reasons it gives: "A restaurant accounts for a tip you added to your bill." "A gas station removes the authorization fee they charge for paying at the pump." "A hotel or car rental agency adjusts for what they estimated for incidentals." "Transactions usually post within 72 hours, but sometimes it can take up to 5 days."
- Safe wording: "A pending card authorization can change amount, for example when a tip is added or a hotel adjusts an incidentals hold, or it can disappear. Capital One says transactions usually post within 72 hours but can take up to five days."

### 6c. Exchange rate used for foreign transactions. PARTIAL (the brief's premise is wrong for Visa)
- Source: Visa, https://www.visa.com/en-us/personal/travel/exchange-rate-calculator (no date shown)
- Quotes: "Visa applies the foreign exchange rate available at the time of the authorization". Fallback: "Visa will apply the exchange rate available at the time of the processing of the transaction." The issuer "may or may not use the rate indicated by this calculator to bill you" and "may impose additional fees for foreign transactions".
- Correction: Visa now applies the authorization-time rate, not the processing-date rate. Do NOT write that conversion always happens at the processing-date rate.
- Mastercard's currency converter page returned 403, so I could not verify Mastercard's practice.
- Safe wording: "The billed home-currency amount of a foreign card transaction may not equal a converted receipt total. Visa says it normally applies the rate available at authorization, and issuers may use a different rate or add foreign transaction fees. Reconciliation should compare the original-currency amount on the receipt, and allow a tolerance on the converted amount."

---

## 7. Receipt and substantiation requirements

### 7a. IRS Publication 463 (2025, for 2025 returns). VERIFIED
- Source: https://www.irs.gov/publications/p463 (Publication 463 (2025))
- Quotes:
  - Chapter 5: documentary evidence "will ordinarily be considered adequate if it shows the amount, date, place, and essential character of the expense."
  - Table 5-1 elements to prove: Amount, Time, Place, Business purpose.
  - Chapter 6, accountable plan rules: a "business connection"; "You must adequately account to your employer for these expenses within a reasonable period of time."; "You must return any excess reimbursement or allowance within a reasonable period of time."
- Safe wording: "For US federal tax purposes, IRS Publication 463 says documentary evidence such as a receipt is ordinarily adequate if it shows the amount, date, place and essential character of the expense, and the business purpose also has to be supported. This article is not tax advice; confirm requirements with your tax adviser."
- Scope: Publication 463 covers travel, gift and car expenses. Use it as an example of what records typically need to show, not as a universal rule.

### 7b. HMRC. PARTIAL
- Source: https://www.gov.uk/self-employed-records (no date shown)
- Quote: "You must keep records of your business income and expenses for your Self Assessment tax return". The overview lists no specific fields, and I did not read the subpages.
- Safe wording, if used at all: "UK self-employed businesses must keep records of business income and expenses (GOV.UK)." Better to omit it.

---

## 8. Idempotency. VERIFIED
- IETF: https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/ (draft-09, 21 Nov 2026, Standards Track Internet-Draft, not yet an RFC). It defines an idempotent operation as one that "can be applied multiple times without changing the result" beyond the first application. The Idempotency-Key header "can be used to make non-idempotent HTTP methods" such as POST and PATCH fault-tolerant.
- Stripe: https://docs.stripe.com/api/idempotent_requests. Quote: "The API supports idempotency for safely retrying requests without accidentally performing the same operation twice." "if a connection error occurs, you can safely repeat the request without risk of creating a second object or performing the update twice."
- Accounting-specific support: Xero's Bank Feeds API Idempotency-Key header "allows you to safely retry requests without the risk of duplicate processing" (see 1a).
- Safe wording: "A sync that posts approved card transactions to the ledger should be idempotent, so a retried request can't create a second entry. APIs such as Stripe's and Xero's Bank Feeds API support an idempotency key for this, and the IETF is standardizing an Idempotency-Key HTTP header (currently an Internet-Draft)."

## 9. Separation of duty. VERIFIED
- Source: NIST CSRC glossary, https://csrc.nist.gov/glossary/term/separation_of_duty (definition from NIST SP 800-192)
- Quote: "refers to the principle that no user should be given enough privileges to misuse the system on their own." "An example of dynamic separation of duty is the two-person rule."
- Safe wording: "NIST defines separation of duty as the principle that no user should be given enough privileges to misuse the system on their own. In card reconciliation, the person or automation that proposes a match should not also be the one that approves and posts it."

---

## Not verified or blocked
- Every central.xero.com article: JavaScript-rendered, so the content was empty. This covers the Find & Match steps, the steps for deleting statement lines, and Hubdoc matching details.
- Mastercard currency converter: HTTP 403.
- Continia Learn credit card setup page: HTTP 404.
- No NetSuite page found on transaction IDs for deduplication.
- No Amex corporate card feed help page read.
