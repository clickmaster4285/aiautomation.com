# 06 · Fact check and evidence

All sources were opened on 9 December 2026. Re-check the vendor rows before 1 March 2027.

| # | Claim on the page | Source | Confidence |
|---|---|---|---|
| 1 | BambooHR webhooks fire on changes to monitored fields. Global webhooks cover standard fields; permissioned webhooks cover any field the API user can see, including custom fields but not custom tables | https://documentation.bamboohr.com/docs/webhooks (2026-05-26) | High |
| 2 | BambooHR rate limits are not published; it has returned 429 since 16 Sep 2026 | https://documentation.bamboohr.com/docs/past-changes-to-the-api | High |
| 3 | Ask BambooHR respects existing role-based permissions | https://www.bamboohr.com/platform/hr-data-and-reporting/ask-bamboohr | High (vendor page) |
| 4 | HiBob webhooks include employee created, updated, joined and left events; lifecycle events fire on the effective date | https://apidocs.hibob.com/reference/employee-events-v2 ; https://apidocs.hibob.com/reference/getting-started-webhooks.md | Medium: wording returned near-verbatim, re-check |
| 5 | Bob Companion can access only what the user is already authorised to view | https://www.hibob.com/platform/core/ai/companion/ | High (vendor page) |
| 6 | Personio sends person and employment created, updated and deleted events; there is no dedicated termination event; polling is not permitted where webhooks are available | https://developer.personio.de/docs/event-driven-data-from-personio (2025-09-18) | High |
| 7 | Personio retries webhooks 3 times within 30–60 seconds | https://developer.personio.de/docs/getting-started-with-the-personio-api (2026-09-15) | High |
| 8 | Rippling and Workday detailed developer docs need a login | developer.rippling.com (login prompt); doc.workday.com | High |
| 9 | Entra integrates with Workday and SuccessFactors; Workday terminations disable the account in AD and Entra ID | https://learn.microsoft.com/en-us/entra/identity/app-provisioning/plan-cloud-hr-provision ; https://learn.microsoft.com/en-us/entra/identity/saas-apps/workday-inbound-tutorial | High |
| 10 | API-driven inbound provisioning: any system of record (HR app, payroll app, spreadsheet, SQL). Limits: 40 calls per 5 s; per tenant per 24 h, 2,000 (P1/P2) or 6,000 (Governance) | https://learn.microsoft.com/en-us/entra/identity/app-provisioning/inbound-provisioning-api-concepts (2026-08-20) | High |
| 11 | Lifecycle Workflows cover joiner, mover and leaver, automate disabling and removal, and need an ID Governance or Entra Suite licence | https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows (2026-11-17) | High |
| 12 | Okta: HR systems such as Workday or BambooHR are the authoritative source | https://www.okta.com/solutions/hr-driven-it-provisioning/ | High |
| 13 | Google Workspace: transfer a leaver's files; deleting the user also deletes untransferred files | https://knowledge.workspace.google.com/admin/drive/transfer-drive-files-to-a-new-owner-as-an-admin (2026-12-03) | High |
| 14 | SCIM aims to reduce the cost and complexity of user management | https://www.rfc-editor.org/rfc/rfc7644 | High |
| 15 | Slack SCIM is on Plus and Enterprise; users can only be deactivated, not deleted | https://docs.slack.dev/admins/scim-api | High |
| 16 | NIST SP 800-53 PS-4: disable access within an organisation-defined time and revoke credentials; PS-4(2): automated disabling; PS-5: modify access on transfer | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf | High |
| 17 | I-9 Section 1 by the first day; Section 2 within three business days; keep for 3 years after hire or 1 year after employment ends, whichever is later | https://www.uscis.gov/sites/default/files/document/forms/i-9instr.pdf (ed. 01/20/25) | High |
| 18 | New hires reported within 20 days of hire | 42 U.S.C. 653a(b)(2)(A), https://www.govinfo.gov/content/pkg/USCODE-2023-title42/html/USCODE-2023-title42-chap7-subchapIV-partD-sec653a.htm | High |
| 19 | UK right to work: check before employment starts; keep copies for the employment plus two years, then destroy; digital checks through a registered DVSP, with the employer still responsible | Home Office employer's guide, 1 Oct 2026, https://www.gov.uk/government/publications/right-to-work-checks-employers-guide | High |
| 20 | UK GDPR storage limitation | https://www.legislation.gov.uk/eur/2016/679/article/5 | High |
| 21 | UK subject access within one month, extendable | DUAA 2025 s.76 (new Art 12A), https://www.legislation.gov.uk/ukpga/2025/18/section/76 | High (re-check full sentence) |
| 22 | UK automated decision safeguards (human intervention, contest) since 5 Feb 2026 | DUAA 2025 s.80 (Arts 22A–22D), https://www.legislation.gov.uk/ukpga/2025/18/section/80 | High |
| 23 | EU GDPR Art 22(1) | https://gdpr-info.eu/art-22-gdpr/ | High |
| 24 | AI Act Annex III 4(b): promotion and termination decisions, task allocation and monitoring are high-risk | https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3 | High |
| 25 | Annex III rules apply from 2 Dec 2027 after the AI Omnibus | https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force (27 Jul 2026) | High |

## Left out

- ICO guidance on employment records, monitoring and subject access: ico.org.uk returned 403. Statute text was used instead.
- Illinois HB 3773: source unavailable. It belongs to the parent page anyway.
- Personio Assistant: blocked.
- The "IDSP" term: the 2026 guide uses "RtW DVSP", and the page says "registered digital verification service provider".
- All competitor statistics.
