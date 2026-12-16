# 06 - Fact check and evidence: employee lifecycle automation

Collected 2026-12-16. Primary sources only (vendor docs, IETF/RFC Editor, NIST). Every quote below was taken from the page text itself (raw HTML/text pulled with curl or the page fetch), not from search snippets. Dates are the page's own "updated" metadata where shown.

Status key: VERIFIED = opened and quoted; PARTIAL = page opened but one sub-fact not found on it; NOT OPENED = page could not be opened (not retried, no substitute used).

---

## 1. Microsoft Entra ID Governance - Lifecycle Workflows

**Status: VERIFIED**

### 1a. What are lifecycle workflows?
- URL: https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows
- Updated: 2026-11-17
- Quotes:
  - "Lifecycle workflows (LCW) are identity governance capabilities that enable organizations to manage Microsoft Entra users across the three phases of a user's lifecycle with an organization:" (Joiner / Mover / Leaver)
  - "For example, sending a manager an email seven days before the value in the `employeeHireDate` attribute of new employees can be described as a workflow."
  - "Using this feature requires Microsoft Entra ID Governance or Microsoft Entra Suite licenses."
  - "Create, manage, and delete workflows up to the total limit of 100 workflows."

### 1b. Templates
- URL: https://learn.microsoft.com/en-us/entra/id-governance/lifecycle-workflow-templates
- Updated: 2026-11-17
- Quotes:
  - "Lifecycle Workflows currently have 16 built-in templates you can use or customize:"
  - "These workflows, and the tasks within them, all fall into categories based on the Joiner-Mover-Leaver(JML) model of lifecycle management."
  - Onboard pre-hire employee: Days from event "-7", Event timing "Before", Event User attribute "EmployeeHireDate", Tasks "**Generate TAP And Send Email**".
  - Offboard an employee: Event User attribute "employeeLeaveDateTime", Tasks "**Disable User Account**, **Remove user from all groups**, **Remove user from all Teams**". Post-Offboarding: Tasks "**Remove all licenses for user**, **Remove user from all Teams**, **Delete User Account**".
- Mover templates (verbatim names/tasks): "Real-time employee change" (Category Mover, Trigger Type "On-demand"); "Employee group membership changes" (category mover); "Employee job profile change": "designed to configure tasks that are completed when an employee has a change in job title", tasks "**Send email to notify manager of user move**, **Remove all access package assignments for user** (scheduled removal defaulting to 15 days), **Remove user from selected groups**, **Remove user from selected Teams**, **Request user access package assignment**".
- Note: Pre-Offboarding default is 7 days "Before" employeeLeaveDateTime; Post-Onboarding default 7 days "After" EmployeeHireDate. Two identity-verification templates and two "agent sponsorship" templates are in the 16; identity-verification ones are marked "(Preview)"; agent-sponsorship ones require "the Microsoft Agent 365 license".

### 1c. Tasks
- URL: https://learn.microsoft.com/en-us/entra/id-governance/lifecycle-workflow-tasks
- Updated: 2026-11-17
- Quotes:
  - Generate TAP: "With this task, Lifecycle Workflows can automatically generate a TAP and email it to the selected recipient." and "The user's employee hire date is used as the start time for the Temporary Access Pass."
  - Disable user account: "Allows user accounts to be disabled." (Note on page: "Users with Microsoft Entra role assignments aren't supported, nor are users with membership or ownership of role-assignable groups.")
  - Remove users from all groups: "Allows users to be removed from every Microsoft 365 and cloud-only security group they're a member of. Mail-enabled, distribution, dynamic and role-assignable groups aren't supported."
  - Remove all license assignments: "Allows all direct license assignments to be removed from a user. For group-based license assignments, you would run a task to remove the user from the group the license assignment is part of."
  - Also present: "Revoke all refresh tokens for user": "Allows all refresh and browser session tokens to be revoked for a user."
- Caveat for writers: group-removal tasks do not cover mail-enabled, distribution, dynamic or role-assignable groups; license removal covers direct assignments only.

---

## 2. Microsoft Entra HR-driven / API-driven inbound provisioning

**Status: VERIFIED**

### 2a. Plan cloud HR application to Microsoft Entra user provisioning
- URL: https://learn.microsoft.com/en-us/entra/identity/app-provisioning/plan-cloud-hr-provision
- Updated: 2026-08-06
- Quotes:
  - "To manage the identity lifecycle of employees, vendors, or contingent workers, Microsoft Entra user provisioning service offers integration with cloud-based human resources (HR) applications. Examples of applications include Workday and SuccessFactors."
  - "With API-driven provisioning, you can bring identities from *any* system of record into Microsoft Entra ID."
  - "**Joiners-Movers-Leavers process**: A term used for new hires, transfers, and termination by using a cloud HR app as a system of records."
  - "The provisioning service uses a matching attribute to uniquely identify and link user records in your HR system with corresponding user accounts in AD / Entra ID. The default matching attribute is based on Employee ID."
- Extra: "For example, in the Workday app scenario, the **Workday** **WorkerID** attribute is mapped to the Active Directory **employeeID** attribute." Test-case table: "User is terminated in the cloud HR app." -> "The user account is disabled in Active Directory." Rehire behaviour "depends on how the cloud HR app is configured to generate employee IDs."
- Note: Microsoft uses "system of record"/"authoritative", not literally "source of truth", on this page.

### 2b. API-driven inbound provisioning concepts
- URL: https://learn.microsoft.com/en-us/entra/identity/app-provisioning/inbound-provisioning-api-concepts
- Updated: 2026-08-20
- Quotes:
  - "The *system of record* could be an HR app, a payroll app, a spreadsheet, or SQL tables in a database hosted either on-premises or in the cloud."
  - "With API-driven inbound provisioning, the Microsoft Entra provisioning service now supports integration with *any* system of record."
  - "Once the workforce data is available in Microsoft Entra ID, the IT admin can configure appropriate joiner-mover-leaver business processes using Lifecycle Workflows."
  - "This feature is available with Microsoft Entra ID P1, P2, and Microsoft Entra ID Governance licenses."
- Extra: limits "40 API calls within any 5-second window"; tenant limit "2,000 API calls per 24-hour period under the Entra ID P1/P2 license, and 6,000 API calls under the Entra ID Governance license". Payloads use "SCIM schema constructs".

---

## 3. Okta Lifecycle Management

**Status: PARTIAL** (provisioning and profile sourcing verified; Okta Workflows definition not found)

### 3a. Provisioning overview
- URL: https://help.okta.com/en-us/content/topics/provisioning/lcm/con-okta-prov.htm
- Updated: not shown
- Quotes:
  - "Provisioning uses the SCIM protocol to synchronize user account information between your user store and the external apps your users access every day."
  - "HR-driven IT provides automated provisioning from external HR apps (for example, Workday, SuccessFactors, UltiPro, BambooHR, and Namely). This type of provisioning is useful for companies that want to use their HR systems as a source of truth for their users."
  - "Deprovisioning a user automatically removes them from any assigned app integration to which they were provisioned."
  - "The account is put into a deactivated state in the external app, and the user's access to the app integration is removed from Okta."

### 3b. Profile sourcing
- URL: https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-about-profile-sourcing.htm
- Updated: not shown
- Quotes:
  - "A profile source is an app that acts as the source of truth for user identities."
  - "Profile sources are powerful tools that can help you manage a user's entire life cycle (creation, updates, and deactivation)."
  - "A profile sourcer can determine the beginning or end of this cycle, and is enabled within the provisioning and import space."

### 3c. Okta Workflows
- URL opened: https://help.okta.com/wf/en-us/content/topics/workflows/workflows-main.htm (landing page; no definition sentence on it, only "Understand Okta Workflows concepts and components.")
- NOT OPENED: https://help.okta.com/en-us/content/topics/provisioning/lcm/lcm-main.htm (404) and https://help.okta.com/wf/en-us/content/topics/workflows/learn/about-workflows-main.htm (404). Not retried.
- Do not make a specific claim about Okta Workflows beyond naming it.

---

## 4. SCIM - RFC 7643 and RFC 7644

**Status: VERIFIED** (both September 2015, Standards Track)

### 4a. RFC 7643 (SCIM: Core Schema)
- URL: https://www.rfc-editor.org/rfc/rfc7643 (text verified from https://www.rfc-editor.org/rfc/rfc7643.txt)
- Date: September 2015
- Quotes:
  - "The System for Cross-domain Identity Management (SCIM) specifications are designed to make identity management in cloud-based applications and services easier."
  - active: "A Boolean value indicating the user's administrative status. The definitive meaning of this attribute is determined by the service provider. As a typical example, a value of true implies that the user is able to log in, while a value of false implies that the user's account has been suspended."
  - Enterprise extension (section 4.3): "The following SCIM extension defines attributes commonly used in representing users that belong to, or act on behalf of, a business or enterprise." URI "urn:ietf:params:scim:schemas:extension:enterprise:2.0:User".
  - employeeNumber: "A string identifier, typically numeric or alphanumeric, assigned to a person, typically based on order of hire or association with an organization." department: "Identifies the name of a department." manager: "The user's manager. A complex type that optionally allows service providers to represent organizational hierarchy by referencing the "id" attribute of another User."

### 4b. RFC 7644 (SCIM: Protocol)
- URL: https://www.rfc-editor.org/rfc/rfc7644 (text verified from .txt)
- Date: September 2015
- Quotes:
  - "The System for Cross-domain Identity Management (SCIM) specification is an HTTP-based protocol that makes managing identities in multi-domain scenarios easier to support via a standardized service."
  - "The SCIM protocol is an application-level HTTP-based protocol for provisioning and managing identity data on the web and in cross-domain environments such as enterprise-to-cloud service providers or inter-cloud scenarios."
- Note: "active" false = suspended is given as a "typical example"; the RFC leaves the definitive meaning to the service provider. Do not write that SCIM mandates deactivation semantics.

---

## 5. HRIS webhooks

**Status: VERIFIED** (one minor inconsistency inside BambooHR docs, flagged)

### 5a. BambooHR - Webhooks
- URL: https://documentation.bamboohr.com/docs/webhooks
- Updated: 2026-05-26
- Quotes:
  - "Webhooks are tools that allow external services to be notified when certain actions occur within your BambooHR account. When a specified event happens, like an update to employee information, BambooHR sends an HTTP POST request containing relevant data to a URL you specify."
  - "**Global Webhooks:** Monitor a predefined list of standard fields" / "**Permissioned Webhooks:** Can monitor any field the API user has permission to access."
  - "Webhooks are also available for custom fields. Fields in custom tables, however, are not currently supported."
  - "BambooHR will only send webhook payloads to `HTTPS` URLs." / "Webhook deliveries will retry up to 5 times if there are network issues or the receiving end returns a 500 level status code."
- Standard monitorable field list includes (verbatim names): Department, Division, Employee #, Employment Status, Hire Date, Job Title, Location, Original Hire Date, Reporting To, Status, Work Email (list "may expand in the future").

### 5b. BambooHR - Event-Based Webhooks
- URL: https://documentation.bamboohr.com/docs/event-based-webhooks
- Updated: 2026-05-26
- Quotes:
  - "Event-Based Webhooks are the recommended way to receive notifications about employee changes in BambooHR."
  - Events: "`employee.created` | An employee record was created"; "`employee.updated` | One or more monitored fields on an employee record were changed"; "`employee.deleted` | An employee record was deleted".
  - "The `employee.updated` event requires at least one **monitor field** to be selected. The webhook will only fire when one of the monitored fields changes. The `employee.created` and `employee.deleted` events do not support monitor fields."
- FLAG: the same page also says to subscribe to "`employee.update`, `employee.created`, and `employee.deleted`" when creating via API ("update" without "d"), while the event table and payload use `employee.updated`. Quote the table name `employee.updated`. No dedicated "terminated" event; termination would surface as an `employee.updated` on monitored fields such as Status/Employment Status (inference, not stated).

### 5c. HiBob - Employee data webhooks
- URL: https://apidocs.hibob.com/reference/employee-data-webhooks
- Updated: 2026-10-06 (page metadata; site also shows 2026-12-11)
- Quotes:
  - employee.joined: "Triggered when an employee is granted access, once the lifecycle entry becomes effective"
  - employee.left: "Triggered when an employee is set as terminated or on Garden leave, once the entry is effective"
  - employee.inactivated: "Triggered when an employee is set to on leave or terminated, once the entry is effective"; also "Triggered when an employee is created" / "Triggered when an employee's field is updated" / "Triggered when an employee is deleted"
  - "When triggered via the flow, the lifecycle events will be added to the lifecycle table and triggered automatically at midnight on the effective date of the lifecycle table entry. For example, if an employee is terminated with an effective date of April 17, the termination event will trigger at midnight on April 18 (according to the site's timezone)."
- Immediate revocation event: "Triggered when a termination flow completes, including all required approvals, with Revoke access immediately selected" (employee.access.revoked.immediately). "To revoke access to Bob before that midnight lifecycle event, use Employee immediate access revocation instead."
- Note: Personio not checked (one HRIS beyond BambooHR was requested).

---

## 6. Google Workspace - delete vs suspend, data transfer

**Status: VERIFIED** (support.google.com/a/answer/33314 and /33312 now 301-redirect to knowledge.workspace.google.com, Google's own domain)

### 6a. Delete or remove a user
- URL: https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization?hl=en (redirected from https://support.google.com/a/answer/33314)
- Updated: "Last updated 2026-12-10 UTC."
- Quotes:
  - "During the deletion process, super admins can transfer the user's Drive and Docs files, primary Calendar data, and Data Studio data."
  - "Any data that's not transferred is deleted."
  - "To keep the user's data and reduce costs, assign an Archived User license to their account, instead."
  - "You can restore a deleted account for up to 20 days."
- Extra: shared drives: "Your organization owns these files, not users." UI option: "Transfer ownership of this user's data to another user (for example, a manager)".

### 6b. Suspend a user temporarily
- URL: https://knowledge.workspace.google.com/admin/users/suspend-a-user-temporarily?hl=en (redirected from https://support.google.com/a/answer/33312)
- Updated: "Last updated 2026-12-10 UTC."
- Quotes:
  - "Google Workspace services, such as Google Drive files and Gmail are unavailable to the user."
  - "When you suspend an account, the user or guest's: Email, documents, calendars, and other data aren't deleted."
  - "Suspended accounts are still charged at the same rate as active accounts on both the Annual billing plan and the Flexible plan."
  - "For some data, you can transfer ownership to another user."

---

## 7. Microsoft 365 - Remove a former employee

**Status: VERIFIED**

- Overview URL: https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee (canonical: https://learn.microsoft.com/en-us/microsoft-365/identity/remove-former-employee)
- Updated: 2026-12-15 (overview and steps 1, 4, 5)
- Quotes:
  - Step 1 (https://learn.microsoft.com/en-us/microsoft-365/identity/remove-former-employee-step-1): "When an employee leaves your organization, the first step to preventing unauthorized access is to reset their password. You can also force the user account to be signed out from your Microsoft 365 services."
  - Step 1: "Blocking an account can take up to 24 hours to take effect. To immediately prevent a user's sign-in access, follow the previous steps to reset their password." Also: "Within an hour, or after the user leaves the current Microsoft 365 page they're on, they're prompted to sign in again."
  - Step 4 (.../remove-former-employee-step-4): "Creating a shared mailbox can be a less expensive way to go because you don't have to pay for a license **as long as the mailbox is smaller than 50 GB**." and "If you're setting up email forwarding or a shared mailbox, don't delete the former employee's account."
  - Step 5 (.../remove-former-employee-step-5): "If you delete the user's account, you have 30 days by default to access the former user's OneDrive data." Grant access via "Manage site collection owners" -> "Add the new user to **Site collection administrators**".
- Note: the series names the action "Sign out of all sessions" (admin center) and cmdlet "Revoke-MgUserSignInSession"; the words "revoke sessions" are not used as a heading. Block sign-in is NOT immediate (up to 24 hours) - important correction if the draft implies otherwise.

---

## 8. NIST SP 800-53 Rev. 5 controls

**Status: VERIFIED**

- URL: https://csrc.nist.gov/files/pubs/sp/800/53/r5/upd1/final/docs/sp800-53r5-control-catalog.xlsx (NIST CSRC official control catalog spreadsheet, SP 800-53 Rev. 5 Update 1; "Control Text" column quoted)
- Date: Rev. 5 Update 1 (file path says "upd1"; the spreadsheet shows no date - do not cite a date unless checked on the CSRC publication page)
- AC-2 Account Management (excerpts):
  - "f. Create, enable, modify, disable, and remove accounts in accordance with [Assignment: organization-defined policy, procedures, prerequisites, and criteria];"
  - "h. Notify account managers and [Assignment: organization-defined personnel or roles] within: ... 2. [Assignment: organization-defined time period] when users are terminated or transferred; and"
  - "l. Align account management processes with personnel termination and transfer processes."
- AC-5 Separation of Duties: "a. Identify and document [Assignment: organization-defined duties of individuals requiring separation]; and b. Define system access authorizations to support separation of duties."
- AC-6 Least Privilege: "Employ the principle of least privilege, allowing only authorized accesses for users (or processes acting on behalf of users) that are necessary to accomplish assigned organizational tasks."
- PS-4 Personnel Termination: "Upon termination of individual employment: a. Disable system access within [Assignment: organization-defined time period]; b. Terminate or revoke any authenticators and credentials associated with the individual; ... e. Retain access to organizational information and systems formerly controlled by terminated individual."
- PS-5 Personnel Transfer: "a. Review and confirm ongoing operational need for current logical and physical access authorizations to systems and facilities when individuals are reassigned or transferred to other positions within the organization; ... c. Modify access authorization as needed to correspond with any changes in operational need due to reassignment or transfer; and d. Notify [Assignment: organization-defined personnel or roles] within [Assignment: organization-defined time period]."
- Note: NIST sets no fixed deadline (e.g., "24 hours") - time periods are organization-defined. Do not attribute a specific number of hours to NIST.

---

## 9. Microsoft Entra access reviews

**Status: VERIFIED**

- URL: https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview
- Updated: 2026-12-08
- Quotes:
  - "Access reviews in Microsoft Entra ID, part of Microsoft Entra, enable organizations to efficiently manage group memberships, access to enterprise applications, and role assignments. User access can be reviewed regularly to make sure only the right people have continued access."
  - "As people move teams or leave the company, how do you make sure that their old access is removed?"
  - "This feature requires Microsoft Entra ID Governance or Microsoft Entra Suite subscriptions, for your organization's users. Some capabilities, within this feature, may operate with a Microsoft Entra ID P2 subscription."

---

## Contradictions and cautions for the draft

1. M365 "Block sign-in" can take up to 24 hours; immediate cutoff requires password reset / sign-out of sessions.
2. Entra LCW group/licence tasks have documented exclusions (mail-enabled, distribution, dynamic, role-assignable groups; group-based licences).
3. SCIM `active` meaning is service-provider-defined.
4. NIST time periods are organization-defined.
5. API-driven inbound provisioning is available with Entra ID P1/P2 (not only Governance); Lifecycle Workflows themselves need ID Governance or Suite.
6. HiBob lifecycle events fire at midnight on the effective date (example: effective April 17 fires midnight April 18), not on data entry.
7. BambooHR docs have an `employee.update` vs `employee.updated` inconsistency.
8. Google support.google.com/a URLs now redirect to knowledge.workspace.google.com; link the new URL.
