# Evidence: /blog/vendor-bank-account-change-verification-automation

Every quote below was read on the primary source on 22 December 2026, with curl, pdftotext or a headless-Chrome DOM dump for script-rendered pages. All URLs returned 200 at the final check.

| Claim in the post | Source | Exact wording |
|---|---|---|
| Longstanding supplier, alternate account | FBI IC3 PSA I-050417-PSA (4 May 2017), https://www.ic3.gov/PSA/2017/PSA170504 | "A business that typically has a longstanding relationship with a supplier is requested to wire funds for an invoice payment to an alternate, fraudulent account." |
| Use previously known numbers | same | "use previously known numbers, not the numbers provided in the e-mail request" |
| Secondary sign-off | same | "having a secondary sign-off by company personnel" (verifying "changes in vendor payment location") |
| Secrecy and pressure | same | "Be suspicious of requests for secrecy or pressure to take action quickly" |
| Secondary channels | FBI IC3 PSA I-091124-PSA (11 Sep 2024), https://www.ic3.gov/PSA/2024/PSA240911 | "Use secondary channels and/or two-factor authentication to verify requests for changes in account information" |
| BEC definition | FinCEN FIN-2019-A005 (16 Jul 2019), PDF https://www.fincen.gov/system/files/2019-07/Updated%20BEC%20Advisory%20FINAL%20508.pdf | "criminals compromise[fn 6] the email accounts of victims to send fraudulent payment instructions to financial institutions or other business associates" (footnote marker omitted in the quote) |
| Impersonation | same | "insert themselves into communications by impersonating a critical player in a business relationship or transaction" |
| Weak protocols | same | "weaknesses in the victim's authorization and authentication protocols" |
| Look-alike addresses | same | "closely resembling a known counterparty" |
| Verification process | same | "a multi-faceted transaction verification process, as well as training and awareness-building"; "by using multiple means of communication or by contacting others authorized to conduct the transactions" |
| Before payment | same | "Identifying fraudulent transaction payment instructions before payments are issued is therefore essential" |
| Do not call numbers in the message | CISA, Recognize and Report Phishing (archived page), https://www.cisa.gov/secure-our-world/recognize-and-report-phishing | "don't click on any link or call any number in the message"; "Look up another way to contact the company or person directly" |
| Nacha dates and False Pretenses | Nacha Fraud Monitoring Phase 1, https://www.nacha.org/rules/risk-management-topics-fraud-monitoring-phase-1; Phase 2, https://www.nacha.org/rules/risk-management-topics-fraud-monitoring-phase-2 | Effective "March 20, 2026" (all ODFIs; Originators with 6 million+ ACH originations in 2023) and "June 19, 2026" (all others). "authorized under False Pretenses"; definition quoted in full in the post |
| SAP dual control | SAP Help, Dual Control for Changing Master Records, https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/3cb1182b4a184bdd93f8d62e3f1f0741/7aefd353ca9f4408e10000000a174cb4.html | "the relevant account is blocked for the payment run"; "The account remains blocked until a second authorized person confirms the master data changes."; "The person who makes the changes is never allowed to confirm his or her own changes." The post says sensitive fields are set in configuration (SAP's example is Alternative Payee, not bank fields). |
| Oracle approval | Oracle Fusion Procurement 26A, https://docs.oracle.com/en/cloud/saas/procurement/26a/oaprc/internal-supplier-profile-bank-account-change.html | "Changes made to bank accounts are routed for approval along with any supporting document provided for the bank account using a change request." |
| D365 change proposal | Microsoft Learn (updated 2026-11-04), https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/vendor-bank-account-workflow | "changes to protected fields aren't updated until an approver approves them"; data entity option "Allow changes without approval" |
| Business Central monitoring | Microsoft Learn, https://learn.microsoft.com/en-us/dynamics365/business-central/purchasing-how-set-up-vendors-bank-accounts | "You can monitor such fields and get notified when someone changes their values" |
| Separation of duties | NIST SP 800-53 Rev. 5 AC-5 (OSCAL catalog 5.2.0, https://raw.githubusercontent.com/usnistgov/oscal-content/main/nist.gov/SP800-53/rev5/json/NIST_SP-800-53_rev5_catalog.json); linked in the post via the CPRT browser, as on other site posts | "Identify and document [Assignment: duties of individuals requiring separation]"; "Define system access authorizations to support separation of duties." |
| Idempotency | AWS Builders' Library, https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/ | "An idempotent operation is one where a request can be retransmitted or retried with no additional side effects" |

## Deliberately not used

- fbi.gov BEC page and hhs.gov: 403 to automated fetch, so not quoted.
- IC3 2025 complaint and loss figures, AFP survey figures, and the Arup case: already used on /products/ai-finance-accounting and /solutions/invoice-automation; the brief forbids repeating loss statistics, and none were added.
- The IC3 PSA240911 sentence "compromises legitimate business..." did not match the live page text, so it was dropped.
- Oracle 26C opt-in details: read only by a subagent, not re-checked, so not used.

## Company facts

Founded 2022 and 1,000+ projects (owner-confirmed). Both worked examples are labeled hypothetical. There are no client names, testimonials, certifications, guarantees or benchmarks.
