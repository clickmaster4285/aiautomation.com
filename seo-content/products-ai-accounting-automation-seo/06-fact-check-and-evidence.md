# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (27 entries).

## Notes

- Xero JAX facts are from Xero’s product page and blog; Xero Central did not load, so Xero lock dates and journals are not stated.
- Business Central Copilot reconciliation is still titled "(preview)"; the page calls it an assist and a trial in the example.
- ICFR definition and compensating controls cited via SEC Release 33-8810 (2007), not the live CFR (blocked).
- IRS 6-year rule stated only as "longer in some situations".
- GAO Green Book cited as authoritative guidance, not as a rule binding private companies.
- FloQast and BlackLine not used (docs blocked or unreadable).

## Appendix A · Vendor facts
Researched 10 Dec 2026. The quotes below are the exact text returned by the page fetch tool. Spot-check the wording on the live page before publishing.
Legend: [V] = quote fetched from the page listed. [UNVERIFIED] = page could not be read, so no quote is given.

---
## 1. Xero

**Access note:** central.xero.com (Xero Central help) and developer.xero.com loaded as blank pages (they are rendered with JavaScript). Each URL was tried once. These failed:
- https://central.xero.com/0/article/Set-up-and-work-with-lock-dates (lock dates)
- https://central.xero.com/0/article/Reconcile-your-bank-account?userregion=true
- https://central.xero.com/0/article/Reconcile-a-period
- https://central.xero.com/s/article/How-to-use-automatic-bank-reconciliation-UK
- https://central.xero.com/s/article/View-edit-or-copy-a-manual-journal (help.xero.com/ManualJournals-Reverse redirects here)
- https://developer.xero.com/documentation/api/accounting/organisation (PeriodLockDate / EndOfYearLockDate)
- https://developer.xero.com/documentation/api/accounting/manualjournals

=> **[UNVERIFIED]** Xero lock dates (period lock / advisor lock), history and notes, auto-reversing manual journals, repeating journals. No primary quote was obtained. The search-tool summaries say: Xero has lock dates that stop changes to past periods; transactions in a locked period show a padlock and can't be removed and redone; editing a posted manual journal reverses the original and posts a new one with a new Journal ID. None of these were confirmed verbatim.

### JAX / Auto Bank Reconciliation [V]. Source is a vendor product page (xero.com), not the help centre
Page: "Bank Reconciliation Software | Account Reconciliation | Xero US", Xero, https://www.xero.com/us/accounting-software/reconcile-bank-transactions/ (no date shown)
- "JAX reconciles a line only when it's highly confident."
- "Otherwise, it suggests a match and learns from your corrections."
- "JAX automates high-confidence matches, and you can check or change any of them."
- Methods: Rule "when a bank rule applies"; Match "when the transaction matches an existing Xero record"; Memory "based on how you've reconciled similar transactions"; Prediction "based on how other Xero users reconciled similar transactions."
- "A subscriber or admin can turn it on or off for each bank account."
- "See why JAX made each match."
- "Need to fix a match? Edit the account code or use remove and redo, and JAX learns from your correction."
- "Accept suggested matches for recurring invoices and bills, based on your history."

Page: "What's new in Auto Bank Reconciliation", Xero Blog, https://blog.xero.com/product-updates/auto-bank-rec-updates/ (published 14 Aug 2026, updated 19 Aug 2026). This is the vendor's blog, not documentation.
- "Auto Bank Reconciliation only reconciles transactions when it has a high level of confidence."
- If confidence is low, "it leaves the transaction for you to reconcile."
- The Reconciled page shows "Whether it was reconciled using a match, rule, memory or prediction, or reconciled manually by you."
- You can "review, edit and continue, without removing the reconciliation or navigating away."

---
## 2. QuickBooks Online (Intuit help articles) [V]

**Closing the books**: "Lock your books in QuickBooks Online", Intuit, https://quickbooks.intuit.com/learn-support/en-us/help-article/close-books/close-books-quickbooks-online/L59LelyPM_US_en_US (Updated 12/1/2026)
- "Lock your books to stop changes to past transactions."
- "You can't edit any transactions before the closing date."
- Options: "Allow changes after viewing a warning" / "Allow changes after viewing a warning and entering password"
- "Any attempt to change transactions dated on or before the lock date will trigger the warning or password prompt you set."

**Bank feed matching**: "Match your bank and credit card transactions", Intuit, https://quickbooks.intuit.com/learn-support/en-us/help-article/bank-feeds/match-online-bank-transactions-quickbooks-online/L6qyw0PvP_US_en_US (Updated 8/14/2026)
- "QuickBooks automatically suggests matches for transactions with the same amount within a specific date range"
- Match: "Choose this option if you already entered a record for the transaction in QuickBooks." Categorize: "Choose this option if you don't have an existing record."
- "Always verify that you actually sent or received the payment before you complete the match."
- "Select Post once you verify the match."

**AI suggestions and confidence**: "How AI suggestions help match and categorize bank transactions", Intuit, https://quickbooks.intuit.com/learn-support/en-us/help-article/bank-transactions/ai-suggestions-help-match-categorize-bank/L8FHOh4AD_US_en_US (Updated 11/4/2026)
- "It suggests the most likely match or category based on your history and the transaction details."
- "Every suggested match now shows a confidence badge."
- "The score is clear and explainable — green means strong evidence in your books, not a guess."
- "Low-confidence suggestions are filtered out of the inline feed entirely, so you focus only on what needs your judgment."
- Blue info signal: "Confirm the suggestion is right before you select Post." Orange alert: "QuickBooks has limited data behind the suggestion."
- "Accounting AI groups transactions which QuickBooks has high confidence is ready to post."
- "The warning is guidance, not a lock."
- "You can always change the category if you need to, and QuickBooks will learn for next time."

**Accounting AI (agent) features**: "Learn about Accounting AI features", Intuit (en-global), https://quickbooks.intuit.com/learn-support/en-global/help-article/bank-transactions/learn-accounting-agent-features/L6pl9rv94_ROW_en (the page says "4 weeks ago"; no exact date)
- "Ready to post groups the transactions that your Accounting AI is confident you'd be able to post"
- "You can also make any changes first, if needed."
- "Your Accounting AI can review and analyse the trends for potential accounting issues"
- "Use this feature as a supplemental review so you can close your books with confidence."
- Note: the name "Intuit Assist" did not appear on any help article fetched. Intuit's help centre calls the feature "Accounting AI".

**Reconcile (including AI reconciliation)**: "Reconcile an account in QuickBooks Online", Intuit, https://quickbooks.intuit.com/learn-support/en-us/help-article/statement-reconciliation/reconcile-account-quickbooks-online/L3XzsllsK_US_en_US (Updated 8/5/2026)
- "Continue matching until the Difference is $0.00."
- "Optional: If you are using our AI-powered reconciliation, upload the account statement."
- "This method allows you to upload a bank statement and let QuickBooks automatically extract the data."
- "If a transaction is marked For review, click the sparkle icon."
- "The AI will diagnose the issue and suggest a resolution."
- "The Review status means you need to do something with the transaction before completing the reconciliation."

**Audit log**: "Use the audit log in QuickBooks Online", Intuit, https://quickbooks.intuit.com/learn-support/en-us/help-article/audit-log/use-audit-log-quickbooks-online/L2WoVnW6I_US_en_US (Updated 8/4/2026)
- "QuickBooks Online tracks not only financial transactions but all account activities in the audit log."
- "This includes user sign-ins, changes to QuickBooks settings, edits to customers, vendors, employees, and payroll submission."
- "Use the fields on the Filter panel to choose the appropriate User, Date, or Events filter."

**Reversing journal entries**: "Reverse or delete a journal entry", Intuit, https://quickbooks.intuit.com/learn-support/en-us/help-article/journal-entries/reverse-delete-journal-entry-quickbooks-online/L2prlrnkh_US_en_US (Updated 8/5/2026)
- "If you need to allocate a transaction between two accounting periods or fix a debit and credit error, follow these steps."
- "When you reverse a journal entry, QuickBooks creates a new journal entry to balance it."
- "The new journal entry is dated the first day of the month following the original journal entry date."
- [UNVERIFIED on a help article] QBO has no auto-reversing checkbox on recurring journal templates. Only Intuit community threads say this.

**Recurring transactions**: "Create recurring invoices and other transactions in QuickBooks Online", Intuit, https://quickbooks.intuit.com/learn-support/en-us/help-article/recurring-transactions/create-recurring-transactions-quickbooks-online/L3WoKX2R8_US_en_US (Updated 8/5/2026)
- "Scheduled transactions other than invoices can be sent automatically without any changes."
- "Reminders are created at regular times, but you need to edit and send them yourself."
- "Unscheduled transactions need to be created and sent each time."
- (The page is mostly about invoices. It does not mention journal entries by name in the quoted text.)

---
## 3. Oracle NetSuite (docs.oracle.com, no dates shown) [V]

**Intelligent Transaction Matching**: "NetSuite Applications Suite - System Reconciliation Rules", https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_160374863744.html
- "Intelligent Transaction Matching runs built-in matching rules to match imported data with existing account transactions in NetSuite."
- "You can find these rules on the Reconciliation Rules page, although you can't edit or remove them."
- Rule order: Match on Transaction Number and Amount; Match on Amount and Transaction Number without Prefixes and Leading Zeros; Match on Amount when Date is within 3 Previous Days; Match on Amount when Date is within 90 Previous Days.
- "If a rule finds two or more possible matches, the rule can't match the transaction automatically."
- "If two or more candidate transactions are still equally plausible based on the available details, you must review the candidates and manually select the correct match."

**Period Close Checklist**: "NetSuite Applications Suite - Using the Period Close Checklist", https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N1455781.html
- "All tasks are completed from the Period Close Checklist page."
- "To close a period, you must first lock out transactions that post to A/P, A/R, and Payroll if applicable, and then review accounts and perform any necessary adjustments."
- "Tasks are listed in the order in which they should be completed."
- "You can't, however, complete any other checklist tasks including closing the period until all previous periods have been closed."
- "If your user role has the Period Closing Management permission and the Allow Quick Close of Accounting Periods preference is enabled, you can omit closing the tasks one-by-one and close one or more accounting periods with a single click."

**Journal entry approval**: "NetSuite Applications Suite - Journal Entry Approval Overview", https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N1471271.html
- "NetSuite provides two journal entry approval accounting preferences."
- "When the Journal Entries box is checked, a workflow for journal entry approval handles approval routing."
- "The workflow may be a custom SuiteFlow or a SuiteApproval workflow."
- "Someone with Journal Approval (Edit or Full) permission must approve a journal entry before the entry posts to your general ledger."
- [Search snippet only, not fetched] A SuiteFlow workflow "routes a journal entry to as many as three different approvers": https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_4643662034.html

**Period End Journal Entries**: "NetSuite Applications Suite - Period End Journal Entries", https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1531269686.html
- "The Period End Journal Entries feature processes and posts subsidiary consolidation and income statement closing using a transaction type called Period End Journal."
- "Period end journals are generated automatically when you complete the Create Period End Journals task on the Period Close Checklist."
- "This type of period end journal moves net income into retained earnings."
- "Period end journals don't support approvals. All period end journals are approved and posted automatically when you create them."

---
## 4. Microsoft Dynamics 365 Business Central (Microsoft Learn) [V]

**Match Automatically**: "Reconcile bank accounts - Business Central", https://learn.microsoft.com/en-us/dynamics365/business-central/bank-how-reconcile-bank-accounts-separately (updated 2026-12-09)
- "You can overwrite the suggested automatic matching, and you can choose to not use automatic matching at all."
- "You can investigate the basis for matches by using the Match Details action."
- Transaction Date Tolerance: "the span of days before and after the bank account ledger entry posting date within which the action searches for matching transaction dates"
- "If you manually matched entries, automatic matching won't overwrite your selections."
- "You can't post a bank account reconciliation that has differences."

**Copilot bank reconciliation assist (preview)**: "Reconcile bank accounts with Copilot (preview) - Business Central", https://learn.microsoft.com/en-us/dynamics365/business-central/bank-reconciliation-with-copilot (updated 2026-10-05)
- "Bank account reconciliation assist is a set of AI-powered features that help you reconcile bank accounts."
- "Copilot uses AI technology to inspect those unmatched transactions and identify more matches, based on the dates, amounts, and descriptions."
- "when you use Copilot, the automatch operation runs first to make the initial matches. Then Copilot runs to try to match transactions that the automatch operation didn't handle."
- "At this point, no match that Copilot proposed has been saved. Therefore, you have an opportunity to inspect the proposals and save or discard them as you want."
- "Copilot compares the transaction description with G/L account names and then suggests the most likely G/L account to post to."
- Status: the page title still says "(preview)".

**Posting periods**: "Specify posting periods - Business Central", https://learn.microsoft.com/en-us/dynamics365/business-central/finance-how-specify-posting-periods (updated 2026-04-01)
- "Use posting periods to specify when users can post to the general ledger."
- "define the period by entering dates in the Allow Posting From and Allow Posting To fields."
- "These posting periods apply to the company and to all users."
- "These posting periods overrule the periods specified on the General Ledger Setup page." (refers to User Setup)
- Date formulas: "Business Central calculates the period in which you allow posting based on your current work date."

**General journals, recurring/reversing, approvals**: "Working with general journals to post directly to G/L - Business Central", https://learn.microsoft.com/en-us/dynamics365/business-central/ui-work-general-journals (updated 2026-04-09)
- "Using recurring journals lets you post fixed and variable amounts, and specify automatic reversal entries for the day after the posting date."
- RF Reversing Fixed: "The amount on the journal line remains after posting, and a balancing entry is posted on the next day."
- "When using recurring general journals to post accruals at the end of a period, it's important to have full control over reversal entries."
- "If the field contains a date formula (for example, 5D for five days), the balancing entry is posted with a posting date calculated using the reversal date calculation."
- "You can't use allocation accounts in journal batches that have an approval workflow for creating journal lines."
- [Search snippet only, not fetched] "When you send a general journal batch or specific general journal lines for approval, Business Central ensures that people can't change them before or after they're approved." From the 2023 wave 2 release plan: https://learn.microsoft.com/en-us/dynamics365/release-plan/2023wave2/smb/dynamics365-business-central/more-control-over-general-journal-approvals

---
## 5. Sage Intacct (intacct.com/ia/docs, Sage's help site) [V]

**GL Outlier Detection**: "Enable GL Outlier Detection", https://www.intacct.com/ia/docs/en_US/help_action/General_Ledger/GL_Outlier_Detection/enable-GL-outliers.htm (Last modified Nov 5, 2026)
- "The service then evaluates new journal entries to assess whether they exceed historical patterns."
- Requirements: "At least 1 month of data that's less than 2 years old"; "At least 1,000 posted General Ledger journal entry lines"
- "Approvers can use this information to determine whether the transaction will be approved, corrected, or declined."

**Close Workspace**: "Set up Close Workspace", https://www.intacct.com/ia/docs/en_GB/help_action/Copilot/Close_Automation/Close_workspace/Setup/set-up-close-workspace.htm (Last modified 23 Oct 2026)
- "Use task templates, combined with checklist templates, as a starting point for new checklists."
- "We recommend creating a different checklist template for different close intervals."
- "Optionally, select a Checklist owner."

**Close Assistant**: "Use Close Assistant", https://www.intacct.com/ia/docs/en_US/help_action/Copilot/Close_Automation/Close_assistant/use-close-assistant.htm (Last modified Nov 20, 2026)
- "Copilot Close Assistant shows the close status of your applications and provides links to view related tasks."
- "An alert icon with an exclamation mark appears if a task is incomplete."

**Subledger Reconciliation Assistant**: "Use Subledger Reconciliation Assistant", https://www.intacct.com/ia/docs/en_US/help_action/Copilot/Close_Automation/Subledger_Reconciliation/use-subledger-reconciliation.htm (Last modified Oct 23, 2026)
- "Subledger Reconciliation Assistant scans your data to find variances between subledgers and General Ledger."
- "If a variance is detected, you'll receive an insight to alert you."
- "Subledger Reconciliation Assistant also provides guidance to help you investigate the variance."
- [Search snippet only] The 2025 R3 release notes say Close Automation reached general availability for the US and UK: https://www.intacct.com/ia/docs/en_US/releasenotes/2025/2025_Release_3/Copilot/2025-R3-close-automation.htm

Sage Accounting (small-business product): not researched or found.

---
## 6. Close-management software

**FloQast**: the help/training site https://floqademy.floqast.com/page/floqast-close returned **HTTP 403 (blocked; not retried)**. The vendor product page below was used instead (marketing page, not docs) [V]:
"Close Management | FloQast", https://www.floqast.com/close-management (no date)
- Checklists "track every task by owner, entity, task duration, dependencies and due date."
- "checklists roll forward automatically so each period starts ready to go."
- "Tie balances to support, track reconciling items, and enforce review and sign-off from one central workspace."
- "A completeness check confirms every account is reconciled before you close, with the record your auditors need."
- AI: "Every answer shows its reasoning and follows your existing permissions, so you can verify it before you act."

**BlackLine**: **[UNVERIFIED]**. No public help or docs site was found. https://www.blackline.com/products/financial-close/transaction-matching/ returned only 92 characters of text. The blog page came back truncated. The PDF at pages.blackline.com contained no readable text. The search summaries mention "pass rules", tolerances, exceptions, and "Verity Match" AI recommendations with confidence scores. None of this was confirmed verbatim, so do not quote it.

---
## 7. AI suggestions need user confirmation / match confidence (cross-reference)
- Business Central Copilot: "no match that Copilot proposed has been saved ... inspect the proposals and save or discard them" (Keep it / Discard it). [V]
- QuickBooks: confidence badge; "Confirm the suggestion is right before you select Post."; low-confidence suggestions filtered out. [V]
- NetSuite ITM: ambiguous matches are not auto-matched; "you must review the candidates and manually select the correct match." [V]
- Xero JAX: "reconciles a line only when it's highly confident ... Otherwise, it suggests a match" (product page/blog). [V]
- Sage Intacct outliers: approvers decide "approved, corrected, or declined." [V]
- NetSuite counterpoint: "Period end journals don't support approvals." [V]


## Appendix B · Rules

# Accounting automation: rules and professional guidance (primary sources)

Researched 10 December 2026. All quotes are verbatim from the URL given, as returned by the fetch tool (HTML pages) or by local text extraction (PDFs: GAO, PCAOB, SEC 33-8810). "VERIFIED" = page fetched and quote read on it. Anything not verified is marked.

---

## 1. UK Companies Act 2006, s.386 and s.388 — VERIFIED

**s.386 Duty to keep accounting records**
- Publisher: legislation.gov.uk (The National Archives)
- URL: https://www.legislation.gov.uk/ukpga/2006/46/section/386
- s.386(1): "Every company must keep adequate accounting records."
- s.386(2): "Adequate accounting records means records that are sufficient— (a) to show and explain the company's transactions, (b) to disclose with reasonable accuracy, at any time, the financial position of the company at that time, and (c) to enable the directors to ensure that any accounts required to be prepared comply with the requirements of this Act"
- Note: the page marks words omitted from para (c) with effect from 31 December 2020 (Brexit amendment); quote stops at "this Act".

**s.388 Where and for how long records to be kept**
- URL: https://www.legislation.gov.uk/ukpga/2006/46/section/388
- s.388(4): "Accounting records that a company is required by section 386 to keep must be preserved by it— (a) in the case of a private company, for three years from the date on which they are made; (b) in the case of a public company, for six years from the date on which they are made."

---

## 2. HMRC / GOV.UK record keeping — VERIFIED

**Limited companies**
- Title: "Running a limited company: your responsibilities" — section "Company and accounting records"
- Publisher: GOV.UK
- URL: https://www.gov.uk/running-a-limited-company/company-and-accounting-records
- Date: none shown on page
- Quote: "You must keep records for 6 years from the end of the last company financial year they relate to, or longer if:" ... "they show a transaction that covers more than one of the company's accounting periods" / "the company has bought something that it expects to last more than 6 years, like equipment or machinery" / "you sent your Company Tax Return late" / "HMRC has started a compliance check into your Company Tax Return"
- Accounting records include: "all money received and spent by the company..."; "details of assets owned by the company"; "debts the company owes or is owed"; "stock the company owns at the end of the financial year"; "all goods bought and sold"
- Page-writing note: the 6-year tax rule (HMRC) is longer than the 3-year Companies Act minimum for private companies; the practical retention period for a private company is therefore 6 years.

**Self-employed**
- Title: "Business records if you're self-employed: How long to keep your records"
- Publisher: GOV.UK
- URL: https://www.gov.uk/self-employed-records/how-long-to-keep-your-records
- Date: none shown
- Quote: "You must keep your records for at least 5 years after the 31 January submission deadline of the relevant tax year."

---

## 3. IRS: How long should I keep records? — VERIFIED

- Title: "How long should I keep records?"
- Publisher: Internal Revenue Service (irs.gov)
- URL: https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records
- Date: "Page Last Reviewed or Updated: 30-Jun-2026"
- Quotes:
  - "Keep records for 3 years if situations (4), (5), and (6) below do not apply to you."
  - "Keep records for 6 years if you do not report income that you should report" (the page continues: and it is more than 25% of gross income shown on the return — not separately quoted; check wording on page)
  - "Keep records for 7 years if you file a claim for a loss from worthless securities or bad debt deduction."
  - "Keep records indefinitely if you do not file a return."
  - "Keep records indefinitely if you file a fraudulent return."
  - "Keep employment tax records for at least 4 years after the date that the tax becomes due or is paid, whichever is later."

---

## 4. SEC / SOX Section 404 and ICFR definition

**eCFR 17 CFR 240.13a-15 — BLOCKED.** https://www.ecfr.gov/current/title-17/chapter-II/part-240/subpart-A/subject-group-ECFR4a1b53e8fe3f5a5/section-240.13a-15 redirected to unblock.federalregister.gov (bot block). Not retried. The Federal Register copy of Release 33-8238 was not attempted (same host family).

**SEC Interpretive Release 33-8810 — VERIFIED (PDF text extracted locally)**
- Title: "Commission Guidance Regarding Management's Report on Internal Control Over Financial Reporting Under Section 13(a) or 15(d) of the Securities Exchange Act of 1934" (Release Nos. 33-8810; 34-55929; FR-77)
- Publisher: U.S. Securities and Exchange Commission
- URL: https://www.sec.gov/files/rules/interp/2007/33-8810.pdf
- Date: effective June 27, 2007 (Release 34-55928 dated Jun. 20, 2007)
- Section 404 quote: "The rules we adopted in June 2003 to implement Section 404 of the Sarbanes-Oxley Act of 2002 ("Sarbanes-Oxley") require management to annually evaluate whether ICFR is effective at providing reasonable assurance and to disclose its assessment to investors."
- Also: "Management is responsible for maintaining evidential matter, including documentation, to provide reasonable support for its assessment."
- Useful for automation pages: "ICFR cannot provide absolute assurance due to its inherent limitations; it is a process that involves human diligence and compliance and is subject to lapses in judgment and breakdowns resulting from human failures."
- And on new IT systems: "management may implement compensating controls, such as manual reconciliations and verification, until such time that management has concluded that the IT controls within the system are adequate."
- ICFR definition, as quoted in footnote 17 of the release ("Exchange Act Rules 13a-15(f) and 15d-15(f) ... define internal control over financial reporting as:"):
  "A process designed by, or under the supervision of, the issuer's principal executive and principal financial officers, or persons performing similar functions, and effected by the issuer's board of directors, management and other personnel, to provide reasonable assurance regarding the reliability of financial reporting and the preparation of financial statements for external purposes in accordance with generally accepted accounting principles and includes those policies and procedures that:
  (1) Pertain to the maintenance of records that in reasonable detail accurately and fairly reflect the transactions and dispositions of the assets of the issuer;
  (2) Provide reasonable assurance that transactions are recorded as necessary to permit preparation of financial statements in accordance with generally accepted accounting principles, and that receipts and expenditures of the issuer are being made only in accordance with authorizations of management and directors of the registrant; and
  (3) Provide reasonable assurance regarding prevention or timely detection of unauthorized acquisition, use or disposition of the issuer's assets that could have a material effect on the financial statements."
  - CAVEAT (UNVERIFIED against current CFR): this is the 2007 SEC quotation of the rule, not the live eCFR text, which was blocked. Cite it as "as quoted in SEC Release 33-8810". (The release's bracket oddly cites "15d-15(b)"; the rule is 15d-15(f).)

**Supporting (VERIFIED, weaker):** "SOX 404 Guide: Introduction", SEC, modified 01/22/2008, https://www.sec.gov/files/info/smallbus/404guide/intro.shtml — "Section 404 of the Sarbanes-Oxley Act requires public companies' annual reports to include the company's own assessment" (sentence continues "of internal control over financial reporting, and an auditor's attestation" — continuation NOT verified verbatim). Dated; prefer 33-8810.

Landing page for the 2003 adopting rule (metadata only): https://www.sec.gov/rule-release/33-8238 — "Management's Report on Internal Control Over Financial Reporting and Certification of Disclosure in Exchange Act Periodic Reports", Release No. 33-8238, June 5, 2003.

---

## 5. AI / automated tools: human review and responsibility

**PCAOB Spotlight — VERIFIED (PDF text extracted locally)**
- Title: "Spotlight: Staff Update on Outreach Activities Related to the Integration of Generative Artificial Intelligence in Audits and Financial Reporting"
- Publisher: Public Company Accounting Oversight Board (staff)
- URL: https://pcaobus.org/documents/generative-ai-spotlight.pdf
- Date: July 2024
- Status caveat (verbatim): "This document represents the views of PCAOB staff and not necessarily those of the Board. It is not a rule, policy, or statement of the Board." These are reported views of firms/preparers from outreach.
- Quotes:
  - "The firms that are investing in GenAI-enabled tools indicated that they expect GenAI to augment, but not replace, humans in auditing or in financial reporting. In their view, human involvement remains essential for auditors and preparers and is needed to review the output from GenAI."
  - "These firms indicated that an engagement team member who uses a GenAI-enabled tool is still responsible for the results and documentation of the work."
  - "some firms noted that GenAI output may not always be reliable because GenAI may sometimes generate new content that is false or misleading (so-called "hallucinations") or may be skewed or biased."
  - Preparers: "human involvement in supervising the use of GenAI and reviewing GenAI output continues to be important."
  - Preparers: "Some preparers also emphasized the importance of establishing controls over the reliability and accuracy of the data used to train GenAI models"

**ICAEW Generative AI Guide: Dos and don'ts — VERIFIED**
- Title: "Dos and don'ts of using AI" (ICAEW Generative AI Guide)
- Publisher: ICAEW
- URL: https://www.icaew.com/technical/technology/artificial-intelligence/generative-ai-guide/dos-and-donts
- Date: none shown
- Quotes (Dos): "Review and challenge AI outputs with professional scepticism, avoiding automation bias." / "Continuously monitor and evaluate AI outputs against your objectives and standards and against expected outputs." / "Keep client and confidential internal data off public AI tools."
- Quote (Don'ts list): "Abdicate responsibility – AI models and outputs require human oversight."

Not fetched (seen in search only, UNVERIFIED): ICAEW "AI and accountants: the rules and guidance you need to follow" https://www.icaew.com/technical/practice-resources/practice-news/ai-and-accountants ; ICAEW "Getting started with generative AI". IFAC/IAASB/AICPA not researched.

---

## 6. Segregation of duties — GAO Green Book — VERIFIED (PDF text extracted locally)

- Title: "Standards for Internal Control in the Federal Government" (GAO-25-107721, "Green Book")
- Publisher: U.S. Government Accountability Office
- URL: https://www.gao.gov/assets/gao-25-107721.pdf
- Date: May 2025; "effective beginning with fiscal year 2026"; supersedes GAO-14-704G (Sept 2014)
- Scope note: written for federal entities; GAO notes it may be adopted by others. Use as an authoritative internal-control reference, not as a rule binding on private companies.
- Principle 10 (control activities list): "Segregation of duties - Management divides or segregates key duties and responsibilities among different people to reduce the risk of error, misuse, or fraud. This includes separating the responsibilities for authorizing transactions, processing and recording them, reviewing the transactions, and handling any related assets so that no one individual controls all key aspects of a transaction or event."
- 10.21: "Management considers segregation of duties in designing control activities so that incompatible duties are segregated. Where such segregation is not practical, management designs alternative control activities to mitigate the risk."
- 10.22 (part): "Segregation of duties can mitigate the risk of management override." ... "Management mitigates this risk through segregation of duties but cannot absolutely prevent it because of the risk of collusion, where two or more employees act together to commit fraud, waste, or abuse."
- 10.23: "If segregation of duties is not practical within a business process because of limited personnel or other factors, management designs alternative control activities to mitigate the risk of fraud, waste, or abuse in the business process."
- 11.16 (IT, highly relevant to automation): "Segregation of duties control activities help prevent fraud, waste, and abuse from being executed using information technology in the internal control system and mitigate the risk of management override of automated processes. Management considers the need to separate responsibilities for control activities related to the entity's information technology so that one individual does not control all critical stages of a process."

---

## 7. Making Tax Digital for VAT: digital links — VERIFIED

- Title: "VAT Notice 700/22: Making Tax Digital for VAT"
- Publisher: HM Revenue & Customs, GOV.UK
- URL: https://www.gov.uk/government/publications/vat-notice-70022-making-tax-digital-for-vat/vat-notice-70022-making-tax-digital-for-vat
- Date: Updated 1 April 2022
- Para 3.2.1 quotes:
  - "A digital link is where a transfer or exchange of data is made (or can be made) electronically" ... "between software programs, products or applications."
  - "HMRC does not consider the use of 'cut and paste' or 'copy and paste' to select and move information, as a digital link."
  - "A digital link includes linked cells in spreadsheets"
- Note: the fetch tool returned these with ellipses; the full sentences were not seen. Safe to use the quoted fragments as shown. Also listed as an acceptable digital link: "emailing a spreadsheet containing digital records, so the information can be imported into another software product".

---

## Blocked / not done
- ecfr.gov (17 CFR 240.13a-15): blocked (redirect to unblock.federalregister.gov). Not retried; federalregister.gov not tried.
- IFAC / IAASB / AICPA-CIMA AI guidance: not researched (PCAOB + ICAEW cover item 5).
