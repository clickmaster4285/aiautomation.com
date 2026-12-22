# Evidence: /blog/user-access-review-automation

Every source was fetched with curl on 22 December 2026, and each quote was checked against the fetched text.

| Claim | Source | Verbatim text |
|---|---|---|
| Account review at an organization-defined frequency | NIST SP 800-53 Rev. 5, AC-2(j), from NIST's official OSCAL catalog (github.com/usnistgov/oscal-content); linked to https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final | "Review accounts for compliance with account management requirements {{ frequency }};" |
| Privilege review | AC-6(7)(a) | "Review {{ frequency }} the privileges assigned to {{ roles or users }} to validate the need for such privileges" |
| Disable conditions | AC-2(3) | "(b) Are no longer associated with a user or individual;" ... "(d) Have been inactive for {{ period }}." |
| Shared authenticators | AC-2 guidance | "Changing shared/group authenticators when members leave the group is intended to ensure that former group members do not retain access to the shared or group account." |
| Entra non-response options and warning | https://learn.microsoft.com/en-us/entra/id-governance/create-access-review | "No change ... Remove access ... Approve access ... Take recommendations"; "all access to this resource could potentially be revoked if the reviewers fail to respond" |
| Entra nested groups | Same page | "If a user is flagged for removal due to their membership in a nested group, they won't be automatically removed from the nested group, but only from direct group membership." |
| Entra inactive-user reviews up to 730 days | Same page | "specify Days inactive with the number of days inactive up to 730 days (two years)" |
| Governance license for inactive-user reviews | https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview | "Creating a review on inactive users and with user-to-group affiliation recommendations ... requires a Microsoft Entra ID Governance license." |
| AWS last accessed exclusions | https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_last-accessed.html | "Access allowed by other policy types is not included in your report. The excluded policy types include resource-based policies, access control lists, AWS Organizations SCPs, IAM permissions boundaries, and session policies." |
| Google IAM recommender 90 days | https://cloud.google.com/policy-intelligence/docs/role-recommendations-overview | "comparing a principal's total number of permissions with the permissions that the principal used in the last 90 days" |
| SCIM PATCH may return 204 | https://www.rfc-editor.org/rfc/rfc7644.html | "or MAY return HTTP status code 204 (No Content)" |
| Request IDs are auditable | https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/ | "making that intent readily auditable because the unique identifier is present in logs like AWS CloudTrail" |

## Deliberately not used

- Okta Identity Governance: the old oie/iga-ac-overview URL returned 404. Current pages were found and verified on 22 Dec 2026 (see below).
- SailPoint and Saviynt documentation: not opened, so none of their product behavior is described.
- Statements that SOX, HIPAA, PCI DSS or SOC 2 require a specific review frequency: no primary text was opened. The article says frequency is a policy decision and points readers to their auditor.
- Vendor statistics (Ping 74%, Delinea "up to 80%", Zluri integration counts).
- The NIST quotes already used by the lifecycle post (AC-2 "align account management processes", AC-6 "necessary to accomplish") and its SCIM schema text.

## Illustrative content

The Ohio distributor, employee E-1187, its applications, role names (FIN_AR_03, credit memo approver, Finance – All Readers) and the January review date are all invented and labeled.


## Okta (added 22 Dec 2026, curl-verified, HTTP 200)

| Claim in article | Verbatim source text | URL |
|---|---|---|
| Unmanaged-account campaigns, Early Access | "Early Access release Create resource campaigns to certify unmanaged accounts. Unmanaged accounts are accounts that exist in a downstream app that Okta didn't assign, wasn't aware of, or accounts whose status differs from the matching identity in Okta." | https://help.okta.com/oie/en-us/content/topics/identity-governance/access-certification/certify-unmanaged-accounts.htm |
| Fallback reviewer when no owner | "If the app owner is also not available, then Okta assigns the review item to the fallback reviewer who's specified in the Reviewer settings for the campaign." | https://help.okta.com/en-us/content/topics/identity-governance/access-certification/iga-ac-create-campaign.htm |

Not used (search summaries only, never verified): 100,000 items per campaign, a 7-day staging window, submitted decisions being final.
