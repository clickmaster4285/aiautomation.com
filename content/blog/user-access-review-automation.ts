// content/blog/user-access-review-automation.ts
// Research, keyword ownership and sources: content/seo-content/blog-user-access-review-automation-seo/
// (README report and score, 02 competitors and SERP, 03 keywords, 06 evidence, 10 images).
// Uniqueness gate (22 Dec 2026): no post or page covers periodic access reviews or recertification.
// /blog/employee-lifecycle-automation covers event-driven access changes (joiners, movers, leavers) and mentions
// periodic reviews in one table row and one bullet; it owns "orphaned accounts", "access creep", "access after a role
// change", "birthright access", and an orphaned-accounts FAQ. This post covers recurring reviews of access that
// already exists: scope, collection, identity matching, risk indicators, reviewer tasks, decisions, execution,
// verification and evidence. Its example is a temporary cover assignment that outlived its purpose, not a mover.
// Primary keyword: "user access review automation". Secondary: access review automation, automated access reviews, user
// access recertification, access certification process, access recertification workflow, user permissions audit,
// employee access review, application access review, periodic access review, privileged access review, user entitlement
// review, how to automate user access reviews.
// Keyword boundaries (never in title, H1, H2s, H3s, keywords or FAQ questions): "orphaned accounts", "access creep",
// "access after a role change", "joiner mover leaver", "employee offboarding/onboarding automation" (lifecycle post,
// HR product page, BPA service).
// Do not repeat: the lifecycle post's NIST AC-2/AC-5/AC-6 quotes (this post uses AC-2(j), AC-2(3), AC-6(7) and AC-2
// guidance), its SCIM schema/"active" text, Entra Lifecycle Workflows, its AP-clerk example.
// Supports /services/business-process-automation, /services/data-and-integration, /services/robotic-process-automation.
// Search volume, difficulty and CPC: unavailable (no keyword tool connected in session); nothing estimated.
// Facts only from primary pages read 22 Dec 2026 with curl (see 06-evidence.md). The distributor, people, apps, roles
// and dates in the example are fictional and labeled. No review frequency is presented as a legal requirement. Not legal
// or audit advice. No links in FAQ answers. US spelling.
import type { BlogArticle } from './types';

const NIST_80053 = 'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final';
const ENTRA_CREATE = 'https://learn.microsoft.com/en-us/entra/id-governance/create-access-review';
const ENTRA_OVERVIEW = 'https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview';
const OKTA_UNMANAGED = 'https://help.okta.com/oie/en-us/content/topics/identity-governance/access-certification/certify-unmanaged-accounts.htm';
const OKTA_RESOURCE_CAMPAIGN = 'https://help.okta.com/en-us/content/topics/identity-governance/access-certification/iga-ac-create-campaign.htm';
const AWS_LAST_ACCESSED = 'https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_last-accessed.html';
const GCP_ROLE_RECS = 'https://cloud.google.com/policy-intelligence/docs/role-recommendations-overview';
const SCIM_PROTOCOL = 'https://www.rfc-editor.org/rfc/rfc7644.html';
const AWS_IDEMPOTENCY = 'https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/';

const IMG = '/images/blog/user-access-review-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const userAccessReviewAutomation: BlogArticle = {
  slug: 'user-access-review-automation',
  title: 'User Access Review Automation Across Apps | Clickmasters',
  metaDescription:
    'User access review automation for US teams: collect permissions from every app, match accounts to people, route decisions, then verify each removal.',
  keywords:
    'user access review automation, access review automation, user access review process, user access review software, automated access reviews, user access recertification, access certification process, access recertification workflow, user permissions audit, employee access review, application access review, periodic access review, privileged access review, user entitlement review, how to automate user access reviews',
  h1: 'User Access Review Automation: Audit and Recertify Permissions',
  excerpt:
    'How to run periodic access reviews across the applications you already have when user data, permissions and ownership are spread over an HR system, an identity provider, SaaS tools and legacy apps: scope, collection, identity matching, risk indicators, reviewer tasks, decisions, changes, verification and evidence.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Process Automation',
  datePublished: '2026-12-22',
  dateModified: '2026-12-22',
  readMinutes: 17,
  intro: [
    'The quarterly access review is due. IT exports user lists from the identity provider, the CRM, the finance platform and the file share into four spreadsheets. The CRM lists people by email, the finance platform by a username someone chose in 2019, and the file share by group. Managers receive a list of names and roles they do not recognize and approve everything to clear it. Two removals are emailed to an admin, who makes one of them. Three months later the auditor asks for evidence, and the evidence is the spreadsheet.',
    'User access review automation replaces that cycle with a workflow: it collects current permissions from each system, matches every account to a person or an owner, highlights what deserves attention, sends each reviewer the access they are actually responsible for, records the decision, makes the approved change, checks that the change took effect, and keeps the record.',
    'This guide is for US IT administrators, security and compliance managers, and operations leads in organizations that run many business applications without a single platform that sees all of them. It is about periodic review of access that already exists. The access changes that happen when someone joins, moves or leaves are covered in our guide to [event-driven employee lifecycle automation](/blog/employee-lifecycle-automation).',
  ],
  keyTakeaways: [
    'Scope by risk: **privileged and sensitive access first**, not every account in every app at the same depth.',
    'Match accounts to people on **stable identifiers** such as employee ID, never on display names, and give every non-human account a named owner.',
    'A risk indicator such as inactivity is **a reason to look**, not proof that access should go.',
    'Silence is **not approval**. Unanswered items escalate and end in a recorded decision.',
    'A decision to remove is **not a removal**. Verify in the target system, including access through other groups.',
    'Automation produces **evidence for your auditor**; it does not by itself make you compliant.',
  ],
  sections: [
    {
      heading: 'What is user access review automation?',
      blocks: [
        {
          type: 'p',
          text: 'A user access review, also called access certification or user access recertification, is a periodic check that each person and each account still needs the access it has. NIST SP 800-53 includes this in account management, asking organizations to “review accounts for compliance with account management requirements” at a frequency they define (AC-2(j)), and to review “the privileges assigned to” defined roles or users “to validate the need for such privileges” (AC-6(7)) ([NIST SP 800-53](' +
            NIST_80053 +
            ')). The control text leaves the frequency and scope to each organization.',
        },
        {
          type: 'p',
          text: 'In automated access reviews, the parts of the access certification process that do not need judgment run on their own: scheduling, data collection, matching, reviewer assignment, reminders, change requests, verification and record keeping. The judgment stays with people: whether a person still needs a permission, and whether an exception is acceptable.',
        },
        {
          type: 'table',
          caption: 'Provisioning, review and change are different steps',
          head: ['Step', 'Question it answers', 'Triggered by'],
          rows: [
            ['Access provisioning', 'Should this person get this access now?', 'A request or an HR event'],
            ['Access review (certification)', 'Should this person still have the access they hold?', 'A schedule, or a risk signal'],
            ['Access change', 'Has the approved change been made in the system?', 'A review decision or request'],
            ['Verification', 'Does the system now show what was decided?', 'The completed change'],
          ],
        },
        {
          type: 'p',
          text: 'Reviews and provisioning check each other. Provisioning rules decide what people should get; reviews find what got through anyway: cover assignments that never ended, permissions granted directly in an app, project roles nobody removed, and accounts the identity provider does not manage at all.',
        },
      ],
    },
    {
      heading: 'Why manual access reviews break down',
      blocks: [
        {
          type: 'list',
          items: [
            '**Data comes from everywhere.** Each application exports users differently, at a different moment, with different column names. The review starts from data that is already stale.',
            '**Accounts don’t match people.** One person is jsmith in one app, john.smith@ in another and J. Smith (contractor) in a third. Shared and service accounts belong to nobody in particular.',
            '**Reviewers lack context.** A manager sees “Role: FIN_AR_03” and has no way to tell what it allows, so they approve it.',
            '**Rubber-stamping.** Long lists with no signal of what matters train reviewers to approve everything.',
            '**No answer, no rule.** When a manager does not respond, the item is closed as approved, or left open forever.',
            '**Removals get lost.** Decisions are emailed to admins; some are made, some are not, and nobody checks.',
            '**Evidence is a spreadsheet.** It shows a tick, not who reviewed what data, when, and whether the change happened.',
          ],
        },
        {
          type: 'p',
          text: 'Reviewing every account in every system at the same depth makes this worse. A periodic access review that sends a manager 400 low-risk items guarantees that the four risky ones get the same two seconds of attention as the rest.',
        },
      ],
    },
    {
      heading: 'How an automated user access review process works',
      blocks: [
        {
          type: 'p',
          text: 'The access recertification workflow runs in nine stages. Every stage hands a defined result to the next, and every stage names who deals with an item that gets stuck.',
        },
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: 'Access review workflow in nine stages: rules define the scope by application, account type and risk tier; integration collects accounts, roles, groups and last activity from the HR system, identity provider and each application; rules match each account to an employee ID or a named owner; rules and AI flag risk indicators such as inactivity, privileged roles and access outside the current role; rules assign each item to the manager, application owner or privileged-access reviewer; a person keeps, removes, reduces or escalates each item, with reminders and escalation instead of silent approval; integration sends approved changes to the target system or opens an IT task; rules re-read the system to verify the change, including access through other groups; and the record keeps scope, data, reviewer, decision, change and verification result. Before a decision is accepted: an authenticated reviewer with no conflict, the actual permissions shown, a reason for exceptions, and no open item past its deadline. Stops for a person: an account with no owner, an uncertain identity match, privileged access, and a failed or partial change. Decided is not done.',
          width: 1920,
          height: 2480,
        },
      ],
      subsections: [
        {
          heading: '1. Define the applications and accounts in scope',
          blocks: [
            {
              type: 'p',
              text: 'Start with an inventory of applications, each with a named application owner and a list of who may approve access to it. Then tier them:',
            },
            {
              type: 'table',
              caption: 'Example review tiers (set your own from your risk assessment and obligations)',
              head: ['Tier', 'What it covers', 'Review depth', 'Reviewer'],
              rows: [
                ['Privileged', 'Admin roles, security settings, production data, payment approval', 'Every assignment, every cycle, with justification', 'Application owner plus a security reviewer'],
                ['Sensitive', 'Finance, HR, customer data exports, source code', 'Every assignment, every cycle', 'Manager, then application owner'],
                ['Standard', 'Ordinary business access', 'Flagged items in detail; the rest as a confirmed list', 'Manager'],
                ['Non-human', 'Service accounts, integration accounts, API keys, shared mailboxes', 'Owner, purpose and permissions', 'Named technical owner'],
              ],
            },
            {
              type: 'p',
              text: 'Decide in writing which employee groups, contractors and guests are in scope, which permission types are reviewed (application roles, group memberships, individual entitlements, data-level permissions), whether service accounts are included, and how often each tier is reviewed. Frequency is a policy decision based on risk, the systems involved and the requirements that apply to you; there is no single legal interval for every business. Ask your auditor or compliance lead which obligations apply.',
            },
          ],
        },
        {
          heading: '2. Collect user and permission data',
          blocks: [
            {
              type: 'p',
              text: 'Pull a snapshot from each source at the start of the review and store it with the time it was taken, so every reviewer works from the same data and the evidence shows what they saw.',
            },
            {
              type: 'table',
              caption: 'Where review data comes from',
              head: ['Source', 'What to collect'],
              rows: [
                ['HR information system', 'Employee ID, status, department, job title, manager, start and end dates, worker type'],
                ['Identity provider', 'Accounts, group memberships, application assignments, sign-in activity, account status'],
                ['SaaS applications, CRM, ERP', 'Local accounts, application roles, permission sets, profiles, last login where exposed'],
                ['Cloud platforms', 'Role bindings, policies, service accounts, last-used information where available'],
                ['Collaboration tools and file storage', 'Workspace or channel admins, shared drive and folder permissions, external sharing'],
                ['Internal databases and legacy apps', 'Database users and grants, application user tables, exported role lists'],
                ['Application inventory', 'Owner, approvers, tier, review frequency, connection method'],
              ],
            },
            {
              type: 'p',
              text: 'Collect the raw roles and the normalized version side by side. “FIN_AR_03” stays as the system calls it, with a plain description (“can post receipts and issue credit memos up to $5,000”) that reviewers can understand. Activity data needs care: what a system records differs by platform. AWS, for example, notes that its last accessed report covers permissions from identity-based policies and that “access allowed by other policy types is not included in your report”, such as resource-based policies and permissions boundaries ([AWS](' +
                AWS_LAST_ACCESSED +
                ')). An empty activity field can mean “not used” or “not measured”.',
            },
          ],
        },
        {
          heading: '3. Match employees to application accounts',
          blocks: [
            {
              type: 'p',
              text: 'The identity-to-application map links one person to every account they hold, with each account’s roles and groups, their department and manager, and each application’s owner. Matching should use the most reliable identifier available:',
            },
            {
              type: 'list',
              ordered: true,
              items: [
                '**Employee ID** from the HR system, where the application stores it, or the identity provider’s immutable user ID for single sign-on apps.',
                '**Work email**, normalized to lowercase, checked against aliases and previous addresses.',
                '**Username patterns** that your organization controls, confirmed by a second field such as department.',
                '**No reliable match:** the account goes to an exception queue with candidate people listed. Display names alone never decide a match.',
              ],
            },
            {
              type: 'p',
              text: 'Not every account belongs to an employee. Contractors, vendors and guests need a sponsor and an end date. Service and integration accounts need a technical owner and a stated purpose. Shared accounts need an owner, a list of who uses them, and a credential that changes when a user leaves: NIST’s AC-2 guidance notes that changing shared or group authenticators when members leave “is intended to ensure that former group members do not retain access” ([NIST SP 800-53](' +
                NIST_80053 +
                ')). Duplicate identities, such as two HR records for a rehired employee, are merged before the review, not by the reviewer. Our [data and integration services](/services/data-and-integration) build this matching layer and keep it in step with the HR system and identity provider.',
            },
          ],
        },
        {
          heading: '4. Identify excessive and unnecessary access',
          blocks: [
            {
              type: 'p',
              text: 'Rules compare the map with what each person’s current role should have and flag items for attention:',
            },
            {
              type: 'list',
              items: [
                'Permissions outside the standard set for the person’s current role or department.',
                'Access granted for temporary cover or a project that has ended.',
                'Accounts with no sign-in or no use within your threshold, where the system records it.',
                'Accounts with no matching current employee, or no owner.',
                'Duplicate accounts for the same person in the same application.',
                'Administrative access that was not expected for the role.',
                'Combinations your policy forbids, such as creating a vendor and approving its payment.',
                'Applications the person’s team no longer uses.',
              ],
            },
            {
              type: 'callout',
              title: 'An indicator is not a verdict',
              text: 'An account that has not signed in for 90 days may belong to someone on leave, a seasonal role, or a quarter-end process that runs four times a year. Flags put items at the top of a reviewer’s list with the reason shown. The application owner decides with the business context.',
            },
            {
              type: 'p',
              text: 'Cloud platforms offer their own signals. Google Cloud’s IAM recommender compares a principal’s permissions “with the permissions that the principal used in the last 90 days” ([Google Cloud](' +
                GCP_ROLE_RECS +
                ')). Signals like these are useful inputs to the review, within the limits of what each platform observes.',
            },
          ],
        },
        {
          heading: '5. Assign reviews to managers and application owners',
          blocks: [
            {
              type: 'p',
              text: 'Each item goes to the person able to judge it. Managers know what their people do; application owners know what a role in their system allows; security reviewers check privileged access; compliance owners review the controls they are responsible for. Ownership rules come from the application inventory and the HR manager field, not from whoever ran the last review.',
            },
            {
              type: 'p',
              text: 'An employee access review task should show, for each item: the person and their current job, the application and account, the exact roles and permissions in plain language, how the access was granted and the recorded justification, last activity where available, the risk indicators and why they fired, the review period, and the previous review’s outcome. A request that says “approve 37 items for Jane Doe” with no detail is not a review.',
            },
          ],
        },
        {
          heading: '6. Collect and record review decisions',
          blocks: [
            {
              type: 'table',
              caption: 'Review outcomes',
              head: ['Decision', 'What happens next'],
              rows: [
                ['Keep', 'Recorded with the reviewer and, for flagged or privileged items, a reason'],
                ['Remove', 'A change request for the target system'],
                ['Reduce', 'A change request to a narrower role or permission set'],
                ['Change role', 'A change request plus an update to the standard role mapping if the pattern repeats'],
                ['Need more information', 'The item goes back to the user or owner with a question and a new deadline'],
                ['Escalate', 'Security or the application owner reviews it'],
              ],
            },
            {
              type: 'p',
              text: 'Reviewers sign in with the same strong authentication as any sensitive action. Deadlines, reminders and escalation are rules: for example a reminder at the halfway point, a second reminder near the end, then escalation to the reviewer’s manager or the application owner. Delegation is allowed only to someone with the knowledge and authority to decide, and is recorded. A reviewer never reviews their own access or the access of the person they report to; those items route to the next level or to the application owner.',
            },
            {
              type: 'p',
              text: 'Silence is not approval. Decide in advance what happens to items nobody answers, and record that outcome as a policy decision, not as a reviewer’s decision. Products make this a setting. Microsoft Entra’s “If reviewers don’t respond” option offers No change, Remove access, Approve access or Take recommendations, and Microsoft warns that with removal enabled, “all access to this resource could potentially be revoked if the reviewers fail to respond” ([Microsoft](' +
                ENTRA_CREATE +
                ')). If a manager has left, is on leave, or cannot judge the access, the item moves to the next manager in the HR hierarchy or to the application owner, and the reassignment is logged. Defining these routes, deadlines and escalations is the work of our [business process automation services](/services/business-process-automation).',
            },
          ],
        },
        {
          heading: '7. Execute approved permission changes',
          blocks: [
            {
              type: 'p',
              text: 'Approved changes become change requests with their own IDs, sent to the system that holds the access: remove the group membership in the identity provider, revoke the role in the application, reduce a permission set, disable the account where policy allows, or update the access record. Where no direct change is possible, the workflow creates an IT task in the ticketing system with the exact change, linked to the review item.',
            },
            {
              type: 'p',
              text: 'A review decision is not the same as an implemented change. Give each change a request ID derived from the review item, so a retry cannot apply it twice or record a second change. AWS notes a further benefit of a unique client request identifier: it makes the caller’s intent “readily auditable because the unique identifier is present in logs” ([AWS](' +
                AWS_IDEMPOTENCY +
                ')). Record the target system’s response for every request.',
            },
          ],
        },
        {
          heading: '8. Verify the change took effect',
          blocks: [
            {
              type: 'p',
              text: 'Verification re-reads the target system after the change and compares the result with the decision:',
            },
            {
              type: 'list',
              items: [
                'Is the role, group or permission gone from the account?',
                'Does the person still reach the same resource through another group, a nested group, an inherited folder permission or a direct grant?',
                'Did the account status change as intended?',
                'Did the system accept the update, or did it return an error, a partial result or nothing at all?',
                'Does a failed change need escalation to the application owner or IT?',
              ],
            },
            {
              type: 'p',
              text: 'Removing one role does not necessarily remove every path to a resource. Microsoft documents a clear case: in a group review nested groups are flattened, and a user flagged because of a nested membership “won’t be automatically removed from the nested group, but only from direct group membership” ([Microsoft](' +
                ENTRA_CREATE +
                ')). APIs do not always return the new state either. Under the SCIM protocol, a successful PATCH may return the resource or “HTTP status code 204 (No Content)” ([RFC 7644](' +
                SCIM_PROTOCOL +
                ')), so a separate read is the reliable check. Insecure cloud settings need the same discipline, as our guide to [proving a cloud misconfiguration is fixed](/blog/cloud-security-misconfiguration-remediation-automation) shows.',
            },
          ],
        },
        {
          heading: '9. Preserve evidence and report',
          blocks: [
            {
              type: 'p',
              text: 'The review record holds, for each item: the review scope and snapshot time, the user and account details, the permissions reviewed, the reviewer’s identity, the decision, its timestamp and reason, the change request, the system’s response, the verification result, any exception, and the final status. Store it where the people being reviewed cannot edit it, with access limited to the review owners and auditors, and keep it for the period your policy sets.',
            },
            {
              type: 'p',
              text: 'These records support internal governance and audit preparation: they show that a defined scope was reviewed by people with authority, that decisions were acted on, and that exceptions were tracked. Whether they satisfy a particular framework is a question for your auditor. If your external auditor tests IT general controls (ITGCs) for financial reporting, agree before the first cycle which applications are in scope and what evidence they expect to see for each one. A workflow alone does not guarantee compliance.',
            },
          ],
        },
      ],
    },
    {
      heading: 'What should an access review actually check?',
      blocks: [
        {
          type: 'table',
          caption: 'Checks for each item in a user permissions audit',
          head: ['Check', 'Question', 'Data needed'],
          rows: [
            ['Identity', 'Is this account tied to a current person or a named owner?', 'HR status, match result, owner field'],
            ['Need', 'Does the person’s current job require this access?', 'Job, department, role standard, justification'],
            ['Level', 'Is the permission level more than the job needs?', 'Role description, standard for the role'],
            ['Use', 'Has the access been used, where the system can tell?', 'Last sign-in or last-used data'],
            ['Origin', 'How was it granted, and was that approved?', 'Request or ticket reference, grant date'],
            ['Path', 'Is the same access granted another way?', 'Group nesting, inherited permissions, direct grants'],
            ['Conflicts', 'Does it combine with other access to break your separation-of-duties rules?', 'Rule set, all of the person’s roles'],
            ['Expiry', 'Should temporary or contractor access have ended?', 'End dates, sponsor'],
          ],
        },
        {
          type: 'p',
          text: 'An application access review that covers these eight questions gives the reviewer a real decision to make. A user entitlement review that only asks “keep or remove?” over a list of role codes does not.',
        },
      ],
    },
    {
      heading: 'Where AI helps and where human approval is required',
      blocks: [
        {
          type: 'table',
          caption: 'Automation, AI and people in an access review',
          head: ['Activity', 'Automation', 'AI assistance', 'Human responsibility'],
          rows: [
            ['Collect permissions', 'Yes', 'No', 'Confirm scope'],
            ['Match identities', 'Rules', 'Suggest ambiguous matches', 'Resolve uncertain matches'],
            ['Identify risk indicators', 'Rules', 'Summarize unusual patterns', 'Assess business context'],
            ['Assign reviewers', 'Yes', 'No', 'Define ownership'],
            ['Review permissions', 'No', 'Summarize context', 'Decide'],
            ['Execute approved change', 'Controlled workflow', 'No', 'Authorize where required'],
            ['Verify removal', 'Yes', 'No', 'Resolve failed changes'],
            ['Record evidence', 'Yes', 'Draft the review summary', 'Approve the final report'],
          ],
        },
        {
          type: 'p',
          text: 'Rules run the schedule, account matching on stable IDs, required fields, reviewer assignment, deadlines, reminders, escalation, decision recording, change requests, status synchronization and the evidence log. AI is useful where the input is language: describing what “FIN_AR_03” allows in plain words, explaining how a person’s access differs from their team’s, classifying application role descriptions, pointing out unusual permission combinations, summarizing previous review outcomes and drafting the completion report.',
        },
        {
          type: 'p',
          text: 'People decide whether access is still needed, resolve ambiguous role requirements, approve removal of business-critical access, review privileged access, handle exceptions and authorize sensitive changes. AI can help put the riskiest items first, but it must not revoke access on an inference no one has checked. A confident suggestion that a finance role is unused, acted on automatically at quarter-end, can stop a close.',
        },
      ],
    },
    {
      heading: 'How to handle inactive, unowned and privileged accounts',
      blocks: [
        {
          type: 'table',
          caption: 'Special account types',
          head: ['Account type', 'How it is found', 'Review rule'],
          rows: [
            ['Inactive', 'No sign-in or use within your threshold, where the system records it', 'Owner confirms need; disable rather than delete first, if policy allows'],
            ['No matching person (often called orphaned)', 'No current employee, contractor or owner matched', 'Application owner investigates; disable once confirmed'],
            ['Service or integration account', 'Account type, naming convention, no interactive sign-in', 'Technical owner confirms purpose and permissions; never reviewed by a line manager'],
            ['Shared account', 'Inventory, naming, multiple users', 'Owner lists users; credential rotated when a user leaves'],
            ['Privileged account', 'Admin roles and groups in each system', 'Every assignment reviewed by the application owner and security, with justification'],
            ['Emergency or break-glass account', 'Inventory', 'Kept, tested and monitored; excluded from automatic removal'],
          ],
        },
        {
          type: 'p',
          text: 'NIST lists conditions for disabling accounts, including when they “are no longer associated with a user or individual” or “have been inactive for” a period the organization sets (AC-2(3)) ([NIST SP 800-53](' +
            NIST_80053 +
            ')). Some tools support inactivity-focused reviews directly: Microsoft Entra can limit a group review to users inactive for a number of days, up to 730 ([Microsoft](' +
            ENTRA_CREATE +
            ')), and notes that reviews of inactive users require a Microsoft Entra ID Governance license ([Microsoft](' +
            ENTRA_OVERVIEW +
            ')). Okta Identity Governance offers resource campaigns for unmanaged accounts (an Early Access feature), which it defines as accounts in a downstream app “that Okta didn’t assign, wasn’t aware of, or accounts whose status differs from the matching identity in Okta” ([Okta](' +
            OKTA_UNMANAGED +
            ')). When no resource owner is available, Okta assigns the item to “the fallback reviewer who’s specified in the Reviewer settings for the campaign” ([Okta](' +
            OKTA_RESOURCE_CAMPAIGN +
            ')), so an unowned item still has a named reviewer. Accounts with no current employee behind them are usually a symptom of a leaver process that missed an app; our guide to [employee lifecycle automation](/blog/employee-lifecycle-automation) covers that event-driven side.',
        },
        {
          type: 'p',
          text: 'A privileged access review gets more scrutiny, not more automation: shorter cycles if your policy sets them, two reviewers, a written justification for each assignment, and no automatic removal of emergency accounts.',
        },
      ],
    },
    {
      heading: 'Practical example: reviewing employee access across multiple applications',
      blocks: [
        {
          type: 'callout',
          title: 'Illustrative example',
          text: 'This scenario is fictional: the company, people, applications, roles and dates were made up for illustration. It is not a Clickmasters client and reports no measured result.',
        },
        {
          type: 'p',
          text: 'A fictional 140-person building-supplies distributor in Ohio runs its quarterly review in January. One item concerns a customer service team lead, employee ID E-1187. Last summer she covered accounts receivable for three months while a colleague was on leave, and before that she helped migrate customer records into a new CRM. She now works only in customer service.',
        },
        {
          type: 'table',
          caption: 'Illustrative accounts found for E-1187',
          head: ['Application', 'Account found as', 'Access held', 'Flag'],
          rows: [
            ['CRM', 'Work email', 'Service agent; Export all records', 'Export permission outside role standard'],
            ['Finance platform', 'Username from 2019, matched by employee ID field', 'AR clerk; credit memo approver', 'Cover assignment ended; approver role is sensitive'],
            ['Project tool', 'Work email', 'Workspace admin', 'Unexpected admin role'],
            ['Shared file storage', 'Identity provider groups', 'Customer Service; Finance – Collections', 'Folder access outside department'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'The scheduled review starts and takes a snapshot of the HR system, the identity provider and the four applications.',
            'The workflow retrieves E-1187’s accounts and assigned roles and groups in each system.',
            'The CRM and project tool accounts match on work email; the finance platform account matches on the employee ID stored in a custom field; file access comes through identity provider groups.',
            'Rules compare her access with the customer service role standard and flag four items, with the reasons shown above.',
            'Her manager receives one task listing all four items in plain language; the finance and CRM application owners receive the items for their systems; the project tool admin role also goes to IT security.',
            'The manager confirms she still needs the CRM service agent role and the Customer Service folder, and marks the other items as no longer needed.',
            'The finance application owner approves removal of the AR clerk and credit memo approver roles. The CRM owner approves removal of the export permission. Security approves downgrading the project tool role to member.',
            'The workflow submits each change with its own request ID: CRM permission removal and project tool role change by API, finance role removal by API, and removal from the Finance – Collections group in the identity provider.',
            'Re-reading each system confirms the CRM, project tool and group changes. It also finds that she can still open the Collections folder through a nested group, “Finance – All Readers”, so the item is marked “partially removed”.',
            'The finance platform rejects the role removal: the integration account is not allowed to change approver roles. The workflow opens an IT exception task for a finance administrator with the exact change and the reviewer’s decision attached.',
            'The finance administrator removes the roles by hand; the next read confirms it, and the record stores the decision, the failed API call, the manual change, who made it and the verification.',
            'The completion report lists one open exception, the nested folder group, assigned to the file storage owner with a due date, and shows every other item as decided, changed and verified.',
          ],
        },
      ],
    },
    {
      heading: 'Integrations for user access review automation',
      blocks: [
        {
          type: 'p',
          text: 'Dedicated user access review software and identity governance suites run reviews well for the applications they connect to. This section is about the common situation in between: some applications sit behind a governance tool or identity provider, others do not, and the workflow has to cover all of them.',
        },
        {
          type: 'table',
          caption: 'Systems an access review workflow connects',
          head: ['System', 'Role in the review', 'Source of truth for'],
          rows: [
            ['HR information system', 'Who works here, in what job, for which manager', 'Employment status, job, manager'],
            ['Identity provider', 'Accounts, groups, app assignments, sign-ins', 'Group-based access and authentication'],
            ['SaaS, CRM and ERP', 'Local roles and permissions', 'Access inside each application'],
            ['Cloud platforms', 'Role bindings and service accounts', 'Cloud permissions'],
            ['Collaboration and file storage', 'Admins, shared drives, external sharing', 'Content permissions'],
            ['Ticketing platform', 'Change tasks where no direct change is possible', 'Manual change status'],
            ['Internal databases', 'Database users and grants', 'Database access'],
            ['Review store and dashboard', 'Items, decisions, changes, verification', 'The review record'],
          ],
        },
        {
          type: 'table',
          caption: 'Connection methods and their limits',
          head: ['Method', 'Use in access reviews', 'Watch for'],
          rows: [
            ['API', 'Read users and roles; make approved changes', 'Not every app exposes every permission; scopes differ by plan'],
            ['Webhook', 'React to HR changes or account events between reviews', 'Duplicate and out-of-order events'],
            ['Scheduled sync', 'Snapshot at review start; nightly HR refresh', 'Changes between runs'],
            ['Integration platform', 'Standard connectors for common SaaS apps', 'Connector coverage of roles, not just users'],
            ['Custom code', 'Matching, rules, verification, evidence', 'Needs tests and an owner'],
            ['RPA', 'Read role screens or make changes in apps with no usable API', 'Breaks when screens change; needs its own monitoring'],
          ],
        },
        {
          type: 'p',
          text: 'Many applications do not expose all of their permissions through an API, and some expose users but not roles. Check each one during scoping. Where an application has no usable API, robotic process automation can read the user and role screens or carry out an approved change through the same interface an administrator uses, with a dedicated, least-privilege bot account and full logging. It is slower and more fragile than an API, so it needs its own failure alerts and someone who maintains it. Our [robotic process automation services](/services/robotic-process-automation) cover these legacy cases; for the general trade-off, see our comparison of [BPA, RPA and workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation). Automation never bypasses an application’s own security controls, and it only uses access the business has authorized for it.',
        },
        {
          type: 'p',
          text: 'Engineering points that decide whether the review can be trusted:',
        },
        {
          type: 'list',
          items: [
            '**Identity matching and account-to-employee mapping:** one key per person, kept in a mapping table with how each match was made.',
            '**Source-of-truth ownership:** HR owns employment and manager data; each application owns its own roles. The review store owns decisions.',
            '**Role and entitlement normalization:** raw role names kept, with a plain description and a sensitivity level per role.',
            '**API permissions and least-privilege integration accounts:** read-only accounts for collection; separate, narrower accounts for changes, limited to the roles the review may remove.',
            '**Secure credential storage:** integration secrets in a secrets manager, rotated, never in workflow steps or spreadsheets.',
            '**Idempotency and retry policies:** one request ID per change; retries with limits and backoff; permanent failures to an exception queue, with alerts set up as in our guide to [AI automation monitoring](/blog/ai-automation-monitoring).',
            '**Failed updates and change verification:** every change is re-read; “sent” and “verified” are separate statuses.',
            '**Audit logging:** collection, matching, assignment, decision, change and verification events, with actor and time.',
            '**Access to review evidence:** permission data is sensitive in itself; limit who can see the full map.',
          ],
        },
        {
          type: 'p',
          text: 'Comparing the HR system, identity provider and applications between reviews is a reconciliation problem; our guide to [data reconciliation between systems](/blog/data-reconciliation-between-systems) shows how to run those checks on a schedule.',
        },
      ],
    },
    {
      heading: 'Common access review mistakes',
      blocks: [
        {
          type: 'list',
          items: [
            '**Reviewing everything at the same depth,** so privileged access gets no more attention than a read-only report.',
            '**Matching on names,** which attaches accounts to the wrong person or leaves them unmatched.',
            '**Sending role codes without descriptions,** which guarantees approval by default.',
            '**Treating silence as approval,** or leaving unanswered items open with no end.',
            '**Letting people review their own access** or their manager’s.',
            '**Closing items on “decision recorded”** instead of “change verified”.',
            '**Ignoring inherited and nested access,** so removed users keep the same reach through another group.',
            '**Auto-removing on inactivity alone,** including emergency accounts and quarter-end roles.',
            '**Leaving service and shared accounts out of scope** because nobody owns them.',
            '**Not fixing the cause.** If the same kind of access is removed every quarter, fix the provisioning rule or role standard that keeps granting it.',
          ],
        },
      ],
    },
    {
      heading: 'Metrics to measure access review performance',
      blocks: [
        {
          type: 'table',
          caption: 'Access review metrics',
          head: ['Metric', 'Formula', 'What it shows'],
          rows: [
            ['On-time completion', 'Items decided by the deadline ÷ items in scope', 'Whether the review finishes'],
            ['Reviewer response time', 'Median and 90th percentile of (decided − assigned)', 'Where reviews wait'],
            ['Escalation rate', 'Items escalated for non-response ÷ items assigned', 'Reviewer engagement'],
            ['Removal rate', 'Items decided remove or reduce ÷ items decided', 'How much access was not needed'],
            ['Change success rate', 'Changes verified ÷ changes requested', 'Whether decisions take effect'],
            ['Decision-to-verified time', 'Median of (verified − decided)', 'How long unneeded access lingers'],
            ['Partial removals', 'Items still reachable through another path ÷ removal items', 'Inherited and nested access'],
            ['Unmatched accounts', 'Accounts with no matched person or owner, per cycle', 'Identity data quality'],
            ['Bulk-approval signal', 'Reviewers who kept every item without opening any detail ÷ reviewers', 'Rubber-stamping risk'],
            ['Repeat findings', 'Items removed last cycle that reappear this cycle ÷ items removed last cycle', 'Provisioning causes not fixed'],
            ['Coverage', 'Applications in scope with automated collection ÷ applications in scope', 'How much of the review still relies on exports'],
            ['Open exceptions past due', 'Count by owner and age', 'What the completion report leaves unresolved'],
          ],
        },
        {
          type: 'p',
          text: 'Every metric comes from the workflow’s own timestamps and statuses. Track them per application and per reviewer group, and use the repeat-findings rate to decide which provisioning rules to change next.',
        },
      ],
    },
    {
      heading: 'How to implement user access review automation',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Build the application inventory,** with an owner, approvers, tier and connection method for each application.',
            '**Write the review policy:** scope, tiers, frequency per tier, reviewers, deadlines, escalation, the non-response rule and what counts as complete.',
            '**Fix the identity keys.** Make sure the HR system has a reliable employee ID and that the identity provider and key applications carry it or a stable equivalent.',
            '**Connect collection** for the highest-tier applications first, with snapshots and plain-language role descriptions.',
            '**Add matching and risk rules,** with an exception queue for unmatched accounts and a named owner for every non-human account.',
            '**Pilot one review cycle** on a few applications and one department, alongside the current process, and compare the outcomes item by item.',
            '**Add change execution and verification,** starting with identity provider groups, then applications with reliable APIs, then IT tasks and RPA for the rest.',
            '**Produce the evidence package** and walk it through with your auditor or compliance lead before relying on it.',
            '**Extend scope tier by tier,** and review the metrics after each cycle.',
          ],
        },
        {
          type: 'p',
          text: 'If you have not automated a cross-team process before, start with the general method in [how to automate a business process](/blog/how-to-automate-a-business-process). To see what your own review could look like, book a [free automation audit](/free-automation-audit): a 30-minute call in which we map one workflow with you, such as your access review cycle, and tell you plainly what is worth automating.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is a user access review?',
      answer:
        'It is a periodic check that every person and account still needs the access it holds in each system. Reviewers such as managers and application owners keep, reduce or remove each permission, and the decisions, changes and their verification are recorded.',
    },
    {
      question: 'What is access recertification?',
      answer:
        'Access recertification is the formal sign-off in a user access review: a named reviewer confirms, at a point in time, that specific access is still appropriate, or decides it should be removed. The recertification record is the evidence that the review happened.',
    },
    {
      question: 'How often should businesses review user access?',
      answer:
        'There is no single interval for every business. Frequency depends on the risk of the access, your policy, the requirements that apply to you and the systems involved. Many organizations review privileged and sensitive access more often than standard access; your auditor or compliance lead can tell you which obligations apply.',
    },
    {
      question: 'Who should approve employee access reviews?',
      answer:
        'The person able to judge each item: the employee’s manager for whether the job still needs the access, the application owner for what a role allows, and a security reviewer for privileged access. Nobody should review their own access or their manager’s.',
    },
    {
      question: 'What is the difference between access provisioning and access certification?',
      answer:
        'Provisioning grants or changes access when a request or HR event happens. Certification reviews access that already exists, on a schedule, to confirm it is still needed. Provisioning decides what people should get; certification finds what they have that they no longer need.',
    },
    {
      question: 'How do you identify excessive employee permissions?',
      answer:
        'Compare each person’s access with a standard for their current role, and flag permissions outside it, admin roles, ended temporary or project access, separation-of-duties conflicts and unused access where systems record use. Each flag is a prompt for a reviewer, not proof the access is wrong.',
    },
    {
      question: 'Can access reviews be automated across multiple applications?',
      answer:
        'Yes, within the limits of each application. Data collection, identity matching, assignment, reminders, change requests and verification can be automated through APIs, integration platforms and, where no API exists, RPA or IT tasks. Some applications do not expose all permissions, so check each one.',
    },
    {
      question: 'Can AI make access review decisions?',
      answer:
        'It should not decide alone. AI can explain roles in plain language, summarize how access differs from a team’s norm and point out unusual combinations. A person with knowledge of the business decides whether access stays, especially for privileged or business-critical access.',
    },
    {
      question: 'What happens when an access reviewer does not respond?',
      answer:
        'The workflow should remind, then escalate to the reviewer’s manager or the application owner, and end in a recorded outcome that your policy defines in advance. Silence should not be recorded as approval, and automatic removal on non-response needs care so critical access is not revoked by accident.',
    },
  ],
  related: [
    { href: '/services/business-process-automation', label: 'Business process automation' },
    { href: '/services/data-and-integration', label: 'Data and integration' },
    { href: '/services/robotic-process-automation', label: 'Robotic process automation' },
    { href: '/blog/employee-lifecycle-automation', label: 'Employee lifecycle automation' },
    { href: '/blog/data-reconciliation-between-systems', label: 'Data reconciliation between systems' },
  ],
  sources: [
    { label: 'NIST SP 800-53 Rev. 5 Update 1 (AC-2(j), AC-2(3), AC-6(7), AC-2 guidance; text from NIST OSCAL catalog)', url: NIST_80053, checked: '2026-12-22' },
    { label: 'Microsoft Learn: Create an access review of groups and applications in Microsoft Entra ID', url: ENTRA_CREATE, checked: '2026-12-22' },
    { label: 'Microsoft Learn: What are access reviews? (license requirements)', url: ENTRA_OVERVIEW, checked: '2026-12-22' },
    { label: 'Okta: Certify unmanaged accounts', url: OKTA_UNMANAGED, checked: '2026-12-22' },
    { label: 'Okta: Create a resource campaign', url: OKTA_RESOURCE_CAMPAIGN, checked: '2026-12-22' },
    { label: 'AWS IAM User Guide: Refine permissions using last accessed information', url: AWS_LAST_ACCESSED, checked: '2026-12-22' },
    { label: 'Google Cloud: Role recommendations overview', url: GCP_ROLE_RECS, checked: '2026-12-22' },
    { label: 'IETF RFC 7644: SCIM Protocol (PATCH responses)', url: SCIM_PROTOCOL, checked: '2026-12-22' },
    { label: 'AWS Builders’ Library: Making retries safe with idempotent APIs', url: AWS_IDEMPOTENCY, checked: '2026-12-22' },
  ],
};
