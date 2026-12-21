# 06 - Evidence: month-end close process automation (21 Dec 2026)

Gathered by an evidence agent; every quote used in the post was then re-checked by curl against raw HTML on 21 Dec 2026 (GAO checked in the official PDF text, gao.gov blocks curl).

Used: PCAOB AS 2201 .26; GAO-25-107721 segregation of duties; D365 Finance financial period close workspace; Business Central Copilot reconciliation (preview) and close years/periods; NetSuite Accounting Period Close; IRS record retention; Journal of Accountancy 2015 risk-ranking. QuickBooks closing-date page (WebFetch only) supports the example's closing date step and is listed in sources only.
Not used: Xero lock dates (NOT VERIFIED, JS-only pages), QuickBooks reconciliation and Intuit AI (NOT VERIFIED), Business Central general journal approval (NOT VERIFIED), all vendor statistics and close-time benchmarks (FloQast, Vena, etc.).

---

# Month-end close automation: primary-source evidence (checked 2026-12-21)

Method: each page fetched with `curl -s -L -A "Mozilla/5.0"`, scripts and styles removed, tags stripped, entities decoded, &nbsp; turned into spaces, curly quotes made straight, whitespace collapsed (scratchpad/mec/strip.cjs). Quotes were then grepped from that text.
- **curl-verified** = the sentence is in the curl-fetched raw HTML text.
- **WebFetch only** = curl failed, so the text comes only from WebFetch's rendering of the page.
- **PDF-verified** = text extracted with pdftotext from the official PDF.
No search snippets were used as evidence. Search was used only to find URLs.

---

## 1. PCAOB AS 2201, paragraph .26 (period-end financial reporting process)
- URL: https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201
- Opened: yes, HTTP 200
- Quotes (all **curl-verified**):
  - ".26 Period-end Financial Reporting Process. Because of its importance to financial reporting and to the auditor's opinions on internal control over financial reporting and the financial statements, the auditor must evaluate the period-end financial reporting process."
  - "The period-end financial reporting process includes the following - Procedures used to enter transaction totals into the general ledger; Procedures related to the selection and application of accounting policies; Procedures used to initiate, authorize, record, and process journal entries in the general ledger; Procedures used to record recurring and nonrecurring adjustments to the annual and quarterly financial statements; and Procedures for preparing annual and quarterly financial statements and related disclosures."
  - (.27) "As part of evaluating the period-end financial reporting process, the auditor should assess - Inputs, procedures performed, and outputs of the processes the company uses to produce its annual and quarterly financial statements; The extent of information technology ("IT") involvement in the period-end financial reporting process; Who participates from management; The locations involved in the period-end financial reporting process; The types of adjusting and consolidating entries; and The nature and extent of the oversight of the process by management, the board of directors, and the audit committee."
  - On segregation of duties in smaller companies: "For example, a smaller, less complex company might have fewer employees in the accounting function, limiting opportunities to segregate duties and leading the company to implement alternative controls to achieve its control objectives."
- Note: the list items are bullets on the page. The " - " and ";" separators come from flattening the HTML. AS 2201 applies to audits of public companies (integrated audits), so the article should present it as an auditing standard, not as a requirement for private companies.

## 2. GAO Green Book: segregation of duties
- GAO-14-704G PDF: https://www.gao.gov/assets/gao-14-704g.pdf. curl returned **403**. Did not retry. https://www.gao.gov/greenbook also returned 403 to curl.
- govinfo.gov copy of GAO-14-704G: "Page Not Found" (not used).
- Current edition landing page: https://www.gao.gov/products/gao-25-107721. Opened through WebFetch. Title is "Standards for Internal Control in the Federal Government" and the page calls it "commonly known as the 'Green Book'" (WebFetch only).
- PDF: https://www.gao.gov/assets/gao-25-107721.pdf. Downloaded through WebFetch, text extracted with pdftotext (**PDF-verified**). Cover reads "GAO-25-107721, May 2025". It says: "The 2025 revision of Standards for Internal Control in the Federal Government supersedes the Standards for Internal Control in the Federal Government (GAO-14-704G) issued in September 2014." and "The 2025 revision ... is effective beginning with fiscal year 2026 and the FMFIA reports covering that year."
- Quotes (**PDF-verified**, GAO-25-107721):
  - 10.21: "Management considers segregation of duties in designing control activities so that incompatible duties are segregated. Where such segregation is not practical, management designs alternative control activities to mitigate the risk."
  - 10.22: "Segregation of duties helps prevent fraud, waste, and abuse in the internal control system. Management considers the need to separate control activities related to authority, custody, and accounting of operations to achieve adequate segregation of duties within the entity's business processes. Segregation of duties can mitigate the risk of management override."
  - From the list of control activities: "Segregation of duties - Management divides or segregates key duties and responsibilities among different people to reduce the risk of error, misuse, or fraud. This includes separating the responsibilities for authorizing transactions, processing and recording them, reviewing the transactions, and handling any related assets so that no one individual controls all key aspects of a transaction or event."
- COSO: https://www.coso.org/internal-control opened (200), but the stripped text contains no segregation-of-duties sentence. Not used.
- Note: cite GAO-25-107721 (2025 revision), not GAO-14-704G, which it supersedes. The Green Book is written for federal entities, and the article should describe it that way ("the GAO's federal internal control standards").

## 3. Microsoft Dynamics 365 Finance: Financial period close workspace
- URL: https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/financial-period-close-workspace
- Opened: yes, HTTP 200. Canonical URL matches. ms.date 2026-04-01.
- Quotes (all **curl-verified**):
  - "The Financial period close workspace helps you track your financial closing processes across companies, areas, and people."
  - "Use a financial close template to define all tasks that are part of a closing process."
  - "In the template, you must define a relative due date for each closing task."
  - "You can define task dependencies in the template."
  - "Use the various templates to track the closing processes for different period types, such as month end or year end, or to track companies that use different closing processes."
  - "You use a closing schedule to assign a financial close template to a specific financial period that must be closed."
  - "The tasks from the template are then automatically generated for the specified period, and the new closing schedule is added to the workspace."
  - "A closing task is a recurring work effort that you assign to an individual to complete as part of each closing process."
  - "On the Resources tab, you define the people who are involved in the closing processes." / "Assign any employee who is responsible for a closing task."
  - "Define the working days for closing processes, and use the calendar for scheduling closing tasks."
  - "In the Tasks and status section, you see the status of the overall closing schedule broken down in various ways: status by company, status by area, and status by person who is responsible."
  - "You can see tasks that are past due, remaining tasks for today, tasks that are due today but are blocked because of dependencies, and all remaining tasks for the process."
  - "A task that is blocked by dependencies can't be marked as completed."

## 4. Microsoft Dynamics 365 Business Central
### 4a. Bank reconciliation: Match Automatically
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/bank-how-reconcile-bank-accounts-separately (title "Reconcile bank accounts"). Opened, HTTP 200, ms.date 2026-12-08.
- Quotes (**curl-verified**):
  - "Reconciling transactions in statements from your bank with bank entries in Business Central is referred to as matching."
  - "There are three ways to match transactions with bank entries: Automatically, by using the Match Automatically action. Automatically, by using the Reconcile with Copilot action. ... Manually, by selecting lines in both panes ..."
  - "You can overwrite the suggested automatic matching, and you can choose to not use automatic matching at all."
  - "Tip You can use a mix of manual and automatic matching." / "If you manually matched entries, automatic matching won't overwrite your selections."
  - "Note You can't post a bank reconciliation if you do many-to-one matching and the combined amounts contain differences."
### 4b. Copilot bank reconciliation assist (AI, human review)
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/bank-reconciliation-with-copilot (title "Reconcile bank accounts with Copilot (preview)"). Opened, HTTP 200, ms.date 2026-10-02.
- Quotes (**curl-verified**):
  - "Bank account reconciliation assist is a set of AI-powered features that help you reconcile bank accounts."
  - "Although automatch works well, the algorithms that it uses can sometimes result in many unmatched transactions. Copilot uses AI technology to inspect those unmatched transactions and identify more matches, based on the dates, amounts, and descriptions."
  - "For residual bank transactions that can't be matched to any ledger entries, Copilot compares the transaction description with G/L account names and then suggests the most likely G/L account to post to."
  - "In the Match proposals section, review the proposed matches line by line."
  - "Review the proposals line by line to ensure the accuracy of the suggested payments for posting."
- Note: this feature is a **preview**.
### 4c. Posting periods (Allow Posting From / To)
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/finance-how-specify-posting-periods (title "Specify posting periods"). Opened, HTTP 200, ms.date 2026-03-18. My first guess, .../ui-set-up-general-ledger, returned 404.
- Quotes (**curl-verified**):
  - "Use posting periods to specify when users can post to the general ledger."
  - "On the General Ledger Setup page, define the period by entering dates in the Allow Posting From and Allow Posting To fields."
  - "These posting periods apply to the company and to all users. To allow for exceptions, you can define different posting periods for specific users on the User Setup page."
### 4d. Close years and periods
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/year-close-years-periods. Opened, HTTP 200, ms.date 2026-11-11.
- Quotes (**curl-verified**):
  - "Closing a fiscal year doesn't prevent further posting to it. Use posting date restrictions to control when entries can be posted."
  - "Depending on your business needs, you might want to restrict user posting date ranges at the start of the period-end process or after it."
  - "Print reports to verify general ledger, customer, vendor, and bank account balances before closing a period."
### 4e. Approval workflows
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows (title "Approve or reject documents in workflows"). Opened, HTTP 200, ms.date 2025-10-16.
- Quote (**curl-verified**): "Core approval workflows for purchases documents, sales documents, payment journals, customer cards, and item cards are ready to start as guides."
- I did not find a separate general journal batch approval page in this pass. For that specific claim: NOT VERIFIED.

## 5. QuickBooks Online: closing date and password
- First URL tried: https://quickbooks.intuit.com/learn-support/en-us/help-article/close-books/close-books-quickbooks-online/L4dTE4tDk_US_en_US. curl failed at the connection level (curl exit 56, connection reset, also with -4). WebFetch returned **404**. The URL is likely wrong.
- Used instead: https://quickbooks.intuit.com/learn-support/en-us/help-article/customer-company-settings/edit-closed-books/L76xHuaZ5_US_en_US ("Edit your closed books in QuickBooks"). curl failed again (the quickbooks.intuit.com host refuses curl from this machine). Opened through WebFetch.
- Quotes (**WebFetch only**):
  - "If you need to change the closing date, or forgot the password you used to lock your books, don't worry."
  - "Before you start, sign in to QuickBooks Online as a primary admin or company admin." / "Only admins can make these changes."
  - Steps: "Go to Settings, then select Account and settings." "Select the Advanced tab." "Select Edit ✎ in the Accounting section." "Change the Closing date. Note: To change your password, just enter a new password and confirm it."
  - "You can use an Exceptions to Closing Date report to see any changes made after you close your books."
- Reconciliation article: not fetched (host blocked for curl). NOT VERIFIED.

## 6. Xero
### 6a. Lock dates: NOT VERIFIED
- https://central.xero.com/s/article/Set-lock-dates gave curl 200, but the page is a JavaScript-only shell with no article text.
- https://help.xero.com/Settings_LockDate redirects (301) to https://central.xero.com/s/article/Set-up-and-work-with-lock-dates. That is a JS shell for curl too, and WebFetch reported empty content.
- https://developer.xero.com/documentation/api/accounting/organisation is a JS shell ("This app works with JavaScript enabled.").
- https://www.xero.com/us/glossary/lock-date/ returned 404.
- Result: no official sentence on period or year-end lock dates could be verified. NOT VERIFIED.
### 6b. Bank reconciliation suggested matches, bank rules, JAX (AI)
- URL: https://www.xero.com/us/accounting-software/reconcile-bank-transactions/. Opened, HTTP 200. This is a Xero US product/marketing page, not a help article.
- Quotes (**curl-verified**):
  - "JAX takes care of high-confidence matches automatically, so you can spend your time on the transactions that need you."
  - "JAX automates high-confidence matches, and you can check or change any of them."
  - "Otherwise, it suggests a match and learns from your corrections."
  - "Pick which bank accounts JAX works on and check the reasoning behind each match."
  - "Every reconciled transaction carries a label: Rule, Match, Memory, Prediction or Manual."
  - "Accept suggested matches for recurring invoices and bills, based on your history"
  - "Set up bank rules that handle repeat transactions and help JAX automate reconciliation"
  - "Run the Bank Reconciliation Summary report to check for missing, deleted or duplicated transactions when balances don't match."
  - "Automated reconciliation software matches your bank transactions to your accounting records, so you check fewer entries by hand."

## 7. Oracle NetSuite: Period Close Checklist
- My first guess, section_N1452385.html, returned 404. Correct pages were found through search, and all opened with HTTP 200:
  - https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N1452509.html ("Accounting Period Close")
  - https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N1455781.html ("Using the Period Close Checklist")
  - https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N1451780.html ("Locking and Unlocking Accounting Periods")
- Quotes (all **curl-verified**):
  - N1452509: "Closing an accounting period means changing its status from Open to Closed. A status of Closed indicates that posting transactions for the period have been completed. This status prevents posting to the general ledger for any dates included in the period, by anyone."
  - N1452509: "Closing a period should be a final step, after a process of accounts review and reconciliation to ensure correctness and balance."
  - N1452509: "From this checklist, you can complete required tasks in sequence, and then close the period. Preliminary tasks lock the period to limit posting transactions. Locking tasks include Lock A/P, Lock A/R, Lock Payroll (if the Payroll feature is enabled), and Lock All."
  - N1452509: "Other tasks such as Create Intercompany Adjustments, Revalue Open Foreign Currency Balances, Recognize Revenue, Reclassify Revenue, and Calculate Consolidated Exchange Rates, provide necessary adjustments."
  - N1455781: "To close a period, you must first lock out transactions that post to A/P, A/R, and Payroll if applicable, and then review accounts and perform any necessary adjustments."
  - N1455781: "You might also be required to reconcile negative inventory, correct transaction/period date mismatches, or validate gapless GL audit numbering."
  - N1455781: "After you have completed these tasks, you can close the period to exclude all posting transactions. Later, if additional postings are required, you can reopen the period."
  - N1451780: "To lock A/R transactions in the period, click the Lock A/R icon, then click Lock."
- Note: I found no verbatim "Resolve Date/Period Mismatches" task-name sentence on these pages, though "correct transaction/period date mismatches" is verified. The dependencies page (section_4317009345.html) was not fetched.

## 8. IRS: How long should I keep records?
- URL: https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records. Opened, HTTP 200. The page shows "Page Last Reviewed or Updated: 30-Jun-2026".
- Quotes (all **curl-verified**):
  - "Keep records for 3 years if situations (4), (5), and (6) below do not apply to you."
  - "Keep records for 3 years from the date you filed your original return or 2 years from the date you paid the tax, whichever is later, if you file a claim for credit or refund after you file your return."
  - "Keep records for 7 years if you file a claim for a loss from worthless securities or bad debt deduction."
  - "Keep records for 6 years if you do not report income that you should report, and it is more than 25% of the gross income shown on your return."
  - "Keep records indefinitely if you do not file a return." / "Keep records indefinitely if you file a fraudulent return."
  - "Keep employment tax records for at least 4 years after the date that the tax becomes due or is paid, whichever is later."

## 9. Optional
### Journal of Accountancy (AICPA)
- https://www.journalofaccountancy.com/newsletters/2015/nov/best-practices-to-improve-account-reconciliation/ ("Best practices to improve account reconciliation", Marc Ursick, CPA, November 9, 2015, marked as an archive item). Opened, HTTP 200.
  - **curl-verified**: "Also known as a "risk-based approach," one key best practice within the reconciliations process is to identify the accounts that inherently have the greatest risk of error."
  - **curl-verified**: "A common approach to this is "risk-ranking" balance sheet accounts with a designation of high, medium, or low."
  - **curl-verified**: "Ultimately, the risk rating of the account determines how often the account is reconciled (e.g., monthly, quarterly) as well as the due date of the reconciliation (e.g., business day 6)." The line breaks after "e." in the text are a sentence-splitting artefact. The full phrase is on the page.
- https://www.journalofaccountancy.com/issues/2018/mar/streamline-month-end-close/ ("How organizations can streamline the month-end close", Liz Farr, March 1, 2018). Opened, HTTP 200.
  - **curl-verified**: "Standard procedures - and checklists - are vital for speed and accuracy."
  - **curl-verified**: "Frequent reconciliations of key accounts - such as cash - reduce the work needed to close the books."
- A 2023 JofA URL I guessed (issues/2023/aug/...) returned 404. Not used.
### AI with human review (official docs)
- Microsoft Business Central Copilot reconciliation (preview): "Review the proposals line by line to ensure the accuracy of the suggested payments for posting." (**curl-verified**, see 4b)
- Xero JAX: "JAX automates high-confidence matches, and you can check or change any of them." (**curl-verified**, see 6b; marketing page)
- Intuit AI features: not checked (host blocked for curl). NOT VERIFIED.

## Blocked or unverified summary
- gao.gov: 403 to curl. The current Green Book PDF was obtained through WebFetch and pdftotext.
- quickbooks.intuit.com: connection reset for curl. WebFetch only.
- central.xero.com, help.xero.com, developer.xero.com: JS shells. **Xero lock dates NOT VERIFIED.**
- Business Central general journal approval workflow: NOT VERIFIED (only "payment journals" verified).
- QuickBooks reconciliation and Intuit AI: NOT VERIFIED.
