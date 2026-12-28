// content/blog/construction-submittal-management-automation.ts
// Research, keyword ownership and sources: content/seo-content/blog-construction-submittal-management-automation-seo/
// (README report and score, 02 competitors and SERP, 03 keywords with autocomplete and Trends data, 06 evidence, 10 images).
// Owns "construction submittal management" (+ construction submittal process, submittal register / submittal log,
// submittal tracking, submittal review (approved as noted, revise and resubmit), submittal schedule and required-on-site
// dates, AI submittal review, closeout submittals, submittal vs RFI). Subject: the lifecycle from specification
// requirements to register, package, completeness check, routing, review, revision, recorded action, field and
// procurement distribution and closeout records.
// Boundaries: RFI lifecycle belongs to /blog/construction-rfi-management-automation; change order pricing, approval and
// contract amendments belong to /blog/construction-change-order-automation; contract-wide obligations belong to
// /blog/contract-obligation-tracking. Link, do not repeat. Not a software comparison.
// Evidence rules: only what is quoted in 06-evidence.md (UFGS 01 33 00, August 2026, via WBDG; FAR 52.236-21; FAR 2.101;
// NASBP/Frantz Ward; Procore support: Submittal Builder, Submittals tool settings, respond as an approver; Procore blog
// "What's new in Submittals" (Sep 2026); Autodesk help: process submittal items, submittal attachments; Autodesk Platform
// Services: Submittals field guide and GET items/:itemId). UFGS bracketed values (review days etc.) are editor
// placeholders: never present them as a standard. No AIA claims (A201 text not read). No vendor statistics (Remy 65%,
// Procore-cited survey figures). Approval never presented as automatic authority to buy, fabricate or install.
// Every name in the example is fictional. Company facts owner-confirmed (founded 2022, 1,000+ projects, not
// construction-specific). No links in FAQ answers.
import type { BlogArticle } from './types';

const UFGS = 'https://www.wbdg.org/FFC/DOD/UFGS/UFGS%2001%2033%2000.pdf';
const FAR_23621 = 'https://www.acquisition.gov/far/52.236-21';
const FAR_2101 = 'https://www.acquisition.gov/far/2.101';
const NASBP = 'https://www.nasbp.org/post/submittals-shop-drawings-and-rfis-oh-my/';
const PROCORE_BUILDER = 'https://v2.support.procore.com/product-manuals/specifications-project/tutorials/generate-submittal-log/';
const PROCORE_SETTINGS = 'https://v2.support.procore.com/product-manuals/submittals-project/tutorials/configure-settings-submittals-tool/';
const PROCORE_RESPOND = 'https://v2.support.procore.com/product-manuals/submittals-project/tutorials/respond-to-a-submittal-as-an-approver';
const PROCORE_2026 = 'https://www.procore.com/blog/whats-new-in-submittals-2026';
const ADSK_PROCESS = 'https://help.autodesk.com/cloudhelp/ENU/Build-Submittals/files/work-submittals/Process_Submittal.html';
const ADSK_ATTACH = 'https://help.autodesk.com/cloudhelp/ENU/Build-Submittals/files/work-submittals/Submittal_Attachments.html';
const APS_GUIDE = 'https://aps.autodesk.com/en/docs/acc/v1/overview/field-guide/submittals/';
const APS_ITEM = 'https://aps.autodesk.com/en/docs/acc/v1/reference/http/submittals-items-itemId-GET/';

const IMG = '/images/blog/construction-submittal-management-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const constructionSubmittalManagementAutomation: BlogArticle = {
  slug: 'construction-submittal-management-automation',
  title: 'Construction Submittal Management Automation | Clickmasters',
  metaDescription:
    'Construction submittal management automation: registers built from the specs, complete packages, reviewer routing, traceable revisions and field sets.',
  keywords:
    'construction submittal management, construction submittal management automation, construction submittal process, submittal register, submittal log, submittal tracking, submittal review, approved as noted, revise and resubmit, submittal schedule, AI submittal review, closeout submittals, submittal vs RFI, submittals in construction, construction submittal package, submittal process flowchart, submittal numbering system, submittal review stamp, submittal vs transmittal, submittal manager',
  h1: 'Construction Submittal Management: From Specs to Approved Materials',
  excerpt:
    'How to automate the construction submittal lifecycle: a register built from the specifications with source references, complete packages from subcontractors, routing to the right reviewers, deadlines tied to material need dates, revisions that never overwrite history, recorded review actions, distribution of the current approved set and closeout records.',
  ogImage: `${IMG}/og.webp`,
  category: 'AI Workflow Automation',
  datePublished: '2026-12-28',
  dateModified: '2026-12-28',
  readMinutes: 25,
  intro: [
    'The mechanical subcontractor sends the rooftop unit package on a Friday afternoon: a 60-page PDF of catalog cuts, a curb drawing and a wiring diagram. It goes to the engineer on Monday. Two weeks later it comes back "revise and resubmit" because the sound data and the economizer option were missing, both of which the specification asked for. The resubmittal is approved as noted, but the field still has the first drawing, purchasing is waiting for someone to say the order can be placed, and the equipment lead time has not moved.',
    'Nothing in that story needs better technical judgment. It needs better **construction submittal management**. That means knowing every required submittal from the start and getting complete packages. It means sending each one to the right reviewers with a clear due date, and keeping each revision traceable. And it means getting the current approved information to procurement and the field before the material is needed.',
    'This guide is for US general contractors, specialty contractors, project managers, project engineers, buyers and document controllers. It follows the submittal lifecycle from the specs to closeout. It shows where automation helps and where a qualified reviewer must decide. Questions about the documents themselves belong in an [RFI process](/blog/construction-rfi-management-automation), and changes to scope, price or time belong in [change order management](/blog/construction-change-order-automation). The worked example is fictional, and nothing here is legal or contract advice.',
  ],
  keyTakeaways: [
    'A submittal shows **how the contractor proposes to meet the requirements**. It is not an RFI, and it does not change the contract.',
    'Most submittal delays start before review: a **register with gaps**, an **incomplete package** or the **wrong reviewer**.',
    'Automation is strong at **extracting, checking, routing, reminding and distributing**. Approval stays with the reviewers the contract names.',
    'Every revision gets a **new number and a preserved history**. A resubmittal never silently overwrites the version that was reviewed.',
    'A recorded action is not the finish line. The submittal is done when the **current approved information has reached procurement and the field**, and the closeout record is filed.',
  ],
  sections: [
    {
      heading: 'What is construction submittal management?',
      blocks: [
        {
          type: 'p',
          text: 'In construction, a submittal is what a contractor sends for review to show how it will meet the project requirements. It can be shop drawings, product data, samples, test reports, certificates, maker’s instructions, operation and maintenance (O&M) data or closeout records. Construction submittal management is the process around it. It finds every required submittal, collects it, routes it for review and records the outcome. Then it gets the result to the people who buy, build and install. Submittals in construction follow the specifications: each technical section lists the submittals it requires.',
        },
        {
          type: 'p',
          text: 'The federal guide specification for submittals is UFGS 01 33 00. Its August 2026 edition is used by USACE, NAVFAC and AFCEC. It states the purpose plainly: "Each submittal is to be complete and in sufficient detail to allow ready determination of compliance with contract requirements" ([UFGS 01 33 00](' +
            UFGS +
            ')). Private projects write their own Division 01 procedures, but they solve the same problem.',
        },
      ],
      subsections: [
        {
          heading: 'Who prepares and who reviews submittals',
          blocks: [
            {
              type: 'list',
              items: [
                '**Preparers:** subcontractors, suppliers, fabricators and manufacturers assemble the package. The general contractor checks and stamps it before it goes to the design team; UFGS, for example, requires the contractor to review submittals "including those provided by a subcontractor" before sending them on.',
                '**Submittal manager:** usually a project engineer or document controller on the general contractor’s team. They maintain the register, check packages, assign reviewers, chase dates and record the final action.',
                '**Reviewers:** the architect, engineers of record, consultants, the owner’s representative and sometimes commissioning agents or authorities. The contract decides who has approval authority for each item.',
                '**Users of the result:** procurement, the trade foreman, the superintendent, quality control and later the owner’s facilities team at closeout.',
              ],
            },
            {
              type: 'p',
              text: 'The federal contract clause on specifications and drawings is clear about the contractor’s role. It must "review them for accuracy, completeness, and compliance with contract requirements and shall indicate its approval thereon," and drawings sent without that evidence "may be returned for resubmission" ([FAR 52.236-21](' +
                FAR_23621 +
                ')).',
            },
          ],
        },
        {
          heading: 'Common types of construction submittals',
          blocks: [
            {
              type: 'p',
              text: 'UFGS groups submittals into eleven submittal descriptions, SD-01 to SD-11. The labels are federal, but most commercial specifications ask for the same kinds of documents:',
            },
            {
              type: 'table',
              caption: 'Submittal types, using the UFGS submittal descriptions as a reference',
              head: ['Type', 'What it contains', 'Typical example'],
              rows: [
                ['Shop drawings (SD-02)', 'Drawings, diagrams and schedules "specifically prepared to illustrate some portion of the work"', 'Steel connection details, duct layouts, curtain wall anchors'],
                ['Product data (SD-03)', 'Catalog cuts, performance charts, dimensions and characteristics of materials or equipment', 'Rooftop unit cut sheets with capacities and options marked'],
                ['Samples (SD-04)', 'Physical samples of finish, color or texture', 'Brick, paint, ceiling tile, flooring'],
                ['Design data (SD-05)', 'Design calculations, mix designs and analyses', 'Concrete mix designs, delegated-design calculations'],
                ['Test reports (SD-06)', 'Signed reports of tests on materials, products or systems', 'Laboratory test reports, job-site test reports'],
                ['Certificates (SD-07)', 'Signed manufacturer statements that a product meets the specification', 'Manufacturer compliance certificates'],
                ['Manufacturer’s instructions and field reports (SD-08, SD-09)', 'Installation instructions; field and factory test documentation by the manufacturer', 'Membrane installation instructions; factory test reports'],
                ['O&M data (SD-10)', 'Operation and maintenance manuals, parts lists', 'Equipment O&M manuals'],
                ['Closeout submittals (SD-11)', 'Records needed to close out the contract', 'Record drawings, warranties, as-builts'],
              ],
            },
          ],
        },
        {
          heading: 'Submittal vs RFI vs change order',
          blocks: [
            {
              type: 'table',
              caption: 'Three records with different jobs',
              head: ['Record', 'Purpose', 'Who acts', 'Can it change the contract?'],
              rows: [
                ['Submittal', 'Shows how the contractor proposes to meet the requirements: shop drawings, product data, samples and other required documents', 'Design team or other approving authority reviews and records an action', 'No. A proposed deviation must be identified and handled under the contract'],
                ['RFI', 'Asks for clarification or interpretation of the contract documents', 'Architect, engineer or owner gives an official response', 'Not by itself. A response may show that a change is needed'],
                ['Change order', 'Formally changes scope, price, time or a combination', 'Owner, and the contractor where agreement is needed', 'Yes. That is its purpose'],
              ],
            },
            {
              type: 'p',
              text: 'Marc A. Sanchez of the law firm Frantz Ward makes the submittal point in an article published by NASBP: "Submittals are not contract documents and cannot alter the contract" ([NASBP](' +
                NASBP +
                ')). Change orders are different. The federal definition of a change order is "a written order, signed by the contracting officer, directing the contractor to make a change that the Changes clause authorizes the contracting officer to order without the contractor’s consent" ([FAR 2.101](' +
                FAR_2101 +
                ')). FAR 52.236-21 adds that when shop drawings show variations from the contract, the contractor must describe them "in writing, separate from the drawings," and an approved variation may need a contract modification ([FAR 52.236-21](' +
                FAR_23621 +
                ')). Private contracts use their own wording, so the project’s specifications decide the details.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Why manual submittal management creates delays',
      blocks: [
        {
          type: 'p',
          text: 'On most projects the trouble is not one hard review. It is hundreds of small handoffs managed in a spreadsheet, an inbox and a shared drive. The common failure points:',
        },
        {
          type: 'list',
          items: [
            '**Missing requirements.** The register is typed by hand from a spec book of several thousand pages, and a warranty, test report or closeout item is missed until someone asks for it.',
            '**Registers without sources.** An entry says "RTU product data" but not which section and paragraph asked for it, so nobody can check what is actually required.',
            '**Incomplete packages.** Required data, forms or the contractor’s review stamp are missing. The package goes out anyway and comes back weeks later.',
            '**Wrong specification references.** A package cites an old section number or mixes two sections, so the reviewer reviews against the wrong requirement.',
            '**Unclear reviewer assignments.** Nobody knows whether the structural engineer also needs to see the curb drawing, so either they never see it or everyone gets everything.',
            '**Long and unmeasured review cycles.** Due dates live in someone’s head, and nobody can say which reviews are late until a foreman asks.',
            '**Repeated resubmissions.** Comments are not tracked item by item, so the second submission fixes three comments and misses two.',
            '**Conflicting versions.** The approved PDF, the marked-up PDF and the resubmittal sit in different folders with similar names.',
            '**Late procurement decisions.** Submit dates are not tied to the date materials are needed on site, so long-lead equipment is approved too late to order.',
            '**Approved documents that never reach the field.** The office has the approved set; the trailer has the first submission.',
            '**Missing closeout records.** O&M manuals and warranties are chased at the end of the job instead of being collected when the equipment was approved.',
          ],
        },
        {
          type: 'p',
          text: 'The consequence is rarely one big failure. It is rework, idle crews, rush freight, unpaid materials and an owner handover that drags. UFGS is direct about the payment link on federal work: "Payment for materials incorporated in the work will not be made if required approvals have not been obtained" ([UFGS 01 33 00](' +
            UFGS +
            ')).',
        },
      ],
    },
    {
      heading: 'What is construction submittal management automation?',
      blocks: [
        {
          type: 'p',
          text: 'Submittal automation is a set of rules and connections that move each submittal through the steps your project already defines, check it at each step, and keep the record. It usually includes:',
        },
        {
          type: 'list',
          items: [
            '**A structured submittal register:** one row per required submittal, with a stable ID, the source specification section and paragraph, type, responsible contractor, reviewers and dates.',
            '**Specification extraction:** document processing that drafts register entries from the spec book, each linked to the paragraph it came from, for a person to confirm.',
            '**Document intake:** one channel for packages, with naming rules and the register ID on every file.',
            '**Completeness validation:** checks against the requirements the register lists, before a reviewer spends time on the package.',
            '**Workflow routing:** reviewers chosen from the project’s rules for each section and discipline, in sequence or in parallel.',
            '**Deadlines, notifications and escalation:** due dates from the contract’s review period, reminders and an overdue queue.',
            '**Revision tracking:** a new revision number for every resubmittal, with earlier versions preserved.',
            '**System integration:** the register, platform, document management, schedule and procurement systems share the same IDs and statuses.',
            '**Audit records and reporting:** who did what and when, plus dashboards of status, backlog and cycle time.',
          ],
        },
        {
          type: 'callout',
          title: 'Workflow automation is not technical review',
          text: 'Automation decides where a submittal goes next and whether it has what it needs. It does not decide whether a pump, a weld detail or a sealant meets the design intent. That judgment belongs to the reviewers with approval authority under the contract.',
        },
      ],
    },
    {
      heading: 'The complete construction submittal automation workflow',
      blocks: [
        {
          type: 'p',
          text: 'The workflow below runs from specification review to the closeout record. Each stage has a trigger, an automated part and a human part.',
        },
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: 'Construction submittal workflow in nine stages. 1. Specification review: AI drafts requirements with source references. 2. Submittal register: the submittal manager confirms IDs and need dates. 3. Contractor submission through one channel. 4. Completeness check by automation against the register. Incomplete packages go back with a list. 5. Reviewer routing by the project’s rules. 6. Technical review by qualified reviewers. 7. Revision: a new revision number, with history kept, then back to the completeness check. 8. Approval action recorded by the authorized reviewer. 9. Field and procurement: the current approved set is published and superseded versions are withdrawn. Closeout records are linked from approved items. Automation extracts, checks, routes, reminds and distributes. Approval stays with the authorized reviewers.',
          width: 1920,
          height: 2697,
          caption: 'The submittal process as a flowchart. Automation extracts, checks, routes and distributes; authorized reviewers decide.',
        },
        {
          type: 'table',
          caption: 'Construction submittal workflow: stage by stage',
          head: ['Stage', 'Trigger', 'Required information', 'Automated activity', 'Human responsibility', 'Result'],
          rows: [
            ['Specification review', 'Specifications issued for construction', 'Spec book, drawings, Division 01 procedures', 'Draft requirements with section and paragraph references', 'Confirm, correct and add missing items', 'Validated requirement list'],
            ['Register', 'Requirements confirmed', 'Responsible contractors, reviewers, schedule activities', 'Create IDs, calculate submit-by dates from need dates', 'Submittal manager approves the register', 'Controlled submittal register'],
            ['Contractor submission', 'Submit-by date approaches', 'Register ID, package contents, contractor review', 'Reminders; intake with naming checks', 'Subcontractor prepares; GC reviews and stamps', 'Package received'],
            ['Completeness check', 'Package received', 'Register requirements for that item', 'Check attachments, references, forms, revision, duplicates', 'Submittal manager confirms or returns', 'Complete package, or a list of missing items'],
            ['Reviewer routing', 'Package accepted', 'Project review rules, discipline, approving authority', 'Assign required and optional reviewers; set due dates', 'Submittal manager confirms the route', 'Review in progress'],
            ['Technical review', 'Review assigned', 'Package, specs, drawings, earlier comments', 'Reminders, escalation, comment collection; optional AI flags', 'Reviewers evaluate and comment', 'Review actions and comments'],
            ['Revision', '"Revise and resubmit" or similar action', 'Comments by item, previous revision', 'New revision number, comment checklist, comparison', 'Subcontractor revises; manager checks', 'Resubmittal, history preserved'],
            ['Approval action', 'Final reviewer action recorded', 'Reviewer actions, stamped documents', 'Record the action and the controlling version', 'Authorized reviewer decides; manager records', 'Closed with a recorded action'],
            ['Distribution and closeout', 'Action recorded', 'Distribution list, procurement and field users', 'Publish the current set, withdraw superseded files, track acknowledgment, link closeout items', 'Project manager decides what can proceed under the contract', 'Current information in use; closeout record'],
          ],
        },
      ],
    },
    {
      heading: 'Step-by-step submittal workflow automation',
      blocks: [
        {
          type: 'p',
          text: 'Here is each stage in more detail, with what to automate and what to keep with people.',
        },
      ],
      subsections: [
        {
          heading: 'Extract submittal requirements from project specifications',
          blocks: [
            {
              type: 'p',
              text: 'Document processing can read the spec book and draft a list of requirements. Each entry names the section, the type of submittal and the product or system. It also lists shop drawing and sample needs, test reports, certificates and maker’s data. Reviewers and deadlines are added only where the spec states them. Many platforms already do a first pass. Procore’s Submittal Builder "allows you to automatically create the submittal registry from the specification book," and its documentation asks users to review the Type and Description fields it fills in ([Procore](' +
                PROCORE_BUILDER +
                ')). Procore’s September 2026 product post describes the AI version the same way: "You review and refine a draft instead of building one from a blank page" ([Procore](' +
                PROCORE_2026 +
                ')).',
            },
            {
              type: 'p',
              text: 'Two rules keep extraction trustworthy. First, link every draft requirement to the section and paragraph it came from, so a reviewer can open the source in one click. Second, send anything uncertain to a person. That includes items buried in Division 01, links to other sections, "as specified elsewhere" wording and items shown only on drawings. Extraction tools have limits too. Procore’s builder, for example, needs vector PDFs. It looks for submittals "under a header that contains the English word, \'Submittals.\'" Read our guide to [measuring document extraction accuracy](/blog/document-extraction-accuracy) before trusting a percentage.',
            },
          ],
        },
        {
          heading: 'Generate and maintain the submittal register',
          blocks: [
            {
              type: 'p',
              text: 'The register (often called the submittal log) is the controlling list. Some teams use “register” for the planned list built from the specs and “log” for the working record; many keep one list for both. Each entry needs a unique ID, the spec section and paragraph, the type and the responsible subcontractor. It names the reviewers and who has approval authority. It holds the dates: when to submit, how long review takes, when approval is needed and when material is needed on site. It links to a schedule activity and keeps the current status and revision history.',
            },
            {
              type: 'p',
              text: 'UFGS shows why dates belong in the register. Its register fields include "Contractor Approval Needed By Date, and Contractor Material Needed By Date." It also notes that the list "may not be all-inclusive and additional submittals may be required" ([UFGS 01 33 00](' +
                UFGS +
                ')). Autodesk’s submittal items carry planning dates for the required date, the required approval date, the required on job site date and the lead time ([Autodesk](' +
                ADSK_PROCESS +
                ')). Work back from the on-site date, through lead time and review time, and you get the submit-by date. Procore’s Dynamic Submittal Plan does the same sum from linked schedule activities. It was in open beta as of Procore’s September 2026 post ([Procore](' +
                PROCORE_2026 +
                ')).',
            },
            {
              type: 'p',
              text: 'Specs change through addenda and bulletins. When they do, the workflow should find the register entries linked to the changed sections and put them in a review queue. A person decides whether each entry changes. The register should never be silently rewritten.',
            },
          ],
        },
        {
          heading: 'Collect contractor submittal packages',
          blocks: [
            {
              type: 'p',
              text: 'Give subcontractors and suppliers one structured channel: a platform upload, a portal or a monitored mailbox that creates a record. The package should name the register ID, the spec section, the products and where they go. It should point out any proposed deviations. And it should attach every document the register lists for that item. A construction submittal package groups the items for one section or system, so reviewers see related product data and shop drawings together.',
            },
            {
              type: 'p',
              text: 'Naming conventions make the rest of the workflow possible. UFGS asks each submittal to show the spec section and the submittal description number. A resubmission adds a numeric suffix: "submittal 18 would become 18.1" ([UFGS 01 33 00](' +
                UFGS +
                ')). A simple submittal numbering system combines the spec section, a sequence number and a revision suffix. Procore, for example, can number the first submittal in section 03-3000-Concrete as 03-3000-1 ([Procore](' +
                PROCORE_SETTINGS +
                ')). Packages that arrive by email can be logged automatically; our guide to [shared inbox automation](/blog/shared-inbox-automation) covers that pattern.',
            },
          ],
        },
        {
          heading: 'Validate package completeness',
          blocks: [
            {
              type: 'p',
              text: 'Before anyone reviews the content, check the package against the register entry. In effect, the register gives each package its own submittal checklist:',
            },
            {
              type: 'list',
              items: [
                'Missing attachments, for example sound data listed in the requirement but not in the package.',
                'Wrong or missing specification section.',
                'Missing product identifiers: model numbers, options, tags that match the schedule.',
                'Incomplete manufacturer information.',
                'Missing required forms, such as the transmittal or the contractor’s review stamp.',
                'Unreadable, password-protected or scanned-upside-down files.',
                'Duplicate submissions of the same item.',
                'A revision number that does not follow the previous one.',
              ],
            },
            {
              type: 'p',
              text: 'An incomplete package goes back with a specific list of what is missing, not a generic rejection. UFGS adds a related rule worth copying: when a submittal depends on items in "separate subsequent submittals, the submittal will be returned without review" ([UFGS 01 33 00](' +
                UFGS +
                ')). Submit related items together.',
            },
          ],
        },
        {
          heading: 'Route submittals to the correct reviewers',
          blocks: [
            {
              type: 'p',
              text: 'Routing rules come from the project, not a company default. Route by spec section, trade, project roles and the approving authority the contract names. Decide whether reviews run in sequence or in parallel. A mechanical equipment submittal might go to the mechanical engineer as required reviewer. The structural engineer reviews the curb loads, and the architect sees roof coordination. Some items need the owner or a commissioning agent; some are information-only.',
            },
            {
              type: 'p',
              text: 'Platforms support this structure in different ways. Autodesk lets a manager add "up to 30 required reviewers and 20 optional reviewers to each review step," with up to six steps ([Autodesk](' +
                ADSK_PROCESS +
                ')). Procore "waits until all required users in each step of a submittal’s workflow respond before shifting the Ball In Court to the next step" ([Procore](' +
                PROCORE_RESPOND +
                ')). Automation can suggest a route from the register; the submittal manager confirms it.',
            },
          ],
        },
        {
          heading: 'Track review deadlines and escalations',
          blocks: [
            {
              type: 'p',
              text: 'Log when each package arrives. Set the due date from the review period in your contract, and send reminders before it is due. Late items go to an overdue queue, grouped by reviewer and discipline, with a named person to escalate to. Allow delegation when a reviewer is away. Record time spent waiting on outside reviewers apart from your own.',
            },
            {
              type: 'p',
              text: 'There is no universal review period. Procore’s default for new submittals is 14 days and "respects which days are set as \'working days\' for the project" ([Procore](' +
                PROCORE_SETTINGS +
                ')), but that is a software default, not a rule. UFGS leaves the Contracting Officer review period as a bracketed value for each project and adds that "the review period for each resubmittal is the same as for the initial submittal" ([UFGS 01 33 00](' +
                UFGS +
                ')). Take the period from your own contract and configure it per project.',
            },
          ],
        },
        {
          heading: 'Compare revisions and manage resubmissions',
          blocks: [
            {
              type: 'p',
              text: 'A resubmittal gets a new revision number, a summary of what changed and a checklist of the comments it answers. The workflow compares it with the last version. It shows which comments are fixed and which are still open. Then it routes the item back to the reviewers who made them. Autodesk handles this with "Create new revision," which creates a new version of the submittal item ([Autodesk](' +
                ADSK_PROCESS +
                ')).',
            },
            {
              type: 'p',
              text: 'Never let a revised document silently replace the one that was reviewed. The earlier file, the comments on it and the action taken are evidence of what was reviewed and when. Keep every version, mark the older ones superseded and make the current one obvious. Know how your tools store markups. In Autodesk Build, annotating an attachment "creates a copy of the attachment and flattens the PDF" ([Autodesk](' +
                ADSK_ATTACH +
                ')), so the original and the marked-up copy are separate files.',
            },
          ],
        },
        {
          heading: 'Record review outcomes and approvals',
          blocks: [
            {
              type: 'p',
              text: 'Response categories differ by project and platform. Common ones are approved, approved as noted, revise and resubmit, rejected and for record only. The last is also called for information only or receipt acknowledged. The specs set what each one allows. In UFGS, "approved as noted" allows work to go ahead "provided that the Contractor takes no exception to the corrections." "Revise and resubmit" means "Do not proceed with work for this item until the resubmittal is approved" ([UFGS 01 33 00](' +
                UFGS +
                ')). Procore lets companies create custom responses, so the list on your projects may differ ([Procore](' +
                PROCORE_SETTINGS +
                ')).',
            },
            {
              type: 'p',
              text: 'Map each response to a register status and a next step. That way "approved as noted" does not look the same as "approved" on a dashboard. Only an authorized reviewer records a technical action, usually with a submittal review stamp that shows the action, the reviewer and the date. Approval has limits too. UFGS says it "is not to be construed as a complete check." It adds: "Approval of a separate material, product, or component does not imply approval of the assembly in which the item functions." Can you buy, build or install once a submittal is approved? The contract, the project procedures and the exact action recorded decide that, not the status color.',
            },
          ],
        },
        {
          heading: 'Distribute approved information to the field',
          blocks: [
            {
              type: 'p',
              text: 'Once an action is recorded, publish the controlling version to the people who use it. That means procurement, the trade foreman, the superintendent and quality control. Pull superseded files from the field set or mark them clearly. Make the current revision easy to open on a phone or tablet. Track acknowledgment where the item matters, such as long-lead equipment or life-safety systems. In Autodesk Build, "Close and distribute" sends the submittal information to the people involved ([Autodesk](' +
                ADSK_PROCESS +
                ')).',
            },
            {
              type: 'p',
              text: 'Procurement release should be a person’s decision based on the recorded action. Automation can tell the buyer that an item is approved as noted and attach the notes; the project manager decides whether the order goes out.',
            },
          ],
        },
        {
          heading: 'Complete closeout documentation',
          blocks: [
            {
              type: 'p',
              text: 'Closeout submittals are easier when they start at approval. Link each approved product to the closeout records the spec asks for. These include warranties, O&M manuals, certificates, test and startup reports, attic stock and record drawings. The register then shows what is still missing at any point, not only in the last month. UFGS treats closeout submittals as their own category, SD-11. It also asks that sustainability reporting submittals be scheduled "throughout the course of construction as provided; do not wait until closeout" ([UFGS 01 33 00](' +
                UFGS +
                ')). The rest of handover, from punch lists to the owner package, is covered in our guide to [construction project closeout from open documents to owner handover](/blog/construction-project-closeout-automation).',
            },
          ],
        },
      ],
    },
    {
      heading: 'Where AI can improve construction submittal management',
      blocks: [
        {
          type: 'p',
          text: 'AI is useful where the work is reading and comparing large documents. Each use below has an input, an output and a person who checks it.',
        },
        {
          type: 'table',
          caption: 'AI use cases in the submittal workflow, with the human check for each',
          head: ['Use case', 'Input', 'AI-assisted activity', 'Output', 'Validation and human responsibility'],
          rows: [
            ['Requirement extraction', 'Specification book', 'Find submittal requirements and their paragraphs', 'Draft requirement list with source links', 'Submittal manager confirms every entry; uncertain items reviewed'],
            ['Draft register entries', 'Confirmed requirements, schedule', 'Propose type, responsible contractor, reviewers, dates', 'Draft register rows', 'Submittal manager approves the register'],
            ['Document classification', 'Package attachments', 'Label files as product data, shop drawing, certificate', 'Classified package', 'Spot check; low-confidence files reviewed'],
            ['Missing components', 'Package and register entry', 'Compare contents with the requirement list', 'List of possibly missing items', 'Manager confirms before returning the package'],
            ['Revision comparison', 'Previous and current revision', 'Highlight changed pages and values', 'Change summary', 'Reviewer checks the summary against the documents'],
            ['Comment summaries', 'Reviewer comments, markups', 'Group comments by item and status', 'Open and closed comment list', 'Manager confirms before sending to the subcontractor'],
            ['Possible deviations', 'Package, specification, drawings', 'Flag values that appear to differ from stated requirements', 'Discrepancy flags with sources', 'Reviewer decides whether any flag is a real nonconformance'],
            ['Specification references', 'Question or package', 'Find related sections and paragraphs', 'Linked references', 'Reviewer confirms relevance'],
            ['Draft review summary', 'Flags, comments, package', 'Draft a summary for the reviewer', 'Draft text', 'Reviewer edits and decides; never sent unreviewed'],
          ],
        },
        {
          type: 'p',
          text: 'The vendors building these tools draw the same line. Procore says of its Submittal Review Agent: "A person stays the decision-maker; the agent does the reading" ([Procore](' +
            PROCORE_2026 +
            ')).',
        },
      ],
      subsections: [
        {
          heading: 'Strict technical and approval boundaries',
          blocks: [
            {
              type: 'p',
              text: 'AI must not, on its own:',
            },
            {
              type: 'list',
              items: [
                'Approve a product, material or piece of equipment.',
                'Certify code compliance.',
                'Authorize a substitution.',
                'Treat its reading of a contract requirement as a final interpretation.',
                'Approve engineering or architectural design.',
                'Publish a technical decision nobody has verified.',
                'Mark a submittal approved without the required reviewer’s action.',
              ],
            },
            {
              type: 'p',
              text: 'A machine-made discrepancy flag is a question, not a finding. "The sound power level in the cut sheet appears higher than the schedule" may be a real nonconformance. It may also be a different test standard or a misread table. Only the reviewer can confirm it. So every flag needs its source references. Revision control matters, because a flag against the wrong revision is worse than none. Low-confidence results go to a person. And every AI step should be watched after go-live; see [monitoring AI automations in production](/blog/ai-automation-monitoring).',
            },
          ],
        },
      ],
    },
    {
      heading: 'Integrating submittal automation with construction systems',
      blocks: [
        {
          type: 'p',
          text: 'Submittal data touches several systems. Decide which one owns each piece of data before connecting anything.',
        },
        {
          type: 'table',
          caption: 'Systems a submittal workflow usually connects',
          head: ['System', 'What it holds', 'What the workflow exchanges'],
          rows: [
            ['Construction project management platform', 'Submittal items, workflows, responses', 'Create items, read status and actions, attach files'],
            ['Document management', 'Specifications, drawings, approved sets', 'Current revisions, superseded flags, published sets'],
            ['Specification repository', 'Spec book and addenda', 'Section text for extraction; change notices'],
            ['ERP and procurement', 'Purchase orders, vendors, lead times', 'Approval status for release decisions; expected delivery'],
            ['Scheduling software', 'Activities and dates', 'Need-by dates for submit-by calculations; slips'],
            ['Email and collaboration', 'Packages, notices, questions', 'Intake into records; notifications'],
            ['Mobile field apps', 'Field sets, checklists', 'Current approved documents; acknowledgments'],
            ['Reporting and analytics', 'Dashboards', 'Status, cycle times, backlog by discipline'],
          ],
        },
        {
          type: 'p',
          text: 'Check what each platform’s API actually supports. Autodesk’s Submittals API lets you create, update and read submittal items and their revisions. Its field guide also lists limits. There is no "Batch create and batch update (including importing)" and no "Retrieving item activities" ([Autodesk Platform Services](' +
            APS_GUIDE +
            ')). Each item carries a revision number and a "requiredOnJobDate." Its lead time is "the duration (in days) from the approval of the submittal to delivery of materials or products to the construction site." It also lists the "permittedActions" open to the user ([Autodesk Platform Services](' +
            APS_ITEM +
            ')). Limits like these decide where your audit history lives and how an integration has to behave.',
        },
      ],
      subsections: [
        {
          heading: 'Integration controls',
          blocks: [
            {
              type: 'list',
              items: [
                '**Stable IDs:** the same project ID and submittal ID in every system, and the platform’s own item ID stored on every record.',
                '**Specification mapping:** one agreed section numbering, so "23 74 00" and "237400" are not two sections.',
                '**Document version IDs:** link by document ID and revision, not by file name.',
                '**Status synchronization:** one system of record for status; others read it.',
                '**Reviewer identity mapping:** the same person is the same user everywhere, with the right role.',
                '**Permissions:** the integration acts only within what the platform allows for that user.',
                '**Duplicate prevention:** an idempotency key on every create, so a retry does not make a second submittal.',
                '**Failure handling and retries:** retry safely, then alert a named person when a sync keeps failing.',
                '**Audit logging:** every automated action logged with time, source and result.',
                '**Ownership:** written down for each field, so two systems never overwrite each other.',
              ],
            },
            {
              type: 'p',
              text: 'Compare the register with the platform and the buying system on a schedule to catch drift early. See [data reconciliation between systems](/blog/data-reconciliation-between-systems) and [automated data quality monitoring](/blog/automated-data-quality-monitoring) for the methods.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Manual submittal tracking vs automated submittal management',
      blocks: [
        {
          type: 'table',
          caption: 'Manual tracking compared with an automated, human-reviewed workflow',
          head: ['Area', 'Manual tracking', 'Automated workflow'],
          rows: [
            ['Register creation', 'Typed from the spec book, section by section', 'Drafted from the specs with source links; confirmed by a person'],
            ['Requirement extraction', 'Depends on who reads which section', 'Every section read; uncertain items sent for review'],
            ['Package completeness', 'Noticed by the reviewer, weeks later', 'Checked at intake against the register entry'],
            ['Reviewer assignment', 'From memory or habit', 'Suggested from project rules; confirmed by the manager'],
            ['Deadline monitoring', 'Spreadsheet columns and calendar reminders', 'Due dates from the contract, reminders and an overdue queue'],
            ['Revision handling', 'Files renamed "final_v3"', 'Numbered revisions, comment checklists, history kept'],
            ['Approval records', 'Stamped PDFs in folders', 'Recorded action, reviewer and time on the item'],
            ['Field distribution', 'Emailed when someone remembers', 'Current set published, superseded files withdrawn, acknowledgment tracked'],
            ['Reporting', 'Built by hand before meetings', 'Live status, cycle time and backlog'],
            ['Closeout documentation', 'Chased at the end', 'Linked to approved items as they close'],
          ],
        },
        {
          type: 'p',
          text: 'Automation does not remove review. It removes retyping, chasing and searching, so reviewers spend their time on the technical content.',
        },
      ],
    },
    {
      heading: 'Metrics to measure submittal workflow performance',
      blocks: [
        {
          type: 'p',
          text: 'Define each measure before you compare projects or vendors. A cycle time that starts when the package is received is not the same as one that starts when it is sent for review.',
        },
        {
          type: 'table',
          caption: 'Submittal workflow metrics and how to define them',
          head: ['Metric', 'Definition', 'Why it matters'],
          rows: [
            ['Requirements captured', 'Confirmed register entries ÷ requirements found in a later audit of the specs', 'Shows how complete the register really is'],
            ['First-submission completeness', 'Packages accepted at intake on first submission ÷ packages received', 'Measures package quality from subcontractors'],
            ['Review cycle time (average and median)', 'Working days from sent-for-review to recorded action', 'The median resists one very slow item'],
            ['Overdue percentage', 'Open reviews past due ÷ open reviews', 'Shows where escalation is needed'],
            ['Backlog by discipline', 'Open submittals grouped by discipline and reviewer', 'Finds bottlenecks'],
            ['Resubmission frequency', 'Items with at least one resubmittal ÷ items with a recorded action', 'Points to unclear requirements or weak packages'],
            ['Average revision cycles', 'Revisions per item until final action', 'Shows how many loops an item takes'],
            ['Approval to field distribution', 'Time from recorded action to the current set being published and acknowledged', 'Measures the last mile'],
            ['Submittals at risk to procurement', 'Items whose projected approval date is after the date approval is needed', 'Connects review to the schedule'],
            ['Closeout completeness', 'Closeout records received ÷ closeout records required', 'Shows handover readiness'],
          ],
        },
        {
          type: 'p',
          text: 'Measure a baseline on current projects for at least a few weeks before you claim any gain. Use the same definitions before and after. Project size, contract type and the design team’s workload all move these numbers, so compare like with like. Our guide on [automating business reporting](/blog/how-to-automate-business-reporting) shows how to turn these into a regular report.',
        },
      ],
    },
    {
      heading: 'Common mistakes when automating construction submittals',
      blocks: [
        {
          type: 'list',
          items: [
            '**Treating AI extraction as the final reading of the specification.** It is a draft for a person to confirm.',
            '**Generating a register without source references.** Nobody can check an entry that does not point to its paragraph.',
            '**Using one review route for every project.** Approving authorities and review periods change with the contract.',
            '**Ignoring subcontractor requirements.** If the subcontract and the package format do not match the register, intake fails.',
            '**Losing revision history.** Overwriting a reviewed file destroys the record of what was approved.',
            '**Leaving outdated documents active.** Superseded drawings in the field set are how wrong equipment gets installed.',
            '**Treating every response as the same.** "Approved as noted" and "for record only" do not allow the same next step.',
            '**Ignoring procurement and schedule dependencies.** Submit-by dates without need dates are guesses.',
            '**Sending too many notifications.** If everyone gets every update, nobody reads them.',
            '**Not testing exceptions.** Test returned packages, rejected items, voided submittals, reviewer changes and sync failures, not only the happy path.',
            '**Automating decisions that need professional judgment.** Approval stays with the authorized reviewer.',
          ],
        },
      ],
    },
    {
      heading: 'How to implement construction submittal automation',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Review the current submittal process.** Map how submittals move today on one or two recent projects, including the workarounds. Our guide on [how to automate a business process](/blog/how-to-automate-a-business-process) covers the mapping method.',
            '**Identify project requirements and document sources.** Division 01 procedures, review periods, approving authorities, the systems that hold specs, drawings, schedules and purchase orders.',
            '**Define register fields and unique identifiers.** Agree the ID format, revision suffix, statuses and date fields before building anything.',
            '**Establish reviewer roles and approval rules.** Required and optional reviewers by section, sequential or parallel steps, escalation contacts and what each response allows.',
            '**Configure document intake and validation.** One channel, naming rules, completeness checks and clear return messages.',
            '**Build specification and project-system integrations.** Platform, document management, schedule and procurement, with the controls above.',
            '**Define revision and resubmission controls.** Numbering, comment checklists, superseded handling and what happens to the previous version.',
            '**Test normal and exception workflows.** Use real, anonymized packages, including incomplete and rejected ones.',
            '**Pilot on one suitable project.** Pick one with an active submittal phase and a willing project team; run it alongside the old method at first.',
            '**Measure results and improve.** Compare the pilot with the baseline metrics, fix the rules and expand one project at a time.',
          ],
        },
      ],
      subsections: [
        {
          heading: 'Illustrative example: a rooftop unit submittal on a school addition',
          blocks: [
            {
              type: 'p',
              text: 'This example is fictional. Cedar Point Builders, Ironline Mechanical, Kessler Engineering and the Northgate Middle School addition are invented names, the section number follows a fictional project manual, and nothing here describes a Clickmasters client project.',
            },
            {
              type: 'figure',
              src: `${IMG}/example-1920.webp`,
              srcSet: srcSet('example'),
              alt: 'Illustrative submittal 23 74 00-1 for three packaged rooftop units on a fictional school addition. Six requirements are extracted and confirmed. The register works back from a week-30 on-site date and a 16-week lead time to a week-8 submit date. The subcontractor uploads the package. The completeness check finds sound data and a factory test report missing, and the package goes back with a list. The complete package goes to the mechanical and structural engineers. The engineer returns revise and resubmit, because the economizer option is missing. Revision 23 74 00-1.1 adds it, and the first version is kept. The engineer records approved as noted. The project manager releases the order, and the current set goes to procurement and the field. Warranty and O&M manuals stay open for closeout.',
              width: 1920,
              height: 2456,
              caption: 'Illustrative example. One submittal, two versions, one recorded action, and the current version in use.',
            },
            {
              type: 'table',
              caption: 'Submittal 23 74 00-1: rooftop units RTU-1 to RTU-3 (fictional)',
              head: ['Stage', 'What happens', 'Who', 'Result'],
              rows: [
                ['Extraction', 'Requirements found in the rooftop unit section: product data, curb shop drawings, sound data, factory test report, warranty, O&M manuals, each linked to its paragraph', 'AI draft; Cedar Point project engineer confirms', 'Six requirements confirmed'],
                ['Register', 'ID 23 74 00-1; Ironline Mechanical responsible; Kessler Engineering approving reviewer; required on site in week 30, 16-week lead time, so approval needed by week 12', 'Workflow; project engineer approves the register', 'Submit-by date set in week 8'],
                ['Submission', 'Package uploaded through the portal with register ID and RTU tags', 'Ironline Mechanical; Cedar Point stamps', 'Package received in week 8'],
                ['Completeness', 'Sound data and factory test report missing', 'Workflow flags; project engineer confirms', 'Returned the same day with a list of two items'],
                ['Routing', 'Complete package sent to the mechanical engineer (required) and the structural engineer for curb loads (required); architect copied for roof coordination', 'Workflow suggests; project engineer confirms', 'Review due in the contract’s review period'],
                ['Review', 'Economizer option required by the specification is not shown', 'Kessler Engineering', 'Revise and resubmit, one comment open'],
                ['Revision', '23 74 00-1.1 adds the economizer option; change summary and comment checklist attached; first submission kept and marked superseded', 'Ironline Mechanical; workflow compares revisions', 'Resubmittal routed to the same reviewers'],
                ['Action', 'Approved as noted: confirm the low-ambient kit with the order', 'Kessler Engineering', 'Action recorded on 23 74 00-1.1'],
                ['Distribution', 'Project manager confirms the action allows ordering under the contract; current set sent to procurement and the field; acknowledgment from the foreman', 'Cedar Point project manager; workflow distributes', 'Order released by the project manager; field set current'],
                ['Closeout', 'Warranty and O&M manuals linked as open closeout items', 'Workflow', 'Tracked until received'],
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'How Clickmasters can help with construction submittal workflow automation',
      blocks: [
        {
          type: 'p',
          text: 'Clickmasters builds workflow automation around the systems you already use. We are not a construction software vendor, we do not sell a submittal product, and we do not review or approve submittals. Founded in 2022, we have delivered 1,000+ projects across many kinds of automation; that figure is not specific to construction.',
        },
        {
          type: 'list',
          items: [
            '**[AI workflow automation](/services/ai-workflow-automation).** Draft registers from specifications with source links, package intake and completeness checks, routing suggestions, reminders and escalation, revision comparison and comment checklists, with a person approving each controlled step.',
            '**[Data and integration](/services/data-and-integration).** Keeping specifications, the submittal platform, document management, schedule, procurement and reporting on the same IDs, revisions and statuses, with duplicate prevention, retries and failure alerts. We connect around your existing systems; we do not implement or migrate them.',
            '**[Business process automation](/services/business-process-automation).** Agreeing the process first: register fields, reviewer roles and approving authorities, review periods, response categories and what each allows, escalation and the audit trail, so there is one agreed version to automate.',
          ],
        },
        {
          type: 'p',
          text: 'If submittals on your projects stall between the spec book, the subcontractor and the design team, start with a [free automation audit](/free-automation-audit). Bring a recent submittal log and a few packages, and we will map where they stall and which steps can be automated safely.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is a submittal in construction?',
      answer:
        'In construction, a submittal is what a contractor sends for review to show how it will meet the project requirements. Examples are shop drawings, product data, samples, test reports, certificates, O&M data and closeout records. Reviewers check it against the contract documents and record an action.',
    },
    {
      question: 'What are the most common types of construction submittals?',
      answer:
        'Shop drawings, product data, samples, design data, test reports, certificates, manufacturer instructions and field reports, operation and maintenance data, and closeout submittals such as warranties and record drawings. A shop drawing is one type of submittal, not a separate process.',
    },
    {
      question: 'What is a construction submittal register?',
      answer:
        'It is the controlling list of every submittal the project needs, usually built from the specs. Each entry has an ID, the source spec section, type and responsible contractor. It also holds the reviewers, required dates, status and revision history. Many teams call it the submittal log.',
    },
    {
      question: 'How does the construction submittal approval process work?',
      answer:
        'The subcontractor prepares the package and the general contractor checks and stamps it. The submittal manager routes it to the reviewers named for that item. They record an action, such as approved, approved as noted or revise and resubmit. The result goes back to the contractor, procurement and the field. The project specs define the steps and what each action allows.',
    },
    {
      question: 'What does approved as noted mean on a submittal?',
      answer:
        'It usually means the work can go ahead as long as the contractor follows the reviewer’s notes and takes no exception to them. Revise and resubmit means the item must be corrected and approved before that work proceeds. The project specifications define the exact meaning on each job.',
    },
    {
      question: 'Who manages the submittal process?',
      answer:
        'Usually the general contractor’s submittal manager, often a project engineer or document controller. They build and maintain the register, check packages, route them to reviewers, chase dates and record the final action. The reviewers named in the contract decide on approval.',
    },
    {
      question: 'What is the difference between a submittal and a transmittal?',
      answer:
        'The submittal is the content under review: drawings, product data, samples or other documents. The transmittal is the cover form sent with it, which identifies each item, the specification paragraph and drawing sheet it relates to, and the action the reviewer records.',
    },
    {
      question: 'How can construction companies automate submittal tracking?',
      answer:
        'Build the register from the specs, with source references. Take packages through one channel and check them at intake. Route by project rules. Set due dates from the contract review period and material need dates. Send reminders and escalate late items. Number every revision, and publish the current approved set automatically.',
    },
    {
      question: 'Can AI create a submittal register from project specifications?',
      answer:
        'AI can draft one. Several platforms read the spec book and propose register entries. A person must confirm each entry, check items the tool was unsure about, and add requirements found in Division 01, on drawings or by cross-reference.',
    },
    {
      question: 'How can teams check submittal packages for missing documents?',
      answer:
        'Compare each package with its register entry. Check the attachments, spec section, product IDs, maker’s data, forms, file quality, duplicates and revision number. Return an incomplete package with a list of exactly what is missing.',
    },
    {
      question: 'How should construction teams manage revised submittals?',
      answer:
        'Give each resubmittal a new revision number. Attach a change summary and a checklist of the comments it answers. Route it back to the original reviewers. Keep every earlier version and its comments, and mark superseded files clearly so nobody uses them by mistake.',
    },
    {
      question: 'How do submittals affect procurement and construction schedules?',
      answer:
        'Long-lead materials often cannot be ordered or built until the required action is recorded. Late approvals become late deliveries. Work back from the date material is needed on site, through lead time and review time. That gives the date each submittal must be sent. The contract and the recorded action decide what can proceed.',
    },
    {
      question: 'What is the difference between an RFI and a submittal?',
      answer:
        'An RFI asks the design team to clarify or interpret the contract documents. A submittal shows how the contractor proposes to meet those documents, with drawings, product data or samples, for review and a recorded action.',
    },
    {
      question: 'Can submittal automation integrate with construction management software?',
      answer:
        'Often, yes. Many construction platforms offer APIs for submittal items, revisions and files, though each has limits. An integration should keep the platform’s item ID and respect its permissions. It should prevent duplicates, retry safely and alert a person when a sync fails.',
    },
    {
      question: 'Can AI approve construction materials?',
      answer:
        'No. AI can pull out requirements, find missing documents, compare revisions and flag possible deviations. Approval of materials, equipment, substitutions and designs stays with the reviewers who hold that authority under the contract.',
    },
  ],
  related: [
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/blog/construction-rfi-management-automation', label: 'Construction RFI management automation' },
    { href: '/blog/contract-obligation-tracking', label: 'Contract obligation tracking' },
    { href: '/free-automation-audit', label: 'Free automation audit' },
  ],
  sources: [
    { label: 'UFGS 01 33 00 Submittal Procedures, August 2026 (USACE / NAVFAC / AFCEC, via WBDG, PDF)', url: UFGS, checked: '2026-12-28' },
    { label: 'FAR 52.236-21 Specifications and Drawings for Construction (acquisition.gov)', url: FAR_23621, checked: '2026-12-28' },
    { label: 'FAR 2.101 Definitions: change order (acquisition.gov)', url: FAR_2101, checked: '2026-12-28' },
    { label: 'NASBP: Submittals, shop drawings and RFIs, oh my! (Marc A. Sanchez, Frantz Ward LLP)', url: NASBP, checked: '2026-12-28' },
    { label: 'Procore support: Submittal Builder, generate submittals from specifications', url: PROCORE_BUILDER, checked: '2026-12-28' },
    { label: 'Procore support: Configure settings, Submittals tool', url: PROCORE_SETTINGS, checked: '2026-12-28' },
    { label: 'Procore support: Respond to a submittal as an approver', url: PROCORE_RESPOND, checked: '2026-12-28' },
    { label: 'Procore: What’s new in Submittals (September 2026)', url: PROCORE_2026, checked: '2026-12-28' },
    { label: 'Autodesk help: Process submittal items', url: ADSK_PROCESS, checked: '2026-12-28' },
    { label: 'Autodesk help: Submittal attachments', url: ADSK_ATTACH, checked: '2026-12-28' },
    { label: 'Autodesk Platform Services: Submittals API field guide', url: APS_GUIDE, checked: '2026-12-28' },
    { label: 'Autodesk Platform Services: GET submittals items/:itemId', url: APS_ITEM, checked: '2026-12-28' },
  ],
};
