// content/blog/disaster-recovery-exercise-coordination-automation.ts
// Research, keyword map, competitor notes, overlap check and sources:
// content/seo-content/blog-disaster-recovery-exercise-coordination-automation-seo/README.md
// Images: hand-written SVG in public/images/blog/disaster-recovery-exercise-coordination-automation/. No ogImage yet, so the site's
// default share image is used; scripts/content-images/pages/blog-disaster-recovery-exercise-coordination-automation.mjs renders og.webp.
// Primary keyword: "disaster recovery exercise" (Google US autocomplete, with scenarios, template, report, types and plan variants).
// "disaster recovery exercise automation" returns nothing there. No volume, difficulty or CPC was available; none is stated.
// Angle: running the exercise as a managed process, from inventory to verified fixes. Not a recovery how-to or a software comparison.
// Boundary: /blog/automated-backup-failure-management owns backup jobs and restore tests.
// Scenario companies, times and findings are fictional and labeled. No links in FAQ answers.
import type { BlogArticle } from './types';

const NIST_CP4 = 'https://csf.tools/reference/nist-sp-800-53/r5/cp/cp-4/';
const NIST_34 = 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf';
const NIST_84 = 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-84.pdf';
const NIST_TTX = 'https://csrc.nist.gov/glossary/term/tabletop_exercise';
const NIST_RTO = 'https://csrc.nist.gov/glossary/term/recovery_time_objective';
const NIST_RPO = 'https://csrc.nist.gov/glossary/term/recovery_point_objective';
const CISA_SC = 'https://www.cisa.gov/sites/default/files/c3vp/crr_resources_guides/CRR_Resource_Guide-SC.pdf';
const CCCS = 'https://www.cyber.gc.ca/en/guidance/cyber-security-privacy-risk-management/itsp10033/contingency-planning';
const FEMA = 'https://www.fema.gov/sites/default/files/2020-04/Homeland-Security-Exercise-and-Evaluation-Program-Doctrine-2020-Revision-2-2-25.pdf';
const USENIX = 'https://www.usenix.org/publications/loginonline/running-disaster-recovery-plan-tabletop-exercises';
const META = 'https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/';
const HIPAA = 'https://www.law.cornell.edu/cfr/text/45/164.308';
const AWS_DRS = 'https://docs.aws.amazon.com/drs/latest/userguide/recovery-plans-executing.html';
const AZ_ASR = 'https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-test-failover-to-azure';
const GRAPH = 'https://learn.microsoft.com/en-us/graph/api/calendar-getschedule?view=graph-rest-1.0';
const GCAL = 'https://developers.google.com/workspace/calendar/api/v3/reference/freebusy/query';

const IMG = '/images/blog/disaster-recovery-exercise-coordination-automation';

export const disasterRecoveryExerciseCoordinationAutomation: BlogArticle = {
  slug: 'disaster-recovery-exercise-coordination-automation',
  title: 'Disaster Recovery Exercise Automation Guide | Clickmasters',
  metaDescription:
    'Disaster recovery exercise automation keeps schedules, roles, evidence and fixes connected. A 12-stage workflow, with examples, KPIs and a checklist.',
  keywords:
    'disaster recovery exercise, disaster recovery exercise automation, disaster recovery testing, disaster recovery tabletop exercise, disaster recovery exercise types, disaster recovery exercise scenarios, disaster recovery testing checklist, disaster recovery test report, business continuity exercise, RTO and RPO testing',
  banner: {
    src: `${IMG}/banner.svg`,
    alt: 'A recovery plan that looks complete on paper, the gaps an exercise finds in it, and a record with a retest still open',
    width: 1280,
    height: 420,
  },
  h1: 'Disaster Recovery Exercise Automation: From Schedule to Verified Fixes',
  excerpt:
    'A recovery plan and good backups do not show that people, systems and suppliers can recover together. A 12-stage workflow for planning exercises, capturing proof and making sure the findings get fixed.',
  category: 'Business Process Automation',
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
  readMinutes: 22,
  intro: [
    'The recovery plan is approved and last night’s backups succeeded. Then the exercise starts. The first contact on the list left in May. The runbook sits on the system that is supposed to be down. Two managers each believe the other one can authorize the failover.',
    'None of these problems shows up in a backup report. They appear only when people try to use the plan, which is the purpose of a **disaster recovery exercise**. Yet many exercises are run with a calendar invitation and a document, and their findings fade soon afterward.',
    'This guide treats the exercise as a managed workflow: what to schedule, who decides, what counts as proof and how a finding gets closed. Automation can make that process repeatable and easy to audit. It cannot make you ready. Only the exercise itself can test that.',
  ],
  keyTakeaways: [
    '**An exercise tests coordination.** A restore test shows that data comes back. An exercise shows whether people, systems and suppliers can recover a service together.',
    '**Write the pass criteria first.** An objective without a measure always looks successful.',
    '**Let missing prerequisites stop the exercise.** Postponing is a valid result.',
    '**A ticked step is not proof.** Record the evidence, or mark the step unproven.',
    '**Close findings after a check, not after a promise.** Someone other than the owner reviews the proof.',
    '**Automate coordination first.** Keep failover, shutdown and risk decisions with named people.',
  ],
  sections: [
    {
      heading: 'What is a disaster recovery exercise?',
      blocks: [
        {
          type: 'p',
          text: `A disaster recovery exercise is a planned event in which the people responsible for recovery work through a disruption, by discussion or by doing it, to find out whether the plan works. CISA’s service continuity guide prefers the word "exercise" because "test" carries a "pass/fail connotation" ([CISA](${CISA_SC})). Exercises differ mainly in how much is real:`,
        },
        {
          type: 'table',
          caption: 'Disaster recovery exercise types, from lowest to highest operational risk',
          head: ['Type', 'What happens', 'What it can show', 'Risk to operations'],
          rows: [
            ['Plan review', 'Owners read the plan and correct it', 'Contacts, systems and steps are current', 'None'],
            ['Checklist or walkthrough', 'The team goes through the steps in order', 'Steps are complete, in order and understood', 'None'],
            ['Tabletop exercise', 'A facilitator presents a scenario and the team talks through its response', 'Roles, decisions and communication', 'Very low'],
            ['Technical simulation', 'Procedures run in an isolated environment', 'The procedure works, and roughly how long it takes', 'Low, if isolation is real'],
            ['Partial recovery test', 'One component or service is actually recovered', 'Measured recovery of that part', 'Moderate'],
            ['Full recovery test', 'The whole service moves to its recovery setup, and back', 'Measured recovery under real conditions', 'High'],
            ['Integrated exercise', 'Several teams, plans or suppliers take part together', 'Handoffs and shared dependencies', 'Depends on what is made real'],
          ],
        },
        {
          type: 'p',
          text: `NIST calls the tabletop "a discussion-based exercise" led by a facilitator ([NIST glossary](${NIST_TTX})). It is a good first step, but it produces opinions about recovery time, not measurements. Do not begin with a full interruption. Each level should fix the cheap problems before the next one puts a live service at risk.`,
        },
      ],
      subsections: [
        {
          heading: 'How this differs from backup and restore testing',
          blocks: [
            {
              type: 'p',
              text: 'A restore test asks whether the data is usable. An exercise asks whether the right people can be reached, decide, find the instructions, rebuild the dependencies and hand a working service back to the business. You need both. Our guide to [backup failure management and restore testing](/blog/automated-backup-failure-management) covers the first question. This one covers the second.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Why disaster recovery exercises are hard to manage',
      blocks: [
        {
          type: 'p',
          text: `In 2024, an infrastructure team at the University of Michigan ran tabletop exercises on its own recovery plans and published the results. Most plans assumed natural disasters. Most services had no current build guide. Some participants felt that shared services such as power, networking and authentication were "too obvious to list," but the team added them to the plans ([USENIX](${USENIX})). Capable teams have these gaps, because plans are written separately and systems keep changing.`,
        },
        {
          type: 'p',
          text: 'The coordination around an exercise adds its own problems:',
        },
        {
          type: 'list',
          items: [
            '**Scattered records.** Plans, contacts and past results sit in different folders, with no reliable view across systems.',
            '**No clear owner.** Everyone supports the exercise, and nobody has the job of making it happen.',
            '**Calendars.** One absent specialist moves the date, and the new date never arrives.',
            '**Unclear priorities and authority.** Two teams both expect to be recovered first.',
            '**Uneven evidence.** One team saves logs. Another writes "went well."',
            '**Findings without deadlines.** The same gap returns in the next exercise.',
          ],
        },
        {
          type: 'p',
          text: 'A spreadsheet can handle a few systems and one coordinator. It struggles once several sites, suppliers and business units are involved, because it does not chase a missing reply, notice that an owner has left, or stop someone from typing "closed."',
        },
      ],
    },
    {
      heading: 'The disaster recovery exercise workflow in 12 stages',
      blocks: [
        {
          type: 'figure',
          src: `${IMG}/workflow.svg`,
          mobile: { src: `${IMG}/workflow-mobile.svg`, width: 400, height: 2672 },
          alt: 'Disaster recovery exercise workflow: twelve steps from plan inventory to readiness reporting, each with its exception. 1 Recovery plan inventory, automated; if an owner or system changed, review the plan. 2 Exercise scheduling, automated; if a key person is away, use an alternate or a new date. 3 Objective definition, decided by a person; if it cannot be measured, rewrite it. 4 Scenario preparation, where AI may draft; anything that touches production needs separate approval. 5 Participant coordination, automated; no reply means remind, then escalate. 6 Prerequisite validation, a person says go; if anything critical is missing, postpone. 7 Exercise execution, by people; if a safety limit is reached, stop. 8 Evidence collection, automated; a step without proof is marked unproven. 9 Results evaluation, by an evaluator; an unclear result never counts as passed. 10 Corrective action assignment, automated; overdue actions go to the risk owner. 11 Verification and retest, by a reviewer; if it still fails, reopen the finding. 12 Readiness reporting: what was proven, what was not and what is open. The updated plan then returns to step 1.',
          width: 960,
          height: 2890,
          caption: 'The exercise lifecycle, with the exception for each step.',
        },
      ],
      subsections: [
        {
          heading: 'Stages 1 and 2: keep an inventory and build the schedule',
          blocks: [
            {
              type: 'table',
              caption: 'Inventory and scheduling',
              head: ['Stage', 'Automation does', 'Person decides', 'Keep'],
              rows: [
                ['1. Recovery plan inventory', 'Links each service to its plan, owner, dependencies, suppliers, related continuity plans, and last and next exercise', 'Which services are critical, and in what order they return', 'Plan version and date of last review'],
                ['2. Exercise scheduling', 'Proposes dates from your policy, past results, calendars, supplier availability and maintenance windows', 'The final calendar, and any deferral', 'Reason and approver for every deferral'],
              ],
            },
            {
              type: 'p',
              text: 'Let changes trigger reviews. A new owner, a migration, a replaced supplier or a major release should open a plan review task without waiting for the annual date. Match records on a fixed service ID, because names get edited and a renamed system can silently lose its history.',
            },
          ],
        },
        {
          heading: 'Stages 3 and 4: define objectives and prepare the scenario',
          blocks: [
            {
              type: 'p',
              text: 'An **objective** is what you want to learn. A **success criterion** is the observation that would settle it. Write both before the exercise, so that nobody can adjust the target afterward:',
            },
            {
              type: 'table',
              caption: 'Turning objectives into success criteria. Replace the values with your own.',
              head: ['Objective', 'Success criterion', 'Proof'],
              rows: [
                ['Check the contact procedure', 'Every role, or its alternate, answers within 20 minutes', 'Call or message log'],
                ['Check access to recovery documents', 'The on-call engineer opens the runbook without the main network', 'Time-stamped record of access'],
                ['Test the failover procedure', 'The service runs in the test recovery environment by following the written steps only', 'Job log, and a list of any unwritten steps'],
                ['Test recovery within target', 'A business user completes a real task within the approved time', 'Transaction record and timeline'],
                ['Test IT and business communication', 'The business lead receives a usable first update within 30 minutes', 'The message itself'],
              ],
            },
            {
              type: 'p',
              text: 'The scenario package then collects the scope, the event, the systems and participants, the procedures to use, the decisions you expect, the evidence required and the safety limits. Templates save time, but vary the event. If every exercise is a data center fire, nobody practices a stolen administrator account or a failed supplier. Keep expected decisions in the facilitator’s copy only.',
            },
          ],
        },
        {
          heading: 'Stage 5: coordinate participants and responsibilities',
          blocks: [
            {
              type: 'p',
              text: 'The workflow sends invitations with the role and reading material, tracks confirmations, and escalates silence. It also compares the participant list with the inventory, so a service with no business representative is flagged before the day.',
            },
            {
              type: 'table',
              caption: 'Exercise roles. One person can hold several in a small team.',
              head: ['Role', 'Responsible for'],
              rows: [
                ['Exercise coordinator', 'The plan, the schedule and the record'],
                ['Recovery lead or incident commander', 'Decisions during the exercise, within written limits'],
                ['System owner', 'Recovery priority, and acceptance of the result'],
                ['Infrastructure engineer', 'Platforms, network, identity and storage'],
                ['Application owner', 'Application recovery and technical checks'],
                ['Business representative', 'Confirming that real work can be done'],
                ['Communications lead', 'Updates to staff, leaders and customers'],
                ['Evaluator or observer', 'Recording and judging, without helping'],
                ['Supplier representative', 'The provider’s part, and its contact route'],
              ],
            },
            {
              type: 'p',
              text: 'For each decision, such as declaring a disaster or failing over, record who can make it, who stands in and how to reach both. A job title alone is not enough at 3 a.m.',
            },
          ],
        },
        {
          heading: 'Stage 6: disaster recovery exercise checklist before you start',
          blocks: [
            {
              type: 'table',
              caption: 'Go or no-go check. A person makes the final call.',
              head: ['Prerequisite', 'Ready when', 'If not'],
              rows: [
                ['People', 'Every critical role, or its alternate, has confirmed', 'Postpone, or reduce the scope formally'],
                ['Plan and documents', 'The current version opens without the system being tested', 'Fix first. Record it as a finding'],
                ['Test environment', 'Built, isolated, and isolation checked', 'No technical steps. Run a tabletop instead'],
                ['Access', 'Approved, tested and time-limited', 'Postpone the steps that need it'],
                ['Dependencies', 'Identity, DNS, network and supplier services are listed', 'Hold a short review with the owners'],
                ['Suppliers', 'Contact tested, and their part agreed', 'Leave them out of scope, and say so in the report'],
                ['Safety', 'Stop conditions, rollback and approval are in writing', 'Do not start'],
              ],
            },
            {
              type: 'p',
              text: 'The workflow should hold the exercise at this gate instead of sending a warning that people can ignore. If someone with authority overrides it, keep the name and reason. Do not allow an override of the safety line. Access is often the slowest item, so request it early through your normal [IT service request process](/blog/it-service-request-fulfillment-automation).',
            },
          ],
        },
        {
          heading: 'Stages 7 and 8: run the exercise and collect evidence',
          blocks: [
            {
              type: 'p',
              text: 'During the exercise, the workflow keeps one timeline: start and end times, completed steps, decisions and who made them, delays, unexpected dependencies, failures and observations. Each entry links to its evidence. People do the recovery work.',
            },
            {
              type: 'callout',
              title: 'A status is a claim. Evidence is what supports it.',
              text: '"Database restored" may mean that someone clicked a button, that a job ended without an error, or that a user found yesterday’s orders. Store the status and the proof in separate fields. If a step has no proof, show it as **unproven**, not as complete.',
            },
            {
              type: 'p',
              text: 'Record workarounds too. If an engineer succeeds by using a command from memory, the service recovered but the procedure failed. That is often the most valuable finding of the day.',
            },
          ],
        },
        {
          heading: 'Stage 9: evaluate the results against RTO and RPO',
          blocks: [
            {
              type: 'p',
              text: `CISA’s guide says to "compare the documented exercise results against the established exercise objectives" ([CISA](${CISA_SC})). Two targets need particular care. The recovery time objective (RTO) limits how long recovery can take before it harms the business ([NIST](${NIST_RTO})). The recovery point objective (RPO) is the "point in time to which data must be recovered after an outage" ([NIST](${NIST_RPO})). Here is a fictional order system with an RTO of 4 hours and an RPO of 30 minutes:`,
            },
            {
              type: 'table',
              caption: 'Illustrative exercise timeline',
              head: ['Time', 'Event', 'What it means'],
              rows: [
                ['8:20', 'Newest order found after recovery', '40 minutes of data lost. **RPO missed by 10 minutes**'],
                ['9:00', 'Simulated outage begins', 'The clock starts'],
                ['9:25', 'Recovery lead authorizes failover', '25 minutes went on the decision'],
                ['12:20', 'Servers are running', '3 h 20 min. It looks like a pass'],
                ['12:50', 'Users cannot sign in', 'An undocumented identity dependency'],
                ['13:35', 'Business user completes an order', '4 h 35 min. **RTO missed by 35 minutes**'],
              ],
            },
            {
              type: 'p',
              text: 'A report that stops at 12:20 records a success. Technical recovery is not business recovery, so also check data integrity, key functions, dependencies, manual work that must be entered later, and whether the right people were told. Define in advance when the clock starts. Counting from the authorization at 9:25 would cut the miss to 10 minutes without anything having improved.',
            },
            {
              type: 'p',
              text: 'A planned exercise also flatters you. People are awake, prepared and expecting the call. Say so in the report.',
            },
          ],
        },
        {
          heading: 'Stages 10 and 11: assign corrective actions, then verify them',
          blocks: [
            {
              type: 'p',
              text: `NIST’s contingency testing control asks organizations to test the plan, review the results and start corrective action where needed ([SP 800-53, CP-4](${NIST_CP4})). FEMA’s exercise doctrine adds that corrective actions "should be tracked and continually reported on until completion" ([FEMA](${FEMA})). This record, from the exercise above, has enough detail to do that:`,
            },
            {
              type: 'table',
              caption: 'Example corrective action record (fictional)',
              head: ['Field', 'Entry'],
              rows: [
                ['Finding', 'Users could not sign in after the servers were running. Found at 12:50, and service confirmed at 13:35'],
                ['Evidence', 'Sign-in error log, timeline entries 12:50 to 13:35'],
                ['Affected service and impact', 'Order system. Main cause of the missed RTO'],
                ['Root cause', 'Confirmed: recovery servers pointed to the identity service at the failed site'],
                ['Owner', 'Identity platform lead, by name'],
                ['Action and due date', 'Add identity to the recovery sequence and update the runbook, by February 26'],
                ['Verification required', 'Sign-in succeeds in a partial test, using only the updated runbook'],
                ['Reviewer', 'Evaluator, not the owner'],
                ['Status', 'Fix submitted. **Not verified**'],
              ],
            },
            {
              type: 'p',
              text: 'If the root cause is not established, write "unknown" and make finding it the first action. Automation routes the finding, sends reminders and escalates overdue items to the risk owner, the person accountable for the affected service. "Done" should only move a finding to review. The reviewer accepts the evidence, rejects it or asks for a retest. Require a retest when the finding caused a missed objective or changed a technical procedure. A corrected phone number needs only a test call.',
            },
          ],
        },
        {
          heading: 'Stage 12: report readiness, update the plan and start again',
          blocks: [
            {
              type: 'p',
              text: 'A useful disaster recovery exercise report says what was proven, under which conditions, what was not tested and what remains open. Avoid a single green "ready" label. Approved lessons then update the procedures, contacts, dependency records, templates, training and the next exercise date. Keep old versions, and store the plan version with each result. Otherwise nobody can tell whether a pass applies to the plan you have today.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How often should a disaster recovery plan be tested?',
      blocks: [
        {
          type: 'p',
          text: `There is no single interval that fits every organization. NIST’s CP-4 control leaves the frequency to the organization ([SP 800-53](${NIST_CP4})). Its contingency planning guide does too, but it scales the type of exercise: a tabletop is enough for low-impact systems, while high-impact systems need a full-scale exercise that includes failover to the alternate site ([SP 800-34](${NIST_34})). CISA’s guide makes frequency part of each organization’s exercise strategy, and notes that highly critical services may need testing more often ([CISA](${CISA_SC})). NIST’s exercise guide adds that exercises should follow organizational changes and plan updates as well as a regular cycle ([SP 800-84](${NIST_84})).`,
        },
        {
          type: 'p',
          text: `Your regulators, contracts and insurers may set their own terms. The HIPAA Security Rule, for example, lists "periodic testing and revision of contingency plans" as an addressable specification, without naming an interval ([45 CFR 164.308](${HIPAA})). Set the frequency by business impact, then bring an exercise forward after a major change, a failed objective or a real incident.`,
        },
      ],
    },
    {
      heading: 'Four disaster recovery exercise scenarios',
      blocks: [
        {
          type: 'callout',
          title: 'These scenarios are hypothetical',
          text: 'They show how the workflow behaves. They are not Clickmasters customers, projects or results.',
        },
      ],
      subsections: [
        {
          heading: 'Scenario A: a critical application becomes unavailable',
          blocks: [
            {
              type: 'list',
              items: [
                '**Objective:** recover the order application in an isolated environment within its RTO, with the business confirming that it works.',
                '**Participants:** recovery lead, application owner, infrastructure engineer, order desk representative, communications lead and evaluator.',
                '**Preparation:** isolated environment, approved access, a dependency list and a set of test orders.',
                '**Workflow automation:** confirms roles, holds the go or no-go gate, time-stamps each step and sends the business user a validation form.',
                '**Expected evidence:** recovery logs, order comparison, completed test order and the updates sent.',
                '**Evaluation:** the application starts on time, but order confirmations do not go out. The mail service was never listed as a dependency.',
                '**Corrective action:** add the mail service to the inventory and recovery sequence, then repeat that part of the test.',
              ],
            },
          ],
        },
        {
          heading: 'Scenario B: a cloud environment becomes unavailable',
          blocks: [
            {
              type: 'list',
              items: [
                '**Objective:** confirm that the team can carry out its documented strategy, whether that is another region, another provider or a manual process, without using the affected environment.',
                '**Participants:** cloud platform, network, identity and security teams, a service owner and the provider contact.',
                '**Preparation:** a tabletop first, then a technical simulation. Emergency accounts are tested in advance.',
                '**Workflow automation:** checks that the documents and contact lists are reachable from outside the environment, and tracks each dependency as its own step.',
                '**Expected evidence:** sign-in through the alternate route, network test results and service checks.',
                '**Evaluation:** the alternate environment works. The deployment tool needed to fill it runs in the one that failed.',
                '**Corrective action:** provide a second deployment route, and retest it with the main one blocked.',
              ],
            },
            {
              type: 'p',
              text: `This type of hidden dependency is real. In October 2021, Facebook lost its global backbone network. The company had long run "storm" exercises that took a service, a data center or a whole region offline. It had "never previously run a storm that simulated our global backbone being taken offline," and the outage also broke many of the internal tools used to fix outages ([Meta Engineering](${META})).`,
            },
          ],
        },
        {
          heading: 'Scenario C: a key recovery team member is unavailable',
          blocks: [
            {
              type: 'list',
              items: [
                '**Objective:** show that the database can be recovered, and decisions made, without the lead database engineer.',
                '**Participants:** the alternate engineer, recovery lead, system owner and evaluator. The lead engineer observes silently.',
                '**Preparation:** only the facilitator and the lead know about the absence in advance.',
                '**Workflow automation:** marks the lead as unreachable, runs the escalation path and records how long each step takes.',
                '**Expected evidence:** contact log, the alternate’s access record and the decision log.',
                '**Evaluation:** the alternate answers in time, but lacks access to the recovery vault. Nobody present can approve it.',
                '**Corrective action:** give the alternate standing emergency access, name a second approver and repeat the contact and access steps.',
              ],
            },
          ],
        },
        {
          heading: 'Scenario D: a recovery procedure fails during the exercise',
          blocks: [
            {
              type: 'list',
              items: [
                '**Objective:** complete a documented storage failover in a test environment.',
                '**Participants:** storage engineer, recovery lead, system owner, supplier representative and evaluator.',
                '**Preparation:** stop conditions, a rollback plan and a copy of the configuration.',
                '**Workflow automation:** when step 6 fails, it records the time, blocks later steps that depend on it, and asks the recovery lead to stop, roll back or continue with a reduced scope.',
                '**Expected evidence:** the error output, the configuration at that moment and the decision, all saved before anyone cleans up.',
                '**Evaluation:** the objective is not met. The later steps are reported as "not tested," not as failed or passed.',
                '**Corrective action:** the storage owner corrects the procedure with the supplier, a second engineer reviews it, and the workflow books the retest before closing the exercise.',
              ],
            },
            {
              type: 'p',
              text: 'This exercise did its job. Finding the failure on a planned Tuesday is the reason to hold one. If teams are blamed for results like this, they will soon choose easier scenarios.',
            },
          ],
        },
      ],
    },
    {
      heading: 'What to automate and what people must control',
      blocks: [
        {
          type: 'table',
          caption: 'Automation, AI assistance and human control',
          head: ['Automate with rules', 'AI can assist, with review', 'People decide'],
          rows: [
            ['Scheduling, invitations and reminders', 'Draft a scenario from a template', 'Approve the scope'],
            ['Participant confirmations', 'Spot missing roles or unclear steps', 'Authorize any test that affects production'],
            ['Checklists and status tracking', 'Summarize exercise notes with links to the source', 'Make recovery decisions'],
            ['Evidence requests and storage', 'Group similar findings across exercises', 'Judge unclear results'],
            ['Finding assignment and deadlines', 'Draft the report', 'Accept remaining risk'],
            ['Reports and version history', 'Suggest plan sections to update', 'Approve closure of significant findings'],
          ],
        },
        {
          type: 'p',
          text: 'An AI assistant must not fill a gap with a guess. If the notes contain no recovery time, the correct output is "recovery time not recorded." It should never create evidence, mark a step as proven or declare the organization ready. The [AI agents and assistants](/services/ai-agents-and-assistants) we build use defined permissions and hand decisions like these to a person.',
        },
      ],
    },
    {
      heading: 'Architecture and system integrations',
      blocks: [
        {
          type: 'p',
          text: 'You probably have most of the parts already. The workflow layer holds the exercise record and connects the rest:',
        },
        {
          type: 'table',
          caption: 'Components and what they exchange',
          head: ['Component', 'Gives the workflow', 'Receives'],
          rows: [
            ['Plan repository and document storage', 'Current plan and its version', 'Approved updates'],
            ['Service inventory or CMDB', 'Service ID, owner, criticality and dependencies', 'Corrections found in exercises'],
            ['Calendar', 'Availability', 'Bookings'],
            ['IT service management and task tools', 'Change windows and action status', 'Access requests and corrective actions'],
            ['Chat, email and phone', 'Confirmations and decisions', 'Invitations, reminders and escalations'],
            ['Evidence store', 'Links to saved proof', 'Logs, screenshots and approvals'],
            ['Dashboard', 'None', 'Results, open findings and coverage'],
          ],
        },
        {
          type: 'p',
          text: `Calendar access can be narrow. Both the Microsoft Graph [getSchedule](${GRAPH}) method and the Google Calendar [freebusy](${GCAL}) query return availability for several calendars at once. Use one service ID and one exercise ID in every system, so that a ticket, a log file and a finding can be joined later. Our [data and integration services](/services/data-and-integration) cover this kind of connection.`,
        },
        {
          type: 'p',
          text: 'Two design points are easy to miss. First, the workflow depends on the same identity and network services as everything else, so export the plans, contacts and current exercise pack to a place that survives an outage. Second, watch the workflow itself. A reminder job that stops running looks just like a quiet month, as our guide to [AI automation monitoring](/blog/ai-automation-monitoring) explains.',
        },
      ],
    },
    {
      heading: 'Security, governance and exercise safety',
      blocks: [
        {
          type: 'p',
          text: 'The workflow must never turn an exercise into an incident. The line between the two can be thin. In AWS Elastic Disaster Recovery, the same command runs a recovery plan as a drill or as a real recovery, depending on one mode setting. AWS says drills do not affect source servers or replication, but it does not remove drill instances afterward, and they cost money until someone terminates them ' + `([AWS docs](${AWS_DRS})). Azure Site Recovery says a test failover does not affect production, and recommends an isolated network. Running the drill in the production network instead leads to downtime ([Microsoft Learn](${AZ_ASR})).`,
        },
        {
          type: 'table',
          caption: 'Controls by exercise type',
          head: ['Exercise', 'What the workflow may do', 'Approval'],
          rows: [
            ['Tabletop', 'Messages, notes and tasks. No connection to recovery tools', 'Exercise coordinator'],
            ['Simulated technical test', 'Record results. At most, start an agreed drill in an isolated environment', 'System owner'],
            ['Production recovery test', 'Record results only. An engineer starts each action', 'System owner, business owner and change process'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Mark every message** "EXERCISE" so that nobody mistakes it for a real event, and agree on a phrase that means a real incident has begun.',
            '**Keep failover rights out of the workflow account.** It does not need them to coordinate. Before you let it start a drill, check whether the same permission could also start a real recovery. If so, a person should start the drill.',
            '**Use least privilege and time limits** for participants and suppliers, and remove the access afterward.',
            '**Never store passwords** in plans, tickets or evidence. Link to the vault.',
            '**Protect recovery documents.** They describe your weak points and how to reach critical systems.',
            '**Separate duties.** The owner of a fix does not approve its closure.',
            '**Set retention.** Decide how long evidence is kept and who can read it, and keep an edit history.',
            '**Write the boundaries down:** systems in scope, stop conditions, rollback steps and who can call a halt.',
          ],
        },
        {
          type: 'p',
          text: `Coordinate with neighboring plans as well. Canada’s cyber security center lists business continuity, crisis communications and cyber incident response among the plans related to contingency planning ([CCCS](${CCCS})). For suppliers that support recovery, link exercise results to your [vendor risk monitoring](/blog/vendor-risk-monitoring-automation).`,
        },
      ],
    },
    {
      heading: 'KPIs for disaster recovery exercises',
      blocks: [
        {
          type: 'p',
          text: 'These definitions are ours, and we give no benchmarks. Compare each measure with your own earlier exercises, and always read it with its limit.',
        },
        {
          type: 'table',
          caption: 'Twelve measures and what they cannot prove',
          head: ['KPI', 'How to calculate it', 'What it cannot prove'],
          rows: [
            ['Exercise completion rate', 'Exercises held ÷ exercises planned', 'That they were demanding'],
            ['Participant confirmation rate', 'Roles confirmed by the deadline ÷ roles required', 'That the people know what to do'],
            ['Prerequisite completion rate', 'Prerequisites met at the gate ÷ all prerequisites', 'That the missing one was minor'],
            ['Objective achievement rate', 'Objectives met with evidence ÷ objectives tested', 'Anything about objectives left out'],
            ['Recovery time against target', 'Time until the business confirmed the service, compared with RTO', 'The same speed without warning, at night'],
            ['Findings identified', 'Count by severity', 'Poor readiness. More findings can mean a better exercise'],
            ['Corrective action closure rate', 'Actions verified ÷ actions due', 'That important ones were closed first'],
            ['Overdue corrective actions', 'Count and age of the oldest', 'Why they are late'],
            ['Retest pass rate', 'Retests passed the first time ÷ retests held', 'That the fix holds after the next change'],
            ['Repeated finding rate', 'Findings seen before ÷ all findings', 'A shared cause, until someone checks'],
            ['Plan review freshness', 'Plans reviewed since their last major change ÷ all plans', 'That the review was thorough'],
            ['Evidence completeness', 'Steps with accepted proof ÷ steps marked complete', 'That the right steps were tested'],
          ],
        },
        {
          type: 'p',
          text: 'If you can show leaders only three numbers, choose critical services with no exercise since their last major change, missed objectives still open, and repeated findings. [AI reporting automation](/services/ai-reporting-automation) can produce that view from the exercise record.',
        },
      ],
    },
    {
      heading: 'Common disaster recovery exercise mistakes',
      blocks: [
        {
          type: 'table',
          caption: 'Ten mistakes and what to do instead',
          head: ['Mistake', 'Do this instead'],
          rows: [
            ['Treating a calendar invitation as planning', 'Require objectives, roles and a gate before the date is final'],
            ['Testing without measurable objectives', 'Write the success criterion and its proof first'],
            ['Reusing an unrealistic scenario', 'Base scenarios on recent changes, incidents and untested dependencies'],
            ['Leaving out the business', 'Let a business user confirm the result'],
            ['Skipping external dependencies', 'Test the supplier’s contact route at the very least'],
            ['Reading backup success as recovery readiness', 'Report them as two separate results'],
            ['Recording outcomes without evidence', 'Show those steps as unproven'],
            ['Closing actions on the owner’s word', 'Require proof and a second person'],
            ['Forgetting earlier lessons', 'Open each planning session with past findings'],
            ['Testing production without authorization', 'Block the exercise until written approval is attached'],
          ],
        },
      ],
    },
    {
      heading: 'How to implement disaster recovery exercise automation',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Inventory plans and past exercises.** List services, owners, dependencies, procedures and open findings. Move on when every critical service has a named owner.',
            '**Standardize the templates.** Agree on objectives, roles, prerequisites, evidence and evaluation. Try them by hand in one tabletop.',
            '**Automate scheduling and coordination.** Connect calendars, participant lists, notifications and tasks.',
            '**Automate evidence and findings.** Create one record per exercise, and route actions to owners with due dates.',
            '**Add verification and reporting.** Introduce reviewer approval, retests and the repeated finding report.',
            '**Improve continuously.** Use the results to update plans and decide what to exercise next.',
          ],
        },
        {
          type: 'p',
          text: 'Start with coordination because mistakes there are cheap. A wrong reminder is annoying, while a wrong failover is an outage. Automated technical drills can come later, for procedures that have already passed by hand in an isolated environment. The approval gate works like the one in a [production deployment readiness check](/blog/production-deployment-readiness-automation).',
        },
      ],
    },
    {
      heading: 'How Clickmasters can help',
      blocks: [
        {
          type: 'p',
          text: 'Clickmasters designs workflows that connect the systems a business already uses: service management, document storage, calendars, approvals, notifications and reporting. For exercises, we can build the inventory, scheduling, confirmation, evidence and corrective action steps described here. We do not sell disaster recovery software, run your failover or certify readiness. Those stay with your recovery team and its specialist providers.',
        },
        {
          type: 'p',
          text: 'The company was founded in 2022 and has delivered more than 1,000 projects across different kinds of automation. They were not specifically disaster recovery projects. This work fits our [business process automation services](/services/business-process-automation) and [AI workflow automation services](/services/ai-workflow-automation).',
        },
        {
          type: 'callout',
          title: 'Start with your last exercise report',
          text: 'Bring it to a [free automation audit](/free-automation-audit), with sensitive details removed. We will trace each finding: who owned it, where it waited and whether anyone verified the fix. Then we will show you which steps your current tools can handle and where a connected workflow would help.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is a disaster recovery exercise?',
      answer:
        'It is a planned event in which the people responsible for recovery work through a disruption to see whether the recovery plan works. It can be a discussion, a simulation or an actual recovery of a system. The aim is to find gaps in people, procedures, dependencies and communication before a real outage does.',
    },
    {
      question: 'What is the difference between a disaster recovery test and a tabletop exercise?',
      answer:
        'A tabletop exercise is a guided discussion of a scenario, and no systems are changed. A technical recovery test carries out the procedure and measures the result. Tabletops are good at exposing unclear roles and decisions. Only a technical test can show the actual recovery time and whether the service works.',
    },
    {
      question: 'How often should an organization test its disaster recovery plan?',
      answer:
        'There is no universal interval. NIST lets each organization define the frequency, so set it by business impact and exercise the most critical services more often. Also hold one after a major system change, a failed objective or a real incident, and check whether a regulator, contract or insurer sets a stricter requirement.',
    },
    {
      question: 'What should a disaster recovery exercise checklist include?',
      answer:
        'Include the objectives and success criteria, scope, scenario, confirmed roles and alternates, the current plan version, tested access, an isolated environment if needed, known dependencies, supplier contacts, stop conditions, rollback steps, required approvals, and the evidence to collect. Add a clear go or no-go decision by a named person.',
    },
    {
      question: 'Can disaster recovery exercise scheduling be automated?',
      answer:
        'Yes. A workflow can propose dates from your policy, system criticality, past results and calendars, then send invitations, track replies and escalate missing ones. A person should still approve the calendar and any postponement. Scheduling is a good place to start, because it does not touch recovery systems.',
    },
    {
      question: 'How can organizations track disaster recovery test findings?',
      answer:
        'Give every finding its own record with evidence, affected service, impact, cause if known, owner, due date and the proof needed to close it. Keep all findings in one register across exercises, escalate overdue items and link similar ones, so that a repeated problem is visible.',
    },
    {
      question: 'What is the difference between backup testing and disaster recovery testing?',
      answer:
        'Backup testing checks that data was saved and can be restored correctly. Disaster recovery testing checks whether the whole service can return, including people, decisions, infrastructure, identity, network, suppliers and business confirmation. A successful restore is one part of recovery, not evidence of all of it.',
    },
    {
      question: 'How do RTO and RPO apply to disaster recovery exercises?',
      answer:
        'They are the targets you measure against. Compare RTO with the time until the service was usable, and RPO with the age of the newest recovered data at the moment of disruption. Agree beforehand when the clock starts and stops. A tabletop can discuss both, but it cannot measure them.',
    },
    {
      question: 'Can AI help coordinate disaster recovery exercises?',
      answer:
        'AI can draft scenarios, summarize notes, point out missing information and group similar findings. A person should review its work against the source records. It should not create evidence, decide whether an unclear result passed, start a failover or declare that an organization is ready to recover.',
    },
    {
      question: 'How can an organization verify that corrective actions are complete?',
      answer:
        'Decide what proof is needed when the action is assigned. The owner submits that proof, and a different authorized person reviews it. If the finding caused a missed objective or changed a technical procedure, repeat that part of the exercise. Reopen the finding if the retest fails.',
    },
  ],
  related: [
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/blog/automated-backup-failure-management', label: 'Backup failure management and restore testing' },
    { href: '/blog/it-service-request-fulfillment-automation', label: 'IT service request fulfillment' },
    { href: '/blog/production-deployment-readiness-automation', label: 'Production deployment readiness checklist' },
  ],
  sources: [
    { label: 'NIST SP 800-53 Rev. 5, CP-4 Contingency Plan Testing (CSF Tools copy)', url: NIST_CP4, checked: '2027-01-01' },
    { label: 'NIST SP 800-34 Rev. 1, Contingency Planning Guide', url: NIST_34, checked: '2027-01-01' },
    { label: 'NIST SP 800-84, Guide to Test, Training, and Exercise Programs', url: NIST_84, checked: '2027-01-01' },
    { label: 'NIST glossary: Tabletop exercise', url: NIST_TTX, checked: '2027-01-01' },
    { label: 'NIST glossary: Recovery time objective', url: NIST_RTO, checked: '2027-01-01' },
    { label: 'NIST glossary: Recovery point objective', url: NIST_RPO, checked: '2027-01-01' },
    { label: 'CISA: CRR Resource Guide, Service Continuity Management', url: CISA_SC, checked: '2027-01-01' },
    { label: 'Canadian Centre for Cyber Security: Contingency planning', url: CCCS, checked: '2027-01-01' },
    { label: 'FEMA: Homeland Security Exercise and Evaluation Program doctrine', url: FEMA, checked: '2027-01-01' },
    { label: 'USENIX: Running Disaster Recovery Plan Tabletop Exercises', url: USENIX, checked: '2027-01-01' },
    { label: 'Meta Engineering: More details about the October 4 outage', url: META, checked: '2027-01-01' },
    { label: '45 CFR 164.308, HIPAA administrative safeguards', url: HIPAA, checked: '2027-01-01' },
    { label: 'AWS Elastic Disaster Recovery: Running a recovery plan', url: AWS_DRS, checked: '2027-01-01' },
    { label: 'Microsoft Learn: Run a test failover in Azure Site Recovery', url: AZ_ASR, checked: '2027-01-01' },
    { label: 'Microsoft Graph: calendar getSchedule', url: GRAPH, checked: '2027-01-01' },
    { label: 'Google Calendar API: Freebusy query', url: GCAL, checked: '2027-01-01' },
  ],
};
