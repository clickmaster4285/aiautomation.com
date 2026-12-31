// content/blog/it-service-request-fulfillment-automation.ts
// Research, keyword map, competitors and sources: content/seo-content/blog-it-service-request-fulfillment-automation-seo/README.md
// Owns "IT service request" in its fulfillment sense (+ IT service request fulfillment automation, service request fulfillment,
// service request fulfillment process, service request lifecycle, service request workflow, service request automation, IT request
// fulfillment, IT service catalog in its fulfillment sense, service request vs incident). Subject: standard, repeatable IT requests
// with defined fulfillment procedures, from intake to verified delivery: catalog definitions, eligibility, approvals, task
// decomposition, parallel and sequential orchestration, check/reserve/assign/confirm, cross-system actions, exceptions, partial
// fulfillment, verification, closure, reporting.
// Boundaries (link, do not repeat): front-of-queue triage, priority and routing = /blog/support-ticket-triage-automation (customer
// support); joiners, movers, leavers and provisioning from HR = /blog/employee-lifecycle-automation; periodic access reviews =
// /blog/user-access-review-automation; field work orders and "service request vs work order" = /blog/field-service-work-order-automation;
// purchase approvals before a PO = /blog/purchase-requisition-approval-workflow; cross-department mechanics = enterprise workflow
// automation product page. Never in title, H1, H2s or keywords: "approval workflow automation" (BPA service), "help desk automation",
// "ticket routing automation", "support workflow automation" (triage post / solutions), "employee onboarding automation".
// Core rule: a closed ticket is not a delivered service. Requests and tasks keep explicit states; check, reserve, assign and confirm
// are separate; partial fulfillment is a named state; closure needs evidence; AI never approves, grants privileges or declares success.
// Evidence (read 31 Dec 2026; see README): ServiceNow docs (request fulfillment; request dashboard, read via fetch tool, script-rendered
// for curl); Atlassian JSM Cloud docs (service request fulfillment); Ivanti Service Desk 12.0 help; Freshservice support (fulfilling
// service requests); Microsoft Graph assignLicense and throttling; Microsoft 365 group licensing; Intune app monitoring and assignment;
// Slack interactivity; Stripe webhooks; NIST SP 800-53 Rev. 5 AC-5 and AC-6 (OSCAL catalog). Not used: ServiceNow SRM guide and data sheet
// (403), Atlassian ITSM guide pages (navigation only), BMC docs and HCL blog (403), ITIL wording (official pages not readable), every
// vendor statistic and customer story. Examples, people, SKUs and systems are fictional. No Clickmasters ITSM product or prebuilt
// connectors are claimed. Company facts (founded 2022, 1,000+ projects) are owner-confirmed and company-wide. No links in FAQ answers
// or inside bold.
import type { BlogArticle } from './types';

const SN_FULFILL = 'https://www.servicenow.com/docs/r/servicenow-platform/service-catalog/request-fulfillment.html';
const SN_DASHBOARD = 'https://www.servicenow.com/docs/r/it-service-management/request.html';
const JSM_FULFILL = 'https://confluence.atlassian.com/servicedeskcloud/fulfilling-service-requests-with-your-it-service-desk-817562145.html';
const IVANTI_SR = 'https://help.ivanti.com/ld/help/en_US/LDSD/12.0/Content/028%20DesignIdeas/Request%20Fulfilment%20and%20Service.htm';
const FS_FULFILL = 'https://support.freshservice.com/en/support/solutions/articles/50000000112-fulfilling-service-requests-in-freshservice';
const GRAPH_LICENSE = 'https://learn.microsoft.com/en-us/graph/api/user-assignlicense';
const M365_GROUP_LICENSES = 'https://learn.microsoft.com/en-us/microsoft-365/admin/manage/manage-group-licenses';
const INTUNE_MONITOR = 'https://learn.microsoft.com/en-us/intune/intune-service/apps/apps-monitor';
const INTUNE_ASSIGN = 'https://learn.microsoft.com/en-us/intune/intune-service/apps/apps-deploy';
const GRAPH_THROTTLING = 'https://learn.microsoft.com/en-us/graph/throttling';
const SLACK_INTERACTIVITY = 'https://docs.slack.dev/interactivity/handling-user-interaction';
const STRIPE_WEBHOOKS = 'https://docs.stripe.com/webhooks';
const NIST_80053 = 'https://github.com/usnistgov/oscal-content/blob/main/nist.gov/SP800-53/rev5/json/NIST_SP-800-53_rev5_catalog.json';

const IMG = '/images/blog/it-service-request-fulfillment-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const itServiceRequestFulfillmentAutomation: BlogArticle = {
  slug: 'it-service-request-fulfillment-automation',
  title: 'Automate IT Service Request Fulfillment | Clickmasters',
  metaDescription:
    'How to automate IT service request fulfillment: catalog rules, approvals, dependent tasks, partial failures and proof of delivery before a request closes.',
  keywords:
    'IT service request, IT service request fulfillment automation, service request fulfillment, service request fulfillment process, service request lifecycle, service request workflow, service request automation, IT request fulfillment, IT service catalog, service request vs incident',
  h1: 'IT Service Request Fulfillment Automation: From Request to Delivery',
  excerpt:
    'How IT teams can automate the full service request lifecycle: catalog definitions, eligibility and approval rules, requests broken into dependent tasks, reservations that never double-book, cross-system actions, partial failures handled in the open, and evidence of delivery before a request closes.',
  ogImage: `${IMG}/og.webp`,
  banner: {
    src: `${IMG}/banner-1920.webp`,
    srcSet: srcSet('banner'),
    alt: 'Fulfillment status for one fictional software request: approval granted, license assigned, device compatibility passed, installation failed after two retries and raised as an exception, delivery evidence still awaited, so the request shows as partially fulfilled rather than closed.',
    width: 1920,
    height: 630,
  },
  category: 'Business Process Automation',
  datePublished: '2026-12-31',
  dateModified: '2026-12-31',
  readMinutes: 31,
  intro: [
    'A designer asks for a licensed copy of a design application on Monday. The service desk approves it, someone assigns a license in the admin console, and the ticket is closed on Tuesday with the note "done." On Thursday the designer reopens it: the software never installed, because their laptop was on an unsupported operating system version. Meanwhile, the license has been consumed for three days, the ticket counts as resolved in the monthly report, and nobody knows how many other "done" requests look the same.',
    'Submitting an **IT service request** is the easy part. The hard part is everything that delivers it: checking eligibility, getting the right approval, reserving the license or the hardware, creating tasks for different teams, running actions in several systems, handling the step that fails, and confirming that the employee actually has what they asked for. **A ticket marked closed does not prove that the service was delivered.**',
    'This guide is for US IT directors, service desk and IT operations managers, ITSM administrators and business systems teams who handle recurring employee requests. It covers standard, repeatable requests with defined procedures, such as approved software, replacement equipment, peripherals and routine configurations, and explains how to automate their fulfillment from intake to verified delivery. It does not cover incident handling, onboarding, access reviews or change management, except where they touch a request.',
  ],
  keyTakeaways: [
    'Fulfillment is a set of **dependent tasks**, not one ticket. Some run in parallel, some must wait, and each has its own state.',
    '**Check, reserve, assign and confirm** are four different steps. Treating them as one is how licenses and stock get double-booked or lost.',
    '**Partial fulfillment is a real state.** When one task fails and others succeed, the request stays open, the owner is named and the employee is told.',
    'Close a request on **evidence** suited to the service, such as an installation status or a delivery receipt, not on a successful API call.',
    'AI can classify, extract and summarize. **Approvals, eligibility and execution stay with rules and authorized people.**',
  ],
  sections: [
    {
      heading: 'What IT service request fulfillment automation means',
      blocks: [
        {
          type: 'p',
          text: 'IT service request fulfillment is the work of delivering a predefined service that an employee has asked for: installing approved software, issuing a replacement monitor, assigning a license, configuring a standard service. Fulfillment automation runs that work as a controlled workflow. It validates the request against a catalog definition, applies eligibility and approval rules, breaks the request into tasks, coordinates those tasks across teams and systems, handles failures, verifies delivery and only then closes the request.',
        },
        {
          type: 'p',
          text: 'Most IT service management (ITSM) platforms already provide the parts: a catalog, forms, approvals, tasks and workflow tools. ServiceNow, for example, describes defining "how requests for catalog items are approved, assigned, and fulfilled" ([ServiceNow docs](' +
            SN_FULFILL +
            ')). The gap is rarely the tool. It is the design: which tasks a request creates, what each depends on, what counts as done, and what happens when one step fails.',
        },
        {
          type: 'table',
          caption: 'A ticket workflow compared with a fulfillment workflow',
          head: ['Question', 'Ticket workflow', 'Fulfillment workflow'],
          rows: [
            ['What is tracked', 'One ticket and its status', 'The request plus every fulfillment task, each with its own state'],
            ['Who is eligible', 'Checked by an agent, if at all', 'Evaluated by rules from the catalog definition'],
            ['Approvals', 'Same chain for everything', 'Set per catalog item, cost and policy'],
            ['Resources', 'Assigned when someone remembers', 'Checked, reserved, assigned and confirmed as separate steps'],
            ['A failed step', 'Noted in a comment', 'Creates an owned exception; other tasks continue or stop by rule'],
            ['When it closes', 'When an agent clicks resolve', 'When every required task has delivery evidence'],
            ['What the report shows', 'Tickets closed', 'Services verified as delivered'],
          ],
        },
      ],
    },
    {
      heading: 'Service requests versus incidents and changes',
      blocks: [
        {
          type: 'p',
          text: 'A **service request** asks for something the IT team routinely provides: a predefined service action, information or a standard item. An **incident** reports that an existing service has stopped working or is degraded. A **change** modifies a service or its configuration, and carries risk that has to be assessed. The practical test is simple: is something broken, is someone asking for something standard, or will the work alter how a service runs?',
        },
        {
          type: 'table',
          caption: 'How to tell the three apart, and how each is handled',
          head: ['', 'Service request', 'Incident', 'Change'],
          rows: [
            ['Trigger', 'Someone needs a standard service or item', 'Something stopped working or degraded', 'A service or configuration must be modified'],
            ['Example', 'Install the approved PDF editor', 'The PDF editor crashes on launch for everyone', 'Upgrade the PDF editor on all laptops'],
            ['Goal', 'Deliver the agreed service', 'Restore normal service', 'Make the modification safely'],
            ['Approval', 'Per catalog policy; often pre-approved', 'Rarely; speed matters', 'Risk-based assessment and authorization'],
            ['Automation fit', 'High for standard items', 'Detection, routing and known fixes', 'Standard changes only, under change policy'],
          ],
        },
        {
          type: 'p',
          text: 'Real requests cross the line. "My new laptop has no design software" may be a missing standard install (request) or a failed deployment (incident). A request to install an application on every laptop in a department is a change, even if it arrives through the catalog. The workflow should allow an agent to reclassify a record, keep its history, and restart the correct timers. ServiceNow even reports on "Requested items from incidents" as its own measure ([ServiceNow docs](' +
            SN_DASHBOARD +
            ')), which shows how often the two overlap.',
        },
        {
          type: 'p',
          text: 'Deciding where an incoming message belongs is triage, and our guide to [support ticket triage automation](/blog/support-ticket-triage-automation) covers it. This guide starts where triage ends: the request is known, and now it has to be delivered.',
        },
      ],
    },
    {
      heading: 'Why request intake alone does not solve fulfillment',
      blocks: [
        {
          type: 'list',
          items: [
            '**A portal collects requests; it does not deliver them.** Many teams automate the form and leave the work behind it manual.',
            '**One request needs several teams.** A replacement laptop involves stock, imaging, shipping and asset records, each in a different queue.',
            '**Dependencies are invisible.** Nobody writes down that installation cannot start before the license is assigned and the device is checked.',
            '**Resources are double-booked.** Two agents see the same monitor in stock and promise it to two people.',
            '**Failures hide inside "in progress."** A failed installation looks the same as one that has not started yet.',
            '**Closure is a click, not a check.** Requests are resolved when the last task is ticked, whether or not anything arrived.',
            '**Employees chase status.** Vague updates such as "being worked on" lead to follow-up messages and duplicate requests.',
          ],
        },
      ],
    },
    {
      heading: 'Service catalog design: the definition behind every request',
      blocks: [
        {
          type: 'p',
          text: 'Fulfillment automation is only as good as the catalog item behind it. An item is not just a form. It is a definition of the service: who may have it, what must be known, who approves, which tasks it creates, what each task needs, what proves delivery and what happens when something fails. Atlassian’s documentation recommends documenting each offering’s requirements, including approvals, fulfillment procedures, team, SLAs and reporting, before adding it to the catalog ([Atlassian docs](' +
            JSM_FULFILL +
            ')).',
        },
        {
          type: 'p',
          text: 'Visibility is not eligibility. Ivanti’s design guidance makes the point that publishing a service to a user "does not define whether or not the Service can be delivered to them" ([Ivanti help](' +
            IVANTI_SR +
            ')). A catalog can show the design application to everyone and still require a role, a supported device and a license before fulfillment starts.',
        },
        {
          type: 'table',
          caption: 'Example catalog entry: standard software installation (hypothetical)',
          head: ['Element', 'Definition'],
          rows: [
            ['Service description', 'Installs an application from the approved software list on the requester’s managed laptop'],
            ['Eligibility', 'Active employee; role or department on the application’s allowed list; device managed and on a supported OS version'],
            ['Required fields', 'Application (from list), device (pre-filled from asset record), business justification for licensed titles, cost center for paid titles'],
            ['Approval policy', 'Free titles: pre-approved. Paid titles: manager. Titles above the cost threshold or with restricted data access: application owner plus security review'],
            ['Fulfillment tasks', 'Eligibility check, license check and reservation (paid titles), device compatibility check, license assignment, installation through endpoint management, installation status check, requester notice'],
            ['Completion conditions', 'License assigned (paid titles) and endpoint management reports the app as installed on the named device'],
            ['Target', 'Set by the organization for this item, in business hours; clock pauses while waiting for the requester'],
            ['Escalation', 'Failed installation after the retry limit goes to the endpoint team; no license available goes to the software asset owner'],
          ],
        },
        {
          type: 'p',
          text: 'Poorly designed items cause most manual triage. A vague "software request" item with a free-text box forces an agent to ask which application, which device and who pays, every time. Overly complex items have the opposite problem: twenty fields nobody understands, filled in at random. Collect what fulfillment and approval need, pre-fill what systems already know, and nothing else.',
        },
        {
          type: 'table',
          caption: 'Sample request configuration for common catalog items (adapt to your own policy and systems)',
          head: ['Catalog item', 'Required information', 'Approval', 'Fulfillment owner', 'Verification'],
          rows: [
            ['Standard software installation', 'Application, device, justification for paid titles', 'Pre-approved or manager, by title', 'Endpoint team (automated)', 'Endpoint management reports installed'],
            ['Replacement monitor', 'Current asset tag, reason, location', 'Pre-approved within replacement policy', 'Service desk logistics', 'Delivery receipt and asset record updated'],
            ['Approved peripheral', 'Item from list, delivery location', 'Pre-approved below a cost threshold', 'Stockroom', 'Requester confirms receipt'],
            ['Standard hardware request', 'Model from standard list, cost center, required date', 'Manager plus cost-center owner', 'IT procurement and stockroom', 'Asset assigned to requester and delivery receipt'],
            ['Software license request', 'Product, edition, justification', 'Manager; application owner for restricted titles', 'Software asset management', 'License assignment record in the vendor system'],
            ['Routine IT service configuration', 'Service, setting from a defined list, scope', 'Pre-approved if on the standard list', 'Owning technical team', 'Read-back of the setting from the target system'],
          ],
        },
      ],
    },
    {
      heading: 'How the IT service request lifecycle runs, stage by stage',
      blocks: [
        {
          type: 'p',
          text: 'The diagram shows the main path from an employee’s request to closure, with the exception branch at each control point. Each stage is explained in the sections that follow.',
        },
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: 'IT service request fulfillment workflow: employee request, catalog validation, eligibility and policy evaluation, approval, task decomposition, resource checks, parallel and sequential fulfillment, fulfillment status check, delivery verification, requester confirmation and closure. Exception branches: missing information returns to the requester with the clock paused, an ineligible request is declined with a reason, a rejected approval closes the request and releases reservations, unavailable resources go to backorder or procurement, a failed integration is retried with limits and then raised as an exception, partial fulfillment keeps completed work and names an owner, and failed verification reopens the task.',
          width: 1920,
          height: 2999,
        },
        {
          type: 'table',
          caption: 'The fourteen lifecycle stages at a glance',
          head: ['Stage', 'What happens', 'Output'],
          rows: [
            ['1. Intake', 'Request arrives from any channel', 'One authoritative request record'],
            ['2. Classification and qualification', 'Service identified; request, incident or change; duplicates and gaps found', 'Qualified request or a returned or reclassified record'],
            ['3. Catalog definition applied', 'The item’s fields, rules and task template are loaded', 'Request linked to a versioned catalog item'],
            ['4. Policy and approval', 'Eligibility evaluated; approvals routed and recorded', 'Approved, rejected or pre-approved request'],
            ['5. Decomposition', 'Request broken into tasks with dependencies', 'Task plan'],
            ['6. Resource checks', 'Licenses, stock, compatibility and budget checked, then reserved', 'Reservations with IDs'],
            ['7. Cross-system fulfillment', 'Actions run in ITSM, asset, endpoint, license and other systems', 'Task results with system responses'],
            ['8. Orchestration', 'Parallel tasks run; dependent tasks wait for prerequisites', 'Tasks completed in the right order'],
            ['9. SLA management', 'Targets tracked in business time with defined pauses', 'Time used, time remaining, escalations'],
            ['10. Exception management', 'Failures become owned exceptions', 'Exceptions with owners and deadlines'],
            ['11. Partial fulfillment', 'Completed work kept or reversed; the rest recovered', 'Explicit partial state and recovery plan'],
            ['12. Verification', 'Evidence collected for each required outcome', 'Verified or failed verification'],
            ['13. Closure and communication', 'Final status, notice, feedback', 'Closed request with full history'],
            ['14. Reporting and improvement', 'Patterns analyzed by item and stage', 'Catalog and process fixes'],
          ],
        },
      ],
    },
    {
      heading: 'Intake and qualification: one authoritative request record',
      subsections: [
        {
          heading: 'Stage 1: Request intake from every channel',
          blocks: [
            {
              type: 'p',
              text: 'Requests arrive through a self-service portal, an employee app, an approved chat assistant, email, Microsoft Teams or Slack, internal business applications, the service desk itself and API calls from other systems. Every channel should create or update **one** authoritative request record in the system of record, usually the ITSM platform. Separate records per channel lead to duplicate fulfillment, conflicting statuses and employees told different things in different places.',
            },
            {
              type: 'p',
              text: 'The record holds the requester’s identity, department, business unit and location, the request type and requested service, the business justification, the required date, a cost center where the item costs money, supporting documents and the relevant asset, such as the laptop the software will go on. Dynamic forms ask only the questions the selected item needs: a monitor request asks for the current asset tag; a paid software title asks for a cost center; a free title asks for neither. Pre-fill whatever the HR system, directory or asset system already knows rather than asking the employee to type it.',
            },
          ],
        },
        {
          heading: 'Stage 2: Classification and qualification',
          blocks: [
            {
              type: 'p',
              text: 'Before anything is fulfilled, the workflow answers a short list of questions. Which catalog service is this? Is the service available at the requester’s location? Is the requester eligible? Is it a standard request, or does it need a specialist? Does it need approval? Is it really an incident or a change? Is required information missing? Does an open request for the same thing already exist?',
            },
            {
              type: 'list',
              items: [
                '**Missing information** returns the request to the employee with the specific question, and pauses the clock where policy allows.',
                '**Duplicates** are linked to the existing request instead of creating a second fulfillment.',
                '**Incidents and changes** are reclassified with their history, not fulfilled as requests. A request that would modify a shared service, or affect many people, goes to change management even if it came through the catalog.',
                '**Non-standard requests**, those with no catalog item, go to a person to assess. If they recur, they are candidates for a new item.',
              ],
            },
          ],
        },
      ],
      blocks: [
        {
          type: 'p',
          text: 'The first two stages decide whether a request can enter fulfillment at all. Getting them right removes most of the manual triage that slows service desks down.',
        },
      ],
    },
    {
      heading: 'Eligibility and approval rules',
      blocks: [
        {
          type: 'p',
          text: 'Eligibility asks "may this person have this service at all?" Approval asks "does an authorized person agree to provide it this time?" Keep them separate. Eligibility is evaluated by rules from the catalog item: employment status, role, department, location, device compatibility, licensing policy and security classification. Approval is a decision by a named person or an established pre-approval policy, based on cost, budget ownership, justification and risk.',
        },
        {
          type: 'table',
          caption: 'Approval types and when each applies',
          head: ['Approval type', 'Typical trigger', 'Who decides'],
          rows: [
            ['Pre-approved standard request', 'Low-cost, low-risk item on the standard list', 'The policy itself; no person'],
            ['Manager approval', 'Paid items, non-standard equipment, anything above the pre-approval limit', 'The requester’s manager from the HR record'],
            ['Cost-center approval', 'Spend charged to a budget the manager does not own', 'The budget owner'],
            ['Application-owner approval', 'Restricted or limited-seat applications', 'The named owner of the application'],
            ['Security review', 'Software or configurations touching sensitive data or systems', 'Security team'],
            ['Finance approval', 'Spend above a defined threshold', 'Finance approver for that threshold'],
            ['Exception approval', 'Request outside policy, such as an unsupported device', 'A named exception authority, with an expiry'],
          ],
        },
        {
          type: 'p',
          text: 'Atlassian’s service project templates show the basic split: one workflow where "Service requests have no approval step" and another for "Service requests with approvals" ([Atlassian docs](' +
            JSM_FULFILL +
            ')). In practice, most organizations need approval rules that vary by item, cost and risk, and approvals that run in parallel where they are independent, such as a manager and a security review.',
        },
        {
          type: 'p',
          text: 'Every approval should be recorded with the approver’s identity, the decision, the timestamp, comments, the policy version applied, the version of the request that was approved and, for rejections, the reason. If the request changes after approval, for example a different application or a higher cost, the approval no longer applies. Approval steps in chat tools need care too: Slack requires an app to acknowledge an interactive button press, saying "This must be sent within 3 seconds of receiving the payload" ([Slack docs](' +
            SLACK_INTERACTIVITY +
            ')), so the approval should be recorded first and the slower fulfillment work started afterward. The broader patterns, including delegation, escalation and audit, are covered by our [business process automation](/services/business-process-automation) service.',
        },
        {
          type: 'callout',
          title: 'A hard rule for AI',
          text: 'An AI model may summarize a request for an approver or flag that a justification is thin. It must never approve a request, approve its own request, act as an approver of record, or route around an established approval authority.',
        },
      ],
    },
    {
      heading: 'Fulfillment decomposition: one request, many dependent tasks',
      blocks: [
        {
          type: 'p',
          text: 'Once approved, a request becomes a plan of tasks. ServiceNow’s model has the same layers: a request, the requested items inside it and the catalog tasks that fulfill each item, with closure depending on "the state of its catalog tasks, requested items, and request" ([ServiceNow docs](' +
            SN_FULFILL +
            ')). Each task in the plan has an owner (a team or an automated action), its prerequisites, whether it needs a human, whether it can be retried safely, what evidence proves it is done and what happens to the request if it fails.',
        },
        {
          type: 'p',
          text: 'A standard workstation accessory request, such as a docking station, might break down like this:',
        },
        {
          type: 'table',
          caption: 'Example task plan: docking station request (hypothetical)',
          head: ['Task', 'Depends on', 'Human or automated', 'If it fails'],
          rows: [
            ['A. Eligibility check', 'Request submitted', 'Automated', 'Request declined with reason'],
            ['B. Stock availability check', 'Request submitted', 'Automated', 'Backorder path'],
            ['C. Manager approval', 'A passed; only if the item is above the pre-approval limit', 'Human', 'Request rejected; reservations released'],
            ['D. Stock reservation', 'A, B and C (if required)', 'Automated', 'Retry, then stockroom exception'],
            ['E. Warehouse preparation', 'D', 'Human', 'Stockroom exception'],
            ['F. Delivery coordination', 'E', 'Human or courier integration', 'Delivery exception'],
            ['G. Asset record update', 'F confirmed', 'Automated', 'Data exception; delivery stands'],
            ['H. Requester confirmation', 'F confirmed', 'Automated notice, human response', 'Follow-up, then closure on evidence'],
          ],
        },
        {
          type: 'p',
          text: 'The engine reads the plan as a dependency graph. Tasks with no unmet prerequisites, here A and B, start at once. Tasks that need earlier results wait. A task that fails can either stop everything downstream (a failed reservation stops preparation) or only itself (a failed asset record update does not undo a delivered dock). That choice is part of the catalog definition, not something an agent decides under pressure.',
        },
      ],
    },
    {
      heading: 'Parallel and sequential task orchestration',
      blocks: [
        {
          type: 'p',
          text: 'Take a paid software request that needs a manager’s approval, a license availability check, a device compatibility check and, if no license is free, a procurement check. Some of these are independent and some are not.',
        },
        {
          type: 'table',
          caption: 'Dependency table for a paid software request (hypothetical)',
          head: ['Task', 'Dependency', 'Can run in parallel?', 'Completion evidence'],
          rows: [
            ['Manager approval', 'Request qualified', 'Yes, with the two checks below', 'Approval record with approver, time and version'],
            ['License availability check', 'Request qualified', 'Yes', 'Count of available licenses from the license system'],
            ['Device compatibility check', 'Request qualified', 'Yes', 'Device OS version and management status from endpoint management'],
            ['Procurement check', 'License check found none available', 'No: starts only if needed', 'Purchase request ID or a decision not to buy'],
            ['License reservation', 'Approval granted and a license available', 'No', 'Reservation ID'],
            ['License assignment', 'Reservation held and device compatible', 'No', 'Assignment record in the vendor system'],
            ['Installation', 'License assigned', 'No', 'Installation job ID'],
            ['Installation status check', 'Installation started', 'No', 'Status "installed" for the named device'],
          ],
        },
        {
          type: 'p',
          text: 'Running the three checks at once shortens the request without skipping anything: the approver is not waiting on a compatibility result, and the compatibility check is not waiting on the approver. What prevents a downstream task from starting early is the engine, not discipline. Each task becomes ready only when every prerequisite is in a completed state with its evidence attached. ServiceNow notes that its workflows "provide greater flexibility than execution plans, which are linear" ([ServiceNow docs](' +
            SN_FULFILL +
            ')); most platforms offer both, and the choice depends on whether your tasks really are a straight line.',
        },
        {
          type: 'p',
          text: 'Gates also apply across processes. Ivanti’s guidance describes a request that needs a change, where "the Request is not fulfilled until that Change is complete" ([Ivanti help](' +
            IVANTI_SR +
            ')). The request waits in a named state, not in a generic "in progress."',
        },
      ],
    },
    {
      heading: 'Resource checks: check, reserve, assign, confirm',
      blocks: [
        {
          type: 'p',
          text: 'Resource handling is where most double-booking and lost stock come from. The fix is to treat four steps as four steps:',
        },
        {
          type: 'table',
          caption: 'Four resource steps that must not be merged',
          head: ['Step', 'What it means', 'Record', 'Common mistake'],
          rows: [
            ['Check availability', 'A resource exists right now', 'Nothing held', 'Promising the item to the requester at this point'],
            ['Reserve', 'One unit is held for this request', 'Reservation ID with expiry', 'No expiry, so cancelled requests hold stock forever'],
            ['Assign', 'The unit is allocated to the person or device', 'Assignment record (asset or license system)', 'Assigning before approval or compatibility checks'],
            ['Confirm delivery', 'The person actually has it, or it works', 'Delivery receipt or system status', 'Treating assignment as delivery'],
          ],
        },
        {
          type: 'p',
          text: 'Checks can include hardware stock at the requester’s location, software license counts, the approved application list, device compatibility, budget availability and fulfillment team capacity. A check is a snapshot; two requests can both see "one available." Only a reservation in the system of record, made with a key tied to the request and task, settles who gets it. Reservations should expire if the request is rejected, cancelled or abandoned.',
        },
        {
          type: 'p',
          text: 'License systems enforce their own limits. Microsoft’s group licensing documentation lists "Not enough licenses" as a known problem, described as "There aren’t enough available licenses for one of the products assigned to the group," and notes that before a license can be assigned, "the administrator must specify the user’s location setting" ([Microsoft Learn](' +
            M365_GROUP_LICENSES +
            ')). A workflow that checks for these conditions first fails early and clearly, instead of failing deep in the process.',
        },
      ],
    },
    {
      heading: 'Cross-system fulfillment and integrations',
      blocks: [
        {
          type: 'p',
          text: 'Fulfillment touches several systems, and each owns its own facts. The workflow coordinates them; it should not quietly become a second copy of their data.',
        },
        {
          type: 'table',
          caption: 'Systems involved in request fulfillment and what each owns',
          head: ['System', 'Typical role in fulfillment', 'System of record for'],
          rows: [
            ['ITSM platform (ServiceNow, Jira Service Management, Freshservice, Ivanti, BMC Helix and others)', 'Request record, catalog, approvals, tasks', 'Request and task states, approvals'],
            ['HR or organizational data', 'Requester, manager, department, location', 'Employment status and reporting line'],
            ['IT asset management', 'Devices, accessories, assignments', 'Who has which asset'],
            ['Software license management or vendor admin', 'License counts and assignments', 'License entitlements'],
            ['Endpoint management', 'Installs, configurations, device status', 'What is installed on each device'],
            ['Identity and access systems', 'Group membership where a request includes authorized provisioning', 'Accounts and entitlements'],
            ['Inventory and stockroom', 'Stock levels and reservations', 'Physical stock'],
            ['Procurement and ERP', 'Purchases when stock or licenses run out', 'Purchase orders and spend'],
            ['Shipping or courier', 'Delivery to remote employees', 'Delivery status'],
            ['Email, Teams and Slack', 'Notices, approvals, questions', 'Nothing: messages only'],
            ['Reporting and analytics', 'KPIs and exception trends', 'Nothing: read-only copies'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Patterns.** REST APIs for actions and reads; webhooks and event queues for status changes; scheduled jobs for systems that only export; SFTP where a partner exchanges files; approved connectors where they exist; and a human-assisted portal step where no suitable interface exists. Not every system has a supported API or a ready-made connector, and some steps will stay manual.',
            '**Authentication and least privilege.** One service account per integration, with only the permissions that integration needs, stored in a secrets manager and rotated on a schedule. Microsoft’s license assignment API, for example, needs an administrative role such as License Administrator for delegated callers ([Microsoft Graph](' +
              GRAPH_LICENSE +
              ')).',
            '**Rate limits.** APIs throttle. Microsoft Graph "Returns HTTP status code 429 Too Many Requests" when limits are exceeded and asks callers to "Wait the number of seconds specified in the Retry-After header" ([Microsoft Graph](' +
              GRAPH_THROTTLING +
              ')). Queue and pace calls instead of failing the request.',
            '**Duplicate events.** Webhooks are delivered at least once, not exactly once. Stripe’s documentation is explicit: "Webhook endpoints might occasionally receive the same event more than once" ([Stripe docs](' +
              STRIPE_WEBHOOKS +
              ')). Every handler must recognize a repeat.',
            '**Data mapping.** Map request fields to each system’s fields once, in the catalog item, with versioning. A device named one way in the asset system and another in endpoint management needs a defined key, such as a serial number.',
            '**Error logging and reconciliation.** Log every call and response with the request and task IDs, and run scheduled reconciliation to catch what events missed, as described in our guide to [data reconciliation between systems](/blog/data-reconciliation-between-systems).',
          ],
        },
        {
          type: 'p',
          text: 'Connecting these systems reliably is most of the build, and it is the focus of our [data and integration services](/services/data-and-integration). Where a request includes account or access provisioning, keep it as one task with its own approval and evidence; the joiner, mover and leaver processes that drive most provisioning are covered in our [employee lifecycle automation](/blog/employee-lifecycle-automation) guide.',
        },
      ],
    },
    {
      heading: 'SLA and deadline management for service requests',
      blocks: [
        {
          type: 'p',
          text: 'Service targets differ by request type, and each organization sets its own. A peripheral from local stock and a non-standard laptop from a supplier cannot share a target. There are no universal benchmarks worth copying; set targets per catalog item from your own history, then adjust.',
        },
        {
          type: 'list',
          items: [
            '**Business hours and holidays.** Measure in the fulfilling team’s working calendar, including regional holidays for distributed teams.',
            '**Elapsed versus active time.** Elapsed time is what the employee experiences, from submission to delivery. Active time is when the request was actually workable by IT. Report both.',
            '**Pauses.** Where policy permits, pause the clock while waiting for the requester to answer a question. Waiting for internal approval or an internal team usually should not pause it, because the employee is still waiting on the organization.',
            '**External delays.** Supplier or courier delays are recorded with a reason, so they are visible in reporting rather than hidden in a pause.',
            '**Priority.** A replacement for a broken device that stops someone working may warrant a faster target than an upgrade; encode that in the catalog item, not in agent judgment.',
            '**Escalation thresholds.** Warn the owner before a target is missed, for example when most of the time is used, and escalate when it is missed.',
          ],
        },
        {
          type: 'p',
          text: 'Long-running cases with many timers are where dedicated tooling helps; our page on [business process automation software](/products/ai-workflow-business-process-automation/business-process-automation-software) explains when a case platform is a better fit than a simple workflow tool.',
        },
      ],
    },
    {
      heading: 'Exception management: every failure gets an owner',
      blocks: [
        {
          type: 'p',
          text: 'Exceptions are normal. The design goal is that none of them disappears into a comment. Each exception record carries a unique ID, a failure category, severity, the responsible owner, current status, the relevant system response, whether it is eligible for retry, a resolution deadline, an escalation route and its audit history.',
        },
        {
          type: 'table',
          caption: 'Common exceptions and how the workflow handles them',
          head: ['Situation', 'Category', 'Retry?', 'Workflow action', 'Owner'],
          rows: [
            ['Requester not eligible', 'Policy', 'No', 'Decline with the rule that failed and any alternative', 'None, or exception authority on appeal'],
            ['Approval rejected', 'Decision', 'No', 'Close as rejected; release reservations; notify with reason', 'Approver (recorded)'],
            ['Required information missing', 'Data', 'No', 'Return to requester with the question; pause clock', 'Requester'],
            ['Inventory unavailable', 'Resource', 'No', 'Backorder or procurement path; tell requester the expected date', 'Stockroom or procurement'],
            ['License unavailable', 'Resource', 'No', 'Reclaim or purchase path; hold request in a named state', 'Software asset owner'],
            ['Connected system offline', 'Integration', 'Yes, with limits', 'Queue and retry with backoff; alert after limit', 'Integration owner'],
            ['Provisioning or installation step fails', 'Execution', 'Yes, if safe', 'Retry up to limit; then exception with the error', 'Owning technical team'],
            ['API timeout', 'Integration', 'Only after checking', 'Read the target state first; retry only if the action did not happen', 'Integration owner'],
            ['Duplicate event', 'Integration', 'No', 'Ignore the repeat using its event or request key', 'None (logged)'],
            ['Downstream task delayed', 'Timing', 'No', 'Warn, then escalate at threshold', 'Task owner, then their lead'],
            ['Delivery cannot be confirmed', 'Verification', 'No', 'Follow up with requester; investigate after a set period', 'Fulfillment owner'],
            ['Requester cancels', 'Decision', 'No', 'Stop pending tasks; release reservations; reverse only what policy says', 'Fulfillment owner'],
            ['Request becomes obsolete', 'Decision', 'No', 'Close with reason, such as the employee left or the item was withdrawn', 'Fulfillment owner'],
          ],
        },
        {
          type: 'p',
          text: 'Two rules prevent the worst outcomes. First, retries have a limit and a backoff, after which a person takes over: endless retries hide failures and can hammer a struggling system. Second, a timeout is not a failure. The call may have worked. Before retrying a timed-out action, read the target system’s state; if the license is already assigned, the task is done. Watching for stuck tasks and rising exception rates follows the same practices as our guide to [monitoring AI automations](/blog/ai-automation-monitoring).',
        },
      ],
    },
    {
      heading: 'Partial fulfillment and recovery',
      blocks: [
        {
          type: 'p',
          text: 'Consider a request where the license reservation succeeds, the hardware reservation succeeds and the application configuration fails. Two of three outcomes exist. The request must not be marked complete, and it should not be marked failed either, because that hides the work already done. It is **partially fulfilled**, an explicit state with an owner and a plan. Some ITSM tools build this in; Freshservice, for example, lets agents set a requested item’s stage to "Partially Fulfilled" when the full quantity cannot be met ([Freshservice support](' +
            FS_FULFILL +
            ')).',
        },
        {
          type: 'table',
          caption: 'When to keep completed work and when to reverse it',
          head: ['Completed action', 'Keep in place when', 'Reverse (compensate) when'],
          rows: [
            ['License reserved', 'The failed step is likely to succeed after a fix', 'The request is cancelled, rejected or will not be fulfilled'],
            ['License assigned', 'The employee will still get the software', 'The installation cannot ever succeed on this device and no device change is planned'],
            ['Hardware reserved', 'Delivery is only delayed', 'The request is withdrawn or a different model will be supplied'],
            ['Software installed', 'Almost always; it is what was requested', 'The license could not be assigned and running unlicensed would breach terms'],
            ['Asset record updated', 'The asset was delivered', 'The asset was never shipped'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Compensating actions** undo a completed step with a new, recorded action, such as releasing a reservation. They do not delete history.',
            '**Retry** the failed task when the cause is temporary; otherwise, route it for **manual intervention** with the system response attached.',
            '**Dependency recovery.** When the failed task succeeds, downstream tasks that were waiting resume automatically; nothing already completed is repeated.',
            '**Requester communication.** Tell the employee what they have, what is still pending, why, and when they will hear next.',
            '**Final reconciliation.** Before closure, compare the request with what each system holds, so that no reservation is orphaned and no assignment is missing.',
          ],
        },
      ],
    },
    {
      heading: 'Delivery verification: evidence before closure',
      blocks: [
        {
          type: 'p',
          text: 'Several things can look like delivery without being delivery. Keep them apart:',
        },
        {
          type: 'table',
          caption: 'What each signal proves, and what it does not',
          head: ['Signal', 'What it proves', 'What it does not prove'],
          rows: [
            ['Task marked complete', 'Someone or something closed the task', 'That the work happened'],
            ['API call returned success', 'The target system accepted the instruction', 'That the outcome exists yet, or will'],
            ['Resource assigned', 'The record allocates it to the person', 'That the person has it or can use it'],
            ['Service available', 'A system reports the outcome, such as "installed"', 'That the employee has noticed or can use it'],
            ['Hardware delivered', 'A courier or stockroom recorded delivery', 'That it was the right item or works'],
            ['Requester confirmed', 'The employee says they have it', 'Nothing more: this is the strongest evidence for physical items'],
          ],
        },
        {
          type: 'p',
          text: 'Choose evidence by service type. For software, endpoint management status is the natural check. Microsoft Intune, for instance, reports per-device install status in categories including Installed, Failed and Install Pending ([Microsoft Learn](' +
            INTUNE_MONITOR +
            ')). An app assigned as Required is one where "The app is installed on devices in the selected groups" ([Microsoft Learn](' +
            INTUNE_ASSIGN +
            ')), but assignment still is not proof; read the status. Note the caveats too: Intune says that "Microsoft Store and Android Store apps that are deployed as Available don’t report their installation status" ([Microsoft Learn](' +
            INTUNE_MONITOR +
            ')), so those need a different check, such as requester confirmation.',
        },
        {
          type: 'p',
          text: 'For licenses, read the assignment back from the vendor system. For hardware, use a delivery receipt or the requester’s confirmation, then update the asset record. For configurations, read the setting back from the target system. Atlassian’s documented process ends with a human check: "The agent consults the customer to make sure they are satisfied" ([Atlassian docs](' +
            JSM_FULFILL +
            ')). Automated evidence lets you reserve that conversation for the requests that need it.',
        },
      ],
    },
    {
      heading: 'Closure, communication and waiting states',
      blocks: [
        {
          type: 'p',
          text: 'A request closes when every required task is complete, each required outcome has its evidence, every exception is resolved or formally accepted, the final status is set, the requester has been told, any documentation is attached and the audit history is complete. Feedback can be collected at closure, briefly.',
        },
        {
          type: 'p',
          text: 'Requests that are not done stay open in a named waiting state: awaiting information, awaiting approval, awaiting stock, awaiting a supplier, awaiting verification. Each has its own clock rule and its own message to the employee. "Your monitor is reserved and will be at the front desk on Thursday" is a status update. "Your request is being worked on" is not.',
        },
      ],
    },
    {
      heading: 'Orchestration workflow table: triggers, actions and failure handling',
      blocks: [
        {
          type: 'table',
          caption: 'How the fulfillment workflow responds to each event',
          head: ['Trigger', 'Workflow action', 'System or owner', 'Success condition', 'Failure handling'],
          rows: [
            ['Request submitted', 'Create one record; link catalog item version; check duplicates', 'ITSM platform', 'Record created with all required fields', 'Missing fields: return to requester'],
            ['Required information missing', 'Ask the specific question; pause clock where allowed', 'Workflow; requester', 'Answer received', 'No answer by deadline: reminder, then close as abandoned with notice'],
            ['Eligibility check fails', 'Decline with the failed rule and alternatives', 'Policy engine', 'Requester informed', 'Appeal routes to exception authority'],
            ['Approval requested', 'Send to approvers in parallel where independent', 'Approval service; approvers', 'Decision recorded with version', 'No decision by threshold: remind, then escalate or delegate per policy'],
            ['Approval granted', 'Release dependent tasks', 'Task engine', 'Tasks become ready', 'Request changed after approval: approval voided, re-request'],
            ['Approval rejected', 'Close as rejected; release reservations', 'Workflow', 'Requester told with reason', 'Release fails: integration exception'],
            ['Resource available', 'Reserve with request and task key', 'Inventory or license system', 'Reservation ID stored', 'Reservation conflict: re-check, then exception'],
            ['Resource unavailable', 'Start backorder, reclaim or procurement path', 'Stockroom, software asset owner, procurement', 'Expected date set and shared', 'No path: exception to owner'],
            ['Fulfillment task completed', 'Store evidence; start dependent tasks', 'Task engine', 'Evidence attached', 'Missing evidence: task stays in verification'],
            ['Integration fails', 'Retry with backoff up to limit', 'Integration layer', 'Call succeeds or target state confirmed', 'Limit reached: exception with system response'],
            ['Partial fulfillment detected', 'Set partial state; keep or compensate per rule; notify', 'Workflow; fulfillment owner', 'Recovery plan recorded', 'Overdue: escalate to service owner'],
            ['Delivery verified', 'Mark task verified; check other tasks', 'Verification service', 'All required evidence present', 'Verification fails: reopen task'],
            ['Request closed', 'Notify, collect feedback, lock history', 'Workflow', 'Requester notified', 'Reopened: link to original, count as reopen'],
          ],
        },
      ],
    },
    {
      heading: 'Technical architecture for request fulfillment',
      blocks: [
        {
          type: 'table',
          caption: 'Twelve components and their responsibilities',
          head: ['Component', 'Responsibility'],
          rows: [
            ['1. Request intake interface', 'Portal, chat, email and API entry points that all write to one record'],
            ['2. Service catalog', 'Versioned item definitions: fields, eligibility, approvals, task templates, evidence'],
            ['3. Request record and state management', 'Explicit states for the request and each task, with history'],
            ['4. Policy and eligibility engine', 'Evaluates rules from the catalog item against requester and device data'],
            ['5. Approval orchestration', 'Routes, records, reminds, escalates and voids approvals'],
            ['6. Task dependency engine', 'Builds the task graph; starts tasks only when prerequisites are complete'],
            ['7. Integration layer', 'Calls, events, retries, rate limits, credentials and mapping per system'],
            ['8. Resource reservation service', 'Reserves, expires and releases licenses and stock with unique keys'],
            ['9. Exception management', 'Creates owned exceptions with categories, deadlines and escalation'],
            ['10. Notification service', 'Specific, state-based messages to requesters, approvers and teams'],
            ['11. Delivery verification', 'Collects evidence per task from authoritative systems'],
            ['12. Reporting and audit layer', 'KPIs, exception trends and the full, tamper-evident history'],
          ],
        },
        {
          type: 'p',
          text: 'Several of these exist in your ITSM platform already. The architecture is a checklist of responsibilities, not a shopping list; the question for each is where it lives and who owns it. Workflows that cross departments raise further issues, such as delegation and duplicate events at scale, covered on our [enterprise workflow automation](/products/ai-workflow-business-process-automation/enterprise-workflow-automation) page.',
        },
      ],
      subsections: [
        {
          heading: 'Idempotency: retries must not duplicate work',
          blocks: [
            {
              type: 'p',
              text: 'A duplicate webhook delivery or a workflow retry must not create a second request, purchase order, license reservation, inventory reservation or fulfillment task. Give every action a key derived from the request and task, for example request ID + task ID + attempt purpose, and have each handler check whether an action with that key already happened before doing it again. Store event IDs from incoming webhooks and ignore any you have processed.',
            },
          ],
        },
        {
          heading: 'State management: one status field is not enough',
          blocks: [
            {
              type: 'p',
              text: 'The request has a state: submitted, awaiting information, under review, awaiting approval, approved, in fulfillment, partially fulfilled, blocked, awaiting verification, completed, rejected or cancelled. Each task has its own state too: waiting on prerequisites, ready, running, succeeded, failed, retrying, compensated, verified. The request state is derived from the task states by rule. A single "in progress" field hides exactly the information the service desk needs: which task, waiting on what, since when.',
            },
          ],
        },
        {
          heading: 'Compensation and recovery',
          blocks: [
            {
              type: 'p',
              text: 'When a sequence fails after earlier steps succeeded, the workflow decides per step whether to keep it, retry the failed step or run a compensating action, using the rules in the catalog item. Compensation is a new action with its own record, such as "license reservation released," never a silent deletion. Recovery resumes from the failed task, not from the beginning.',
            },
          ],
        },
        {
          heading: 'Auditability',
          blocks: [
            {
              type: 'p',
              text: 'Retain the request history, approval history, task history, integration events, retry history, verification evidence and closure record, each with timestamps and the identity of the person or service account that acted. History is append-only. When someone asks who approved a license, when it was assigned and how you knew it was installed, the answer comes from the record.',
            },
          ],
        },
      ],
    },
    {
      heading: 'AI versus deterministic automation in request fulfillment',
      blocks: [
        {
          type: 'table',
          caption: 'Where AI helps and where rules and people decide',
          head: ['Activity', 'Recommended approach', 'Human involvement'],
          rows: [
            ['Classifying free-text request descriptions', 'AI-assisted classification', 'Review ambiguous requests'],
            ['Extracting details from attachments', 'AI-assisted extraction with source references', 'Verify uncertain fields'],
            ['Suggesting the right catalog item', 'AI-assisted', 'Requester or agent confirms'],
            ['Eligibility checks', 'Deterministic rules', 'Review exceptions'],
            ['Approval routing', 'Policy-based rules', 'Authorized approver decides'],
            ['Task dependencies', 'Deterministic orchestration', 'Review exceptional paths'],
            ['Resource availability', 'System-of-record query', 'Resolve conflicts'],
            ['Request summarization for approvers', 'AI-assisted', 'Review sensitive cases'],
            ['Routine notifications', 'Deterministic workflow', 'Escalate exceptions'],
            ['Fulfillment verification', 'Authoritative system evidence', 'Review discrepancies'],
            ['Final approval', 'Authorized human or established policy', 'Retain accountability'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Confidence.** Classification and extraction results carry a confidence score. Above a threshold set from your own tested data, they pass to a quick review or straight to the rules; below it, a person decides.',
            '**Source references.** An extracted cost center or device ID shows where it came from, so the reviewer can check it.',
            '**Permission boundaries.** An AI component reads what it needs and writes nothing that changes access, spend or approval state.',
            '**Deterministic execution.** Actions that change systems run from rules and approved task templates, never from free-form model output.',
            '**Audit logging and monitoring.** Model inputs, outputs and versions are logged with the request; accuracy is sampled over time.',
            '**Model failure handling.** If the model is unavailable or unsure, the request falls back to the standard form or a human queue. Fulfillment never depends on the model being right.',
          ],
        },
        {
          type: 'p',
          text: 'A generative AI agent should never independently approve sensitive requests, grant privileges it was not authorized to grant, bypass financial limits or declare a failed fulfillment successful. Where a chat assistant helps employees find the right catalog item or answers how-to questions from IT guides, it is useful; our [AI knowledge assistants](/services/ai-knowledge-assistants) service covers that front-end role.',
        },
      ],
    },
    {
      heading: 'Security and governance',
      blocks: [
        {
          type: 'list',
          items: [
            '**Role-based access and least privilege.** NIST SP 800-53 describes least privilege as "allowing only authorized accesses for users (or processes acting on behalf of users) that are necessary to accomplish assigned organizational tasks" ([NIST SP 800-53, AC-6](' +
              NIST_80053 +
              ')). That includes the workflow’s own service accounts.',
            '**Approval authority and separation of duties.** NIST’s AC-5 asks organizations to "Define system access authorizations to support separation of duties" ([NIST SP 800-53, AC-5](' +
              NIST_80053 +
              ')). The person who requests, the person who approves and the person who builds the workflow should not be the same.',
            '**Integration credentials and secrets.** Stored in a secrets manager, scoped per integration, rotated, and never in workflow definitions or logs.',
            '**Encryption** in transit and at rest, including attachments.',
            '**Audit trails** for requests, approvals, tasks, retries, overrides and catalog changes.',
            '**Request data privacy and attachment access.** Justifications and attachments can contain personal or sensitive information; limit who sees them.',
            '**Retention policies** set with your legal and records teams, not by default.',
            '**Workflow version control and change management.** Catalog items and workflows are versioned, reviewed and released through your change process; running requests keep the version they started with.',
            '**Environment separation.** Build and test against non-production systems; never test against live licenses or stock.',
            '**Business continuity and vendor dependency.** Document the manual fallback for each item, and know what happens if the automation platform or a connected system is unavailable.',
          ],
        },
        {
          type: 'p',
          text: 'One rule deserves emphasis: **an automation must never grant itself broader permissions because a request cannot otherwise be fulfilled.** If a task fails for lack of permission, that is an exception for a person to resolve, not a reason for the workflow to escalate its own rights. These controls support your policies; they do not by themselves make any process compliant with a law or standard.',
        },
      ],
    },
    {
      heading: 'Example 1: a standard software installation request',
      blocks: [
        {
          type: 'callout',
          title: 'Hypothetical example',
          text: 'All three examples are fictional and written to show the workflow. The people, items, systems and times are invented. They are not a Clickmasters client, deployment or result.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Request.** Maya, a marketing designer, requests a paid vector design application through the portal. The form pre-fills her laptop from the asset record.',
            '**Catalog validation.** The item requires a justification and cost center for paid titles. Both are present.',
            '**Eligibility.** Her department is on the title’s allowed list, and endpoint management shows the laptop managed and on a supported OS version.',
            '**License check.** The license system shows three seats available. (In parallel with step 5.)',
            '**Approval.** Her manager approves in Teams within the hour. The approval is recorded against version 1 of the request.',
            '**Reservation.** One seat is reserved with the key REQ-4417-T3.',
            '**Installation.** The license is assigned, then the app is deployed through endpoint management as a required install for her device.',
            '**Status check.** Endpoint management reports Install Pending, then Installed, for her device.',
            '**Update.** The workflow attaches the status as evidence and closes the installation task.',
            '**Confirmation.** Maya receives a message that the app is installed and licensed. The request closes.',
          ],
        },
        {
          type: 'table',
          caption: 'Failure paths in Example 1',
          head: ['Failure', 'What the workflow does'],
          rows: [
            ['No license available', 'Holds the request as "awaiting license"; checks for unused seats to reclaim; otherwise starts a purchase request; tells Maya the expected date'],
            ['Unsupported device', 'Declines installation on that device with the reason; offers the supported path, such as an OS update task, before retrying'],
            ['Approval rejected', 'Closes as rejected with the manager’s reason; releases nothing because nothing was reserved yet'],
            ['Installation fails', 'Retries twice with a delay; then opens an exception for the endpoint team with the error; keeps the license assigned; sets the request to partially fulfilled and tells Maya'],
          ],
        },
      ],
    },
    {
      heading: 'Example 2: a hardware replacement request',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Intake.** Dev, who works remotely, reports that his monitor has a dead strip of pixels and requests a replacement.',
            '**Existing equipment.** The form pre-fills the monitor’s asset tag from his assigned assets; he confirms it.',
            '**Eligibility.** The replacement policy covers monitors inside their service life with a hardware fault. This one qualifies. (If he were asking for an upgrade, a different item and approval would apply.)',
            '**Inventory.** The stockroom has two of the standard model at the central office.',
            '**Approval.** Pre-approved under the replacement policy; no person needed.',
            '**Reservation.** One unit is reserved with the request and task key. A second request arriving a minute later sees one available, not two, because the reservation, not the stock check, decides.',
            '**Tasks.** Preparation and a courier booking are created for the stockroom; a return label for the faulty monitor is generated.',
            '**Delivery.** The courier marks the parcel delivered.',
            '**Receipt.** Dev confirms receipt through the link in his notice.',
            '**Asset update.** The new monitor is assigned to Dev in the asset system; the old one is marked "return pending" until it arrives.',
          ],
        },
        {
          type: 'p',
          text: 'Issuing the same item twice is prevented by three things together: a reservation keyed to the request and task, so a retry finds the existing reservation; stock counted only from the inventory system of record, never from a cached copy; and the asset assignment made only after delivery evidence, so an undelivered unit is never shown as issued.',
        },
      ],
    },
    {
      heading: 'Example 3: one request, several fulfillment teams',
      blocks: [
        {
          type: 'p',
          text: 'Priya, a newly promoted team lead, requests the standard "team lead workstation package": a second monitor, a headset, a paid project-planning application and a shared team calendar configured in the collaboration suite. Four teams are involved: the stockroom, the endpoint team, software asset management and the collaboration team.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Decomposition.** The request creates five tasks: monitor, headset, license, installation and calendar configuration. Installation depends on the license; the others are independent.',
            '**Assignment.** Each task goes to its team’s queue or automated action, with the evidence it needs to produce.',
            '**Parallel work.** The monitor and headset are reserved and prepared, the license is reserved and assigned, and the calendar configuration runs, all at the same time.',
            '**Dependent work.** Installation waits until the license assignment is confirmed, then starts.',
            '**Failure.** The calendar configuration fails: the collaboration suite returns a permission error for the workflow’s service account.',
            '**Escalation.** An exception goes to the collaboration team with the error. The workflow does not try a more privileged account.',
            '**Retained work.** The monitor and headset are delivered and confirmed, and the application shows as installed. None of this is undone. The request shows partially fulfilled, with one open task and a named owner, and Priya is told exactly that.',
            '**Resolution.** The collaboration team grants the missing permission through its own change process and re-runs the task, which succeeds. A read-back confirms the calendar exists with Priya as owner.',
            '**Closure.** With every task verified, the request closes.',
          ],
        },
      ],
    },
    {
      heading: 'Service request KPIs and how to calculate them',
      blocks: [
        {
          type: 'p',
          text: 'Measure delivery, not ticket closure. There are no reliable universal benchmarks for these numbers; compare each catalog item against its own baseline. Many ITSM tools report part of this already; ServiceNow’s request dashboard, for example, includes "Mean time to fulfill a requested item" broken down by category and catalog item ([ServiceNow docs](' +
            SN_DASHBOARD +
            ')).',
        },
        {
          type: 'table',
          caption: 'Fulfillment KPIs, formulas, what each reveals and what it cannot prove',
          head: ['KPI', 'Formula', 'What it reveals', 'What it cannot prove'],
          rows: [
            ['Request first-pass completeness rate', 'Requests containing all required information at initial submission ÷ total submitted requests × 100', 'Whether forms ask the right questions', 'That the answers were correct'],
            ['Approval turnaround time', 'Total elapsed time between approval request and recorded decision ÷ number of approval decisions', 'Where approvals stall', 'Whether the decisions were good'],
            ['Automated fulfillment rate', 'Eligible standard requests fulfilled without manual execution of routine steps ÷ total eligible standard requests × 100', 'How much routine work runs unattended', 'That automated deliveries were correct'],
            ['Verified fulfillment rate', 'Requests with all required delivery evidence ÷ requests marked as fulfilled × 100', 'How many "done" requests are provably done', 'Employee satisfaction with the result'],
            ['Partial fulfillment rate', 'Requests with at least one completed and one unresolved fulfillment task ÷ total requests entering fulfillment × 100', 'Fragile tasks and integrations', 'Which task is at fault; break it down by task'],
            ['Exception resolution time', 'Total elapsed time from exception creation to verified resolution ÷ resolved exceptions', 'Speed of recovery', 'Why exceptions happen; pair with categories'],
            ['SLA attainment rate', 'Requests completed within their applicable service target ÷ requests with a completed service target measurement × 100', 'Reliability against your own targets', 'That the targets are sensible'],
            ['Reopen rate', 'Requests reopened after closure ÷ total closed requests × 100', 'Premature closure and weak verification', 'Problems employees did not report'],
          ],
        },
        {
          type: 'p',
          text: 'Read the metrics together and by catalog item. A rising automated fulfillment rate is good news only if the verified fulfillment and reopen rates hold. A catalog item with a low first-pass completeness rate and long approval times is usually a design problem, not a staffing one. Building these reports is covered by our [AI reporting automation](/services/ai-reporting-automation) service, and putting a value on the time saved is explained in our guide to [workflow automation ROI](/blog/workflow-automation-roi).',
        },
      ],
    },
    {
      heading: 'Implementation roadmap',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Audit current request channels:** every way employees ask IT for things today.',
            '**Identify common request categories** by volume and effort, from a few months of records.',
            '**Separate service requests from incidents and changes** in that data.',
            '**Map existing fulfillment procedures** as they really run, including the workarounds.',
            '**Identify source-of-truth systems** for people, assets, licenses, stock and devices.',
            '**Define service catalog entries** for the candidates, with the full definition, not just a form.',
            '**Establish eligibility rules** with the owners of each policy.',
            '**Define approval authorities,** including delegation and exception approval.',
            '**Map fulfillment dependencies** for each item as a task graph.',
            '**Select one or two repeatable request types** with high volume, clear rules and low risk.',
            '**Build the initial workflow** for those items.',
            '**Connect the required systems,** confirming what each API or connector actually supports.',
            '**Implement idempotency and exception handling** before go-live, not after the first duplicate.',
            '**Test successful and failed paths,** including timeouts, unavailable stock, rejected approvals and partial failures.',
            '**Validate actual fulfillment evidence** by checking that each evidence source reports what you think it does.',
            '**Pilot with a controlled employee group,** such as one department.',
            '**Monitor request and exception metrics** against the baseline.',
            '**Refine the process** and the catalog definitions.',
            '**Expand to additional request categories** one at a time.',
          ],
        },
        {
          type: 'list',
          items: [
            '**Pilot success criteria.** Every pilot request has complete history; verified fulfillment rate and reopen rate meet the targets you set beforehand; exceptions reach an owner within the agreed time; no duplicate reservations or assignments occurred.',
            '**Rollback plan.** Keep the manual procedure documented and runnable; switch an item back to manual by disabling its automated tasks; release reservations held by in-flight automated requests; keep the history.',
            '**Ownership model.** A service owner per catalog item, an owner per integration, and a workflow owner for the platform.',
            '**Training.** Agents learn the new states and exception queues; approvers learn what they are approving; employees learn the catalog, briefly.',
            '**Ongoing maintenance.** Review each item’s definition on a schedule, and whenever a policy, system or supplier changes.',
          ],
        },
        {
          type: 'p',
          text: 'Do not automate every request type at once. The general method of choosing and staging a first process is in our guide to [how to automate a business process](/blog/how-to-automate-a-business-process).',
        },
      ],
    },
    {
      heading: 'Common implementation mistakes',
      blocks: [
        {
          type: 'table',
          caption: 'Mistakes, their consequences and how to prevent them',
          head: ['Mistake', 'Consequence', 'Prevention'],
          rows: [
            ['Treating every ticket as a service request', 'Incidents wait in fulfillment queues; changes skip assessment', 'Classify first; allow reclassification with history'],
            ['Automating an unclear process', 'Inconsistency becomes faster inconsistency', 'Map and agree the procedure before building'],
            ['An overly complicated catalog', 'Employees pick the wrong item or give up and email', 'Fewer, clearer items; suggest the right one'],
            ['Collecting too little at intake', 'Agents chase details; clocks run while nothing happens', 'Required fields per item; pre-fill from systems'],
            ['Collecting too much', 'Abandoned forms and junk answers', 'Ask only what approval and fulfillment use'],
            ['One approval chain for everything', 'Low-risk items wait behind high-risk ones', 'Approval policy per item, cost and risk'],
            ['Ignoring task dependencies', 'Installs before licenses; deliveries before approval', 'Task graph with prerequisite gates'],
            ['Treating a successful API call as fulfillment', 'Closed requests that never delivered', 'Evidence per task from authoritative systems'],
            ['No handling of partial completion', 'Requests marked failed or done when they are neither', 'Explicit partial state, keep-or-compensate rules'],
            ['Retrying without idempotency', 'Duplicate reservations, purchases and tasks', 'Keys per action; check before acting'],
            ['Closing before verification', 'High reopen rates; distrust of reporting', 'Closure requires evidence'],
            ['Ignoring integration failures', 'Silent gaps between systems', 'Every failure becomes an owned exception'],
            ['Letting AI make unauthorized decisions', 'Approvals and access without accountability', 'AI suggests; rules and people decide'],
            ['Not maintaining catalog definitions', 'Items drift from policy and systems', 'Owners and scheduled reviews per item'],
            ['Measuring ticket closure, not delivery', 'Reports look good while employees wait', 'Track verified fulfillment and reopens'],
          ],
        },
      ],
    },
    {
      heading: 'How Clickmasters can help',
      blocks: [
        {
          type: 'p',
          text: 'Clickmasters is an automation partner, founded in 2022, with 1,000+ projects delivered across industries. Those are company-wide figures, not IT service request deployments. We do not sell an ITSM platform or a service catalog product, and we do not claim prebuilt integrations with every tool. We design and build automation around the systems you already use, subject to their APIs, licences and permissions.',
        },
        {
          type: 'p',
          text: 'We can help you map your current request processes, define catalog items and approval rules, build approval and fulfillment workflows that run tasks in the right order, connect your ITSM, asset, license, endpoint and HR systems, handle failed actions and partial fulfillment, verify delivery and report on what was actually delivered. Our [AI workflow automation](/services/ai-workflow-automation) service covers building the workflows themselves.',
        },
        {
          type: 'p',
          text: 'To start, book a [free automation audit](/free-automation-audit). Bring a list of your ten most common request types with a month of volumes, and the procedure for the one that annoys your team most, and we will map where it breaks and what can be automated safely.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is IT service request fulfillment automation?',
      answer:
        'It is the use of workflows, rules and system integrations to deliver standard IT requests, such as approved software or replacement equipment, from intake to verified delivery: checking eligibility, routing approvals, running dependent tasks across systems, handling failures and closing only on evidence.',
    },
    {
      question: 'What is the difference between a service request and an incident?',
      answer:
        'A service request asks for something the IT team routinely provides, such as an approved application. An incident reports that an existing service has stopped working or degraded. Requests follow catalog fulfillment; incidents follow restoration. A request that would modify a shared service is usually a change.',
    },
    {
      question: 'How does automated IT request fulfillment work?',
      answer:
        'The request is validated against a catalog item, eligibility is checked by rules, approvals are routed by policy, and the request is broken into tasks. Independent tasks run in parallel, dependent tasks wait, resources are reserved, actions run in connected systems, and the request closes when every task has delivery evidence.',
    },
    {
      question: 'What is an IT service catalog?',
      answer:
        'It is the list of standard services employees can request, with each item defining who is eligible, what information is needed, who approves, which fulfillment tasks it creates, how long it should take and what proves it was delivered. A good catalog item is a service definition, not just a form.',
    },
    {
      question: 'How do automated approval workflows work for IT requests?',
      answer:
        'Approval rules come from the catalog item and the request: cost, budget owner, application, data sensitivity and policy. Low-risk items can be pre-approved. Others go to a manager, budget owner, application owner or security reviewer, and each decision is recorded with the approver, time, policy version and request version.',
    },
    {
      question: 'Can IT requests trigger actions across multiple systems?',
      answer:
        'Yes, where those systems offer APIs, events or connectors: for example assigning a license, deploying software through endpoint management, reserving stock and updating an asset record. Where no suitable interface exists, the workflow creates a task for a person and waits for evidence.',
    },
    {
      question: 'What happens when part of an IT request fails?',
      answer:
        'The request moves to a partially fulfilled state. Completed work is kept or reversed according to rules, the failed task is retried within limits or sent to its owner as an exception, the requester is told what is done and what is pending, and the request stays open until everything is verified.',
    },
    {
      question: 'How do companies verify that an IT request has been fulfilled?',
      answer:
        'By collecting evidence suited to the service from the system that owns it: an installation status from endpoint management, a license assignment record, a delivery receipt or the requester’s confirmation. A completed task or a successful API response alone is not proof of delivery.',
    },
    {
      question: 'Can AI automate IT service requests?',
      answer:
        'AI can help classify free-text requests, suggest the right catalog item, extract details from attachments and summarize requests for approvers. Eligibility, approvals, resource handling and execution should run on rules and authorized decisions, and AI should never approve requests or declare a failed fulfillment successful.',
    },
    {
      question: 'Which IT requests should be automated first?',
      answer:
        'Start with one or two high-volume, low-risk requests that have clear rules and reliable systems behind them, such as standard software from the approved list or replacement peripherals. Prove the workflow, including its failure paths, before adding more.',
    },
    {
      question: 'How is service request fulfillment measured?',
      answer:
        'Useful measures include first-pass completeness, approval turnaround, automated fulfillment rate, verified fulfillment rate, partial fulfillment rate, exception resolution time, SLA attainment and reopen rate, tracked per catalog item and compared with your own baseline.',
    },
  ],
  related: [
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/blog/support-ticket-triage-automation', label: 'Support ticket triage automation' },
    { href: '/blog/employee-lifecycle-automation', label: 'Employee lifecycle automation' },
    { href: '/blog/ai-automation-monitoring', label: 'AI automation monitoring' },
    { href: '/free-automation-audit', label: 'Free automation audit' },
  ],
  sources: [
    { label: 'ServiceNow docs: Service Catalog request fulfillment', url: SN_FULFILL, checked: '2026-12-31' },
    { label: 'ServiceNow docs: Request dashboard', url: SN_DASHBOARD, checked: '2026-12-31' },
    { label: 'Atlassian docs: Service request fulfillment (Jira Service Management Cloud)', url: JSM_FULFILL, checked: '2026-12-31' },
    { label: 'Ivanti Service Desk 12.0 help: Request Fulfilment and Service Requests', url: IVANTI_SR, checked: '2026-12-31' },
    { label: 'Freshservice support: Fulfilling service requests in Freshservice', url: FS_FULFILL, checked: '2026-12-31' },
    { label: 'Microsoft Graph: user assignLicense', url: GRAPH_LICENSE, checked: '2026-12-31' },
    { label: 'Microsoft 365 admin: Assign or unassign licenses to a group', url: M365_GROUP_LICENSES, checked: '2026-12-31' },
    { label: 'Microsoft Intune: Monitor app information and assignments', url: INTUNE_MONITOR, checked: '2026-12-31' },
    { label: 'Microsoft Intune: Assign apps to groups', url: INTUNE_ASSIGN, checked: '2026-12-31' },
    { label: 'Microsoft Graph throttling guidance', url: GRAPH_THROTTLING, checked: '2026-12-31' },
    { label: 'Slack docs: Handling user interaction', url: SLACK_INTERACTIVITY, checked: '2026-12-31' },
    { label: 'Stripe docs: Receive Stripe events in your webhook endpoint', url: STRIPE_WEBHOOKS, checked: '2026-12-31' },
    { label: 'NIST SP 800-53 Rev. 5, AC-5 and AC-6 (NIST OSCAL catalog)', url: NIST_80053, checked: '2026-12-31' },
  ],
};
