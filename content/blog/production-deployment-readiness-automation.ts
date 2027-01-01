// content/blog/production-deployment-readiness-automation.ts
// Research, keyword map, overlap check and sources: content/seo-content/blog-production-deployment-readiness-automation-seo/README.md
// Images: hand-written SVG in public/images/blog/production-deployment-readiness-automation/ (the WebP generator could not be run
// when this was written). No ogImage yet, so the site's default share image is used; scripts/content-images/pages/
// blog-production-deployment-readiness-automation.mjs renders og.webp.
// Primary keyword: "production deployment readiness automation". No volume, difficulty or CPC was available and none is stated.
// Angle: the cross-functional workflow that decides whether one software change may go to production: evidence tied to one
// version, approvals, recovery plan, and proof of what is running afterward. Not a CI/CD tutorial, tool comparison, flag guide or
// general change management guide.
// Boundaries: /blog/ai-automation-monitoring owns monitoring of live automations; /blog/ai-agent-evaluation-checklist owns AI agent
// go-live; /blog/it-service-request-fulfillment-automation owns IT requests; /blog/engineering-change-order-management-automation owns
// product/BOM changes; the enterprise workflow automation product page owns deploying automations (Power Platform, n8n).
// Platform behavior was read in official docs on 1 Jan 2027. ServiceNow's own docs could not be read (403), so ServiceNow
// behavior is cited from Microsoft's integration page only. DORA's current metric names are used (change fail rate, failed
// deployment recovery time). Scenario companies, IDs and times are fictional and labeled. No links in FAQ answers.
import type { BlogArticle } from './types';

const GH_ENV = 'https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments';
const GH_HOOKS = 'https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks';
const GH_ATTEST = 'https://docs.github.com/en/actions/concepts/security/artifact-attestations';
const GL_APPROVE = 'https://docs.gitlab.com/ci/environments/deployment_approvals/';
const GL_RELEASES = 'https://docs.gitlab.com/user/project/releases/';
const GL_SAFETY = 'https://docs.gitlab.com/ci/environments/deployment_safety/';
const ADO_CHECKS = 'https://learn.microsoft.com/en-us/azure/devops/pipelines/process/approvals?view=azure-devops';
const ADO_SNOW = 'https://learn.microsoft.com/en-us/azure/devops/pipelines/release/approvals/servicenow?view=azure-devops';
const JENKINS = 'https://www.jenkins.io/doc/book/pipeline/syntax/';
const K8S = 'https://kubernetes.io/docs/concepts/workloads/controllers/deployment/';
const AWS_CD = 'https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html';
const AWS_ROLLBACK = 'https://builder.aws.com/content/3F04j2yRAAMBuPSPs50xwXZqg01/ensuring-rollback-safety-during-deployments';
const AWS_ORR = 'https://docs.aws.amazon.com/wellarchitected/latest/operational-readiness-reviews/wa-operational-readiness-reviews.html';
const LD_KILL = 'https://launchdarkly.com/docs/home/flags/killswitch';
const DORA_METRICS = 'https://dora.dev/guides/dora-metrics/';
const DORA_APPROVAL = 'https://dora.dev/capabilities/streamlining-change-approval/';

const IMG = '/images/blog/production-deployment-readiness-automation';

export const productionDeploymentReadinessAutomation: BlogArticle = {
  slug: 'production-deployment-readiness-automation',
  title: 'Production Deployment Readiness Automation | Clickmasters',
  metaDescription:
    'Production deployment readiness automation, step by step: gather test and security evidence, route approvals, check rollback plans and verify the release.',
  keywords:
    'production deployment readiness automation, deployment readiness checklist, production deployment approval workflow, software deployment readiness checks, deployment risk assessment, CI/CD approval workflow, deployment verification',
  banner: {
    src: `${IMG}/banner.svg`,
    alt: 'Release stopped at a closed gate: build, test and scan passed, but the recovery plan is missing',
    width: 1280,
    height: 420,
  },
  h1: 'Production Deployment Readiness Automation: Verify Every Change',
  excerpt:
    'A green pipeline shows that the pipeline finished. It does not show that the change is safe to release. How US engineering and IT teams can connect test, security, approval and recovery evidence to one version, and confirm what is running afterward.',
  category: 'AI Workflow Automation',
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
  readMinutes: 26,
  intro: [
    'The pipeline is green. Every test passed, and the release goes out at 4 p.m. At 4:20 the error rate climbs. The on-call engineer did not know a release was planned. The migration changed a column that the previous version still reads, so redeploying that version would make things worse. The security review was still open in another tool.',
    'Nothing was wrong with the pipeline. It answered the question it was built to answer: did these jobs finish? **Production deployment readiness automation** answers a different one: does this change meet our technical, security, operational, approval and recovery requirements, and can we prove it?',
    'This guide is for DevOps and platform teams, engineering and release managers, IT operations, security teams and CTOs. It covers the workflow around your pipeline, from the change request to a verified release. It is not a CI/CD tutorial or a tool comparison.',
  ],
  keyTakeaways: [
    '**A green pipeline is one piece of evidence,** not a decision to release.',
    '**Missing is not passing.** An absent test report, scan or approval should block the change like a failure does.',
    '**Tie every check and approval to one exact version.** If the version changes, they no longer apply.',
    '**Not every change can be rolled back.** Decide how you would recover before you deploy.',
    '**Finish with proof from production,** not with a "deployment succeeded" message.',
  ],
  sections: [
    {
      heading: 'What is production deployment readiness automation?',
      blocks: [
        {
          type: 'p',
          text: 'Production deployment readiness automation is a workflow that collects evidence about one proposed change, checks it against the rules for that type of change, routes the open decisions to the right people, and releases the change to your deployment system only when every mandatory condition is met. Afterward, it confirms what is running and closes the record.',
        },
        {
          type: 'p',
          text: 'It usually becomes necessary when the facts live in different tools. Tests are in the pipeline, findings are in a scanner, approval is in a chat thread, the change record is in Jira or ServiceNow, and the rollback plan is in someone’s head. The result is familiar:',
        },
        {
          type: 'list',
          items: [
            'Approvals are requested by hand and chased in chat.',
            'Nobody can say who owns an open item.',
            'Two teams book the same window, or a dependent service is not ready.',
            'The recovery steps were written once and never tried.',
            'After release, nobody is clearly responsible for watching it.',
            'An audit means rebuilding the story from five systems.',
          ],
        },
      ],
      subsections: [
        {
          heading: 'CI/CD execution versus deployment governance',
          blocks: [
            {
              type: 'table',
              caption: 'Two jobs that are often confused',
              head: ['', 'CI/CD execution', 'Deployment governance'],
              rows: [
                ['Question', 'Did the build, tests and deployment run?', 'May this change go to production now?'],
                ['Input', 'Code, configuration, pipeline definition', 'Evidence, risk, approvals, schedule, recovery plan'],
                ['Typical owner', 'Engineering or platform team', 'Service owner, with security, operations and the business'],
                ['Output', 'An artifact and a deployment', 'A recorded decision and its reasons'],
                ['Typical gap', 'Cannot see work that happens outside the pipeline', 'Cannot see technical results unless they are connected'],
              ],
            },
            {
              type: 'p',
              text: 'AWS runs a related practice for whole services. Its Operational Readiness Review turns lessons from incidents into "curated questions with best practices guidance" ([AWS](' + AWS_ORR + ')). That asks whether a **service** is fit to operate. This guide asks whether **one change** is fit to deploy. Mature teams do both.',
            },
          ],
        },
      ],
    },
    {
      heading: 'The deployment readiness workflow, step by step',
      blocks: [
        {
          type: 'figure',
          src: `${IMG}/workflow.svg`,
          alt: 'Production deployment readiness workflow: eleven steps from change request to closure or recovery, each marked as automated, decided by a person, or run by the CI/CD system. 1 Change request, automated; a duplicate event is linked and does not run twice. 2 Risk classification, where rules propose a level and a person can raise it; unknown risk is treated as higher risk. 3 Build and test evidence, an automated check; a missing report blocks the change. 4 Security checks, automated; an open critical finding blocks the change. 5 Operational readiness, automated; no alerts or on-call owner blocks the change. 6 Dependency review, automated; a conflict goes to the owners. 7 Approval gates, decided by people; no response is not approval. 8 Deployment authorization, by a person or a written policy; a changed version needs new checks. 9 CI/CD execution, by the CI/CD system; a failure or timeout alerts on-call. 10 Production verification, an automated check; an unhealthy or unknown result starts recovery. 11 The change either closes with its evidence or goes to recovery, where an authorized person chooses the action. Scheduled is not authorized, and deployed is not verified.',
          width: 960,
          height: 2628,
          caption: 'From change request to closure or recovery. Each red line is a blocker or failure path.',
        },
      ],
      subsections: [
        {
          heading: 'A. Change and deployment intake',
          blocks: [
            {
              type: 'p',
              text: 'A request can start from a merged pull request, a finished pipeline, a release ticket, an approved change request, a scheduled release, a new package version or an infrastructure change. The workflow turns each into one record:',
            },
            {
              type: 'list',
              items: [
                '**Identity:** change ID, application or service, repository, release version and target environment.',
                '**Content:** deployment type, description, dependencies, and related incidents or tickets.',
                '**Responsibility:** requesting team, technical owner and required approvals.',
                '**Plan:** risk category and intended deployment window.',
              ],
            },
            {
              type: 'p',
              text: 'Match the request to its change record by ID, not by title. If there is no match, ask the owner. Expect repeats too. A merge and a pipeline event may both announce the same release, and webhooks can be sent again. GitHub keeps the same **X-GitHub-Delivery** value when a delivery is resent ([GitHub docs](' + GH_HOOKS + ')), so store it and ignore repeats. Across different tools, look for an open request with the same service, version and environment. Redeploying an older version on purpose is a new request.',
            },
          ],
        },
        {
          heading: 'B. Change classification and deployment risk assessment',
          blocks: [
            {
              type: 'p',
              text: 'Classification decides which checks and reviewers apply. Use facts the workflow can look up: services affected, user impact, infrastructure or data changes, security implications, dependencies, business criticality and how hard recovery would be.',
            },
            {
              type: 'table',
              caption: 'An example risk model. Use your own governance categories if you have them.',
              head: ['Level', 'Example triggers', 'Typical route'],
              rows: [
                ['Routine', 'Small change to one service, no data or permission change, proven recovery', 'Peer review and automated checks; released under a written policy'],
                ['Standard', 'User-facing change, or a shared library', 'Add the service owner and a planned window'],
                ['Higher risk', 'Data migration, sign-in or payment flow, network change, hard to reverse', 'Add specialist reviewers, a rehearsed recovery plan and a named approver'],
              ],
            },
            {
              type: 'p',
              text: 'If a fact is unknown, use the higher level. People may raise a level freely, but lowering it needs a recorded reason. An AI model can point out that a description mentions a schema change. It should not set the risk level unless you have tested it against your own past changes.',
            },
          ],
        },
        {
          heading: 'C. Dependencies and change conflicts',
          blocks: [
            {
              type: 'p',
              text: 'The workflow links tickets, commits, releases, services and environments. It can then flag an upstream change that is not live yet, a migration that must run first, another deployment to the same service or configuration, a shared maintenance window or an unavailable reviewer. It can only find dependencies that someone has recorded, so the service catalog matters.',
            },
            {
              type: 'p',
              text: 'Detecting a conflict is not the same as resolving it. Queuing two releases of one service is a rule. GitLab, for instance, can "ensure only one deployment job runs at a time" with its resource_group keyword ([GitLab docs](' + GL_SAFETY + ')). Choosing which of two teams gives up Thursday night is a decision for their managers.',
            },
          ],
        },
        {
          heading: 'D. Deployment window and scheduling',
          blocks: [
            {
              type: 'p',
              text: 'Check the requested time against approved windows, maintenance periods, change freezes, business events, and the availability of dependent services and reviewers. On a conflict, offer the next free slot and ask the owner.',
            },
            {
              type: 'p',
              text: '**Scheduling is not authorization.** A slot on the calendar says when a change may run, not whether it may. Check that a freeze is enforced as well. GitLab sets a CI_DEPLOY_FREEZE variable during a freeze period, but your job has to test it and stop ([GitLab docs](' + GL_RELEASES + ')). A job that ignores the variable will deploy.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Software deployment readiness checks: technical, security and operational',
      blocks: [
        {
          type: 'p',
          text: 'Every check needs four things: a result, a link to the evidence, a time, and the version it applies to. The result is passed, failed, missing or not required. "Not required" must come from a rule or a named person. **A missing report is never a pass.**',
        },
        {
          type: 'table',
          caption: 'What to collect, by area',
          head: ['Area', 'Checks', 'Watch for'],
          rows: [
            ['Build', 'Build complete, artifact available, version identified, dependencies resolved, package integrity', 'A rebuild after testing, which creates a different artifact'],
            ['Testing', 'Unit, integration, regression and end-to-end tests; performance tests and coverage reports where required; failed tests reviewed', 'Skipped tests, or a suite that ran zero tests and still passed'],
            ['Security', 'Static analysis, dependency, secret, container image and infrastructure configuration scans; required security approvals', 'A scan of an older version, or a scanner that timed out'],
            ['Infrastructure', 'Environment available, configuration and capacity ready, migration prerequisites met, dependent services up', 'Settings that differ between staging and production'],
            ['Operations', 'Dashboards, alerts, logs, traces, runbook, support notes, on-call owner, escalation contacts, communication plan', 'An alert that exists but reaches nobody'],
          ],
        },
        {
          type: 'p',
          text: 'The operations row is the one most often skipped. Readiness includes being able to notice a problem and respond to it. If a new endpoint has no alert, customers will report the fault before your tools do.',
        },
      ],
      subsections: [
        {
          heading: 'Tie the evidence to one version',
          blocks: [
            {
              type: 'p',
              text: 'The most useful rule here is also the easiest to miss. Record the commit and the artifact digest, a fingerprint of the exact file or image, and attach every result to them. If a late fix produces a new build, the old test results, scans and approvals describe something you are no longer deploying. The workflow should mark them out of date and rerun what the rules require.',
            },
            {
              type: 'p',
              text: 'Some platforms help. GitHub’s artifact attestations are "cryptographically signed claims that establish your build’s provenance," and GitHub adds that they "are not a guarantee that an artifact is secure" ([GitHub docs](' + GH_ATTEST + ')). Provenance tells you where a build came from. You still need the scan.',
            },
          ],
        },
      ],
    },
    {
      heading: 'The production deployment approval workflow',
      blocks: [
        {
          type: 'p',
          text: 'Approvals should follow risk. Depending on the change, the workflow may ask an engineering owner, QA, security, infrastructure, the service owner, a business stakeholder or a formal change approver. A routine change may need nobody beyond its peer reviewer, if your written policy says so.',
        },
        {
          type: 'p',
          text: 'More approval is not automatically safer. DORA’s research on change approval reports that "no evidence was found to support the hypothesis" that formal external review goes with lower change fail rates. It recommends peer review during development, which can also meet segregation-of-duties needs ([DORA](' + DORA_APPROVAL + ')). Save separate approvals for changes where another person brings real knowledge or accountability.',
        },
        {
          type: 'list',
          items: [
            '**Route by role,** using a current list of owners and backups, not names typed into a pipeline.',
            '**Separate duties.** For changes that need it, the requester cannot be the approver.',
            '**Show the evidence.** An approver should see results, blockers and the recovery plan on one screen.',
            '**Set a deadline.** Remind, then escalate. **Silence is never approval.**',
            '**Record conditions.** "Approved if the backup finishes first" becomes a check that must pass.',
            '**Handle rejection.** Capture the reason, return the change to its owner and keep the history.',
            '**Expire approvals** when the version, scope or window changes.',
          ],
        },
      ],
      subsections: [
        {
          heading: 'What your platform already does',
          blocks: [
            {
              type: 'p',
              text: 'Use built-in gates first, and read the small print:',
            },
            {
              type: 'table',
              caption: 'Approval behavior that surprises teams (official docs, read January 1, 2027)',
              head: ['Platform', 'Useful feature', 'Know this'],
              rows: [
                ['GitHub Actions', 'Environments with required reviewers', `You can list up to six, but "Only one of the required reviewers needs to approve the job for it to proceed." Administrators can bypass the rules by default ([docs](${GH_ENV}))`],
                ['GitLab', 'Deployment approvals on protected environments (Premium and Ultimate)', `"Deployment approval doesn’t automatically start the corresponding deployment job" ([docs](${GL_APPROVE}))`],
                ['Azure DevOps', 'Approvals and checks, including business hours, REST calls and Azure Monitor alerts', `If a group is the approver, one member is enough. An approval that times out leaves the stage skipped ([docs](${ADO_CHECKS}))`],
                ['Jenkins', 'The input directive pauses a stage', `Without a submitter list, any user can respond ([docs](${JENKINS}))`],
              ],
            },
            {
              type: 'p',
              text: 'So if policy says both security **and** the service owner must approve, listing both as GitHub reviewers does not enforce it. Something has to count the two decisions separately. Review who holds bypass and approval rights on a schedule as well, as covered in our guide to [user access reviews](/blog/user-access-review-automation).',
            },
          ],
        },
        {
          heading: 'The final readiness decision',
          blocks: [
            {
              type: 'p',
              text: 'The workflow evaluates every mandatory condition and sets one status:',
            },
            {
              type: 'table',
              caption: 'Readiness outcomes',
              head: ['Status', 'Meaning', 'Can it deploy?'],
              rows: [
                ['Awaiting evidence', 'A required result is missing or out of date', 'No'],
                ['Blocked', 'A mandatory check failed, or a conflict is open', 'No'],
                ['Ready for approval', 'All evidence is in; decisions can start', 'No'],
                ['Awaiting approval', 'At least one required decision is open', 'No'],
                ['Approved for scheduled deployment', 'Every condition is met for this version and window', 'Yes, in that window'],
                ['Rejected or cancelled', 'Stopped by a person, with a reason', 'No; a new request is needed'],
              ],
            },
            {
              type: 'p',
              text: 'A readiness score can show progress, such as "11 of 12 complete." It must not decide. If the missing item is a critical security finding, 92% ready still means blocked. The decision screen should show the change, test and security results, open blockers, approvals, dependencies, window, recovery plan and owners. Check it all again just before release, because a window can close or a finding can appear after approval.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Recovery and rollback readiness',
      blocks: [
        {
          type: 'p',
          text: '"We can always roll back" is an assumption until someone has tried it. Recovery is several different actions, and each has limits:',
        },
        {
          type: 'table',
          caption: 'Five ways to recover, and where each one stops',
          head: ['Method', 'What it does', 'What it does not do'],
          rows: [
            ['Application rollback', 'Runs the previous version again', 'Undo data, schema or configuration changes'],
            ['Feature flag off', 'Hides the new behavior without a deployment', 'Help if the fault is outside the flagged code'],
            ['Database restoration', 'Returns data to an earlier point', 'Keep what was written since, unless you can replay it'],
            ['Infrastructure rollback', 'Reapplies the earlier definition', 'Bring back a deleted resource’s data'],
            ['Forward fix', 'Ships a correction', 'Act quickly, unless the fix is small and understood'],
          ],
        },
        {
          type: 'p',
          text: 'Platform rollback is narrower than its name suggests. In Kubernetes, "only the Deployment’s Pod template part is rolled back" ([Kubernetes docs](' + K8S + ')). AWS CodeDeploy rolls back by redeploying an earlier revision as a new deployment, and will not reverse actions taken by scripts in previous deployments ([AWS docs](' + AWS_CD + ')). LaunchDarkly describes a kill switch as a permanent flag "used to shut off tools or functionality in the case of an emergency" ([LaunchDarkly docs](' + LD_KILL + ')). It has to be built in before you need it.',
        },
      ],
      subsections: [
        {
          heading: 'Why database changes need their own check',
          blocks: [
            {
              type: 'p',
              text: 'Amazon’s engineers write that "the most common reason for not being able to roll back is a change of protocol," meaning a change in how data is stored or exchanged. Their answer is two deployments. First, every server learns to **read** the new format while still writing the old one. Only then does a second release start **writing** it. Each phase can be rolled back on its own, but not both together ([AWS](' + AWS_ROLLBACK + ')).',
            },
            {
              type: 'p',
              text: 'The same idea applies to schemas. Adding a column is usually compatible with the old version. Dropping or renaming one may not be, and a migration that deletes data cannot be undone without a copy. Ask one question for every migration: **will the previous version still work after this runs?** If the answer is no or unknown, application rollback is not your recovery plan.',
            },
          ],
        },
        {
          heading: 'What the workflow should require',
          blocks: [
            {
              type: 'list',
              items: [
                'The chosen recovery method, written steps and the last stable release identifier.',
                'A recovery owner who is available during the window, and who may authorize it.',
                'A recent backup or snapshot where data changes, with a restore that has been tested.',
                'Migration compatibility, stated by the engineer and confirmed by a reviewer.',
                'Recovery dependencies, such as another team that must act first, and who will be told.',
                'For higher-risk changes, the date and result of the last rehearsal.',
              ],
            },
            {
              type: 'p',
              text: 'A workflow can confirm that these exist and are recent. It cannot promise that recovery will work.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Deployment, verification and closure',
      blocks: [
        {
          type: 'p',
          text: 'Approval is the halfway point. What happens next decides whether your records describe reality.',
        },
      ],
      subsections: [
        {
          heading: 'Execution: the pipeline deploys, the workflow coordinates',
          blocks: [
            {
              type: 'p',
              text: 'The workflow passes the approved version, environment and change ID to your existing pipeline, then follows its status and links the logs. The CI/CD system or deployment controller does the deploying. Use a unique key per request so that a retry cannot start a second run, and have the pipeline refuse a version that differs from the approved one.',
            },
            {
              type: 'p',
              text: 'Treat silence as a problem. Kubernetes, for example, "takes no action on a stalled Deployment other than to report a status condition" ([Kubernetes docs](' + K8S + ')). Unless something reads that condition, a stuck rollout just sits there. Set a time limit and alert on it.',
            },
          ],
        },
        {
          heading: 'Post-deployment verification',
          blocks: [
            {
              type: 'p',
              text: 'A "deployment succeeded" message means the deployment tool finished. Verification asks production directly:',
            },
            {
              type: 'list',
              items: [
                '**Version:** the running version matches the approved one, on every instance or region.',
                '**Health:** health checks pass, critical endpoints respond and required services are reachable.',
                '**Behavior:** smoke tests pass, and error rate and latency stay within set limits.',
                '**Visibility:** new logs and metrics are arriving. An empty dashboard is not a healthy one.',
                '**Incidents:** no critical incident has opened on the service.',
              ],
            },
            {
              type: 'p',
              text: 'The engineering team sets the limits and how long to watch. A busy checkout may show a fault in minutes. A nightly job needs until morning. If a result is unknown when the time is up, the status is "not verified."',
            },
          ],
        },
        {
          heading: 'When a deployment fails',
          blocks: [
            {
              type: 'p',
              text: 'The pipeline may fail or time out, a migration may stop halfway, health checks may fail, or errors may rise later. The response follows the same order:',
            },
            {
              type: 'list',
              ordered: true,
              items: [
                '**Notify** the on-call engineer and the change owner.',
                '**Open or update an incident,** linked to the change.',
                '**Preserve the context:** version, time, logs, approvals and recent related changes.',
                '**Show the approved recovery plan.**',
                '**Ask an authorized person to decide:** roll back, turn off a flag, fix forward or wait.',
                '**Track the action** as its own deployment, with its own status.',
                '**Confirm service health** using the same checks.',
                '**Record the outcome.**',
              ],
            },
            {
              type: 'p',
              text: 'Some teams already let their deployment platform roll back automatically on a tested alarm. That is a fixed rule the team chose and validated. It is not the same as letting an AI model decide, in the moment, to reverse a production system.',
            },
          ],
        },
        {
          heading: 'Closure and audit history',
          blocks: [
            {
              type: 'p',
              text: 'Close the change only after verification. Keep the original request, approvals, test and security evidence, deployed version and time, execution and verification results, incidents, recovery actions and the closing decision under one change ID. Anyone should be able to follow the line from request to production outcome. The same records can support answers to customer [security questionnaires](/blog/ai-security-questionnaire-automation) about how you control change.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Three practical deployment scenarios',
      blocks: [
        {
          type: 'callout',
          title: 'These scenarios are fictional',
          text: 'Northlake Scheduling, its services, and every ID, time and figure below are invented to show the workflow. They are not Clickmasters customers or results.',
        },
      ],
      subsections: [
        {
          heading: 'Scenario 1: a routine application release',
          blocks: [
            {
              type: 'list',
              ordered: true,
              items: [
                '**Intake.** A developer merges a calendar filter. The pipeline builds version 4.12.0, and the workflow creates change CHG-2207. The separate "pipeline complete" event is recognized as the same release.',
                '**Classify.** One service, no data change, recovery used last month: routine.',
                '**Check.** Test and scan results arrive for 4.12.0. The peer review is on record. The service has alerts, a runbook and an on-call owner.',
                '**Authorize.** Written policy allows routine changes in business hours with no open conflicts. The workflow authorizes the existing pipeline to deploy.',
                '**Verify.** Production reports 4.12.0. Smoke tests pass and errors stay within limits for 30 minutes. CHG-2207 closes with its evidence.',
              ],
            },
            {
              type: 'p',
              text: 'Nobody filled in a form or chased an approval. The controls still ran.',
            },
          ],
        },
        {
          heading: 'Scenario 2: a higher-risk database migration',
          blocks: [
            {
              type: 'p',
              text: 'The billing team wants to merge two customer address columns into one. The migration flag and the billing service put the change at higher risk. The workflow asks for a database review, an application review and a recovery plan.',
            },
            {
              type: 'p',
              text: 'The plan says "redeploy the previous version." The database reviewer marks the migration as incompatible, because the previous version reads the old columns. The status becomes **blocked**, even though every test passed. The team splits the work: one release adds the new column and writes to both, and a later one removes the old columns once nothing reads them.',
            },
            {
              type: 'p',
              text: 'The first release still waits, because the last restore test is older than the team’s own limit. An engineer runs a restore and attaches the result. The service owner and database lead approve, and the change is booked for a quiet window. Another migration might need less than this, or more.',
            },
          ],
        },
        {
          heading: 'Scenario 3: the release passes, then production degrades',
          blocks: [
            {
              type: 'p',
              text: 'Version 7.3.1 of the notification service passes every check and deploys at 10:05. At 10:19, errors pass the team’s limit. The alert carries the service name, so the workflow links it to CHG-2291, which is still in its verification period.',
            },
            {
              type: 'p',
              text: 'The on-call engineer gets one message with the change, its owner, the error chart and the recovery plan. An incident opens. The plan lists two options: turn off the new batching flag, or redeploy 7.3.0. The errors come from batching, so the engineer chooses the flag and records why. By 10:31 errors are back within limits, and the workflow repeats the verification checks.',
            },
            {
              type: 'p',
              text: 'The change closes as "deployed, recovered," not "successful." The missing load test becomes a required check for that service.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Where AI helps and where rules and people decide',
      blocks: [
        {
          type: 'p',
          text: 'Most of this workflow is ordinary automation. "Block if the scan is missing" should give the same answer every time, so it belongs in a rule.',
        },
        {
          type: 'table',
          caption: 'Who or what should handle each task',
          head: ['Fixed rules', 'AI-assisted, with review', 'People only'],
          rows: [
            ['Pipeline status and mandatory tests', 'Summarizing change descriptions and release notes', 'Approving high-impact changes'],
            ['Approval routing and escalation timers', 'Extracting details from free-text tickets', 'Granting security exceptions'],
            ['Window, freeze and dependency checks', 'Pointing out evidence that may be missing', 'Accepting business or residual risk'],
            ['Required evidence and scan policy', 'Summarizing long test reports for a reviewer', 'Authorizing recovery where policy requires it'],
            ['Notifications and audit logging', 'Drafting incident and post-deployment reports', 'Setting incident severity'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Link every AI statement to its source,** so a reviewer can open the test run or ticket behind it.',
            '**Send low-confidence output to a person,** using a threshold tested on your own past changes.',
            '**Let AI add questions, never remove them.** It can flag a gap. It cannot mark a check as passed.',
            '**Plan for no AI.** If the model is unavailable, reviewers read the original records and the gates still work.',
          ],
        },
        {
          type: 'p',
          text: 'A summary that says "all tests passed" is not a test result. If the change being released is itself an AI agent, it needs different tests first, covered in our [AI agent evaluation checklist](/blog/ai-agent-evaluation-checklist).',
        },
      ],
    },
    {
      heading: 'Integration architecture for a CI/CD approval workflow',
      blocks: [
        {
          type: 'figure',
          src: `${IMG}/architecture.svg`,
          alt: 'Deployment readiness integration architecture: a readiness workflow sits between the tools that produce evidence and the systems that act. Evidence comes from code and CI/CD tools such as GitHub, GitLab, Jenkins or Azure DevOps, from change records in Jira or ServiceNow, and from test and security scanning tools, by webhook, API or scheduled sync. The workflow layer ignores duplicate events, matches change, commit and artifact, checks evidence against the rules, routes approvals to people and logs every decision. It exchanges updates with the CI/CD system, which runs the deployment, and with change records, team chat, monitoring, the incident tool and feature flags. If a status is missing or in conflict, the deployment stays blocked and an owner is alerted.',
          width: 960,
          height: 1550,
          caption: 'The workflow coordinates. The CI/CD system deploys.',
        },
        {
          type: 'table',
          caption: 'Who is responsible for what',
          head: ['Function', 'Examples', 'Responsible for'],
          rows: [
            ['Workflow orchestration', 'A workflow platform or custom service', 'Collecting evidence, routing decisions, keeping records in step'],
            ['CI/CD execution', 'GitHub Actions, GitLab, Jenkins, Azure DevOps', 'Building, testing and deploying'],
            ['Change governance', 'ServiceNow, Jira', 'The official change record and policy'],
            ['Monitoring', 'Observability and cloud monitoring tools', 'What production is doing now'],
            ['Incident management', 'On-call and incident tools', 'Response, severity and timeline'],
            ['Feature flags', 'LaunchDarkly and similar', 'Who sees a feature after it is deployed'],
          ],
        },
        {
          type: 'p',
          text: 'Check for a direct integration first. Microsoft documents a ServiceNow check for Azure Pipelines that can create a change request, hold the stage until the change reaches the state you choose, and update the request after deployment ([Microsoft Learn](' + ADO_SNOW + ')). If that covers your process, you may not need another layer. One earns its place when evidence and approvals cross several tools. Connections vary by product, plan and version, so confirm them before you design.',
        },
        {
          type: 'p',
          text: '**Webhooks** report events as they happen. **APIs** read details and write decisions. **Scheduled syncs** catch what was missed. Build in these safeguards:',
        },
        {
          type: 'list',
          items: [
            '**Shared identifiers.** Carry the change ID, commit, build number and artifact digest through every system, and map environment names. "prod," "production" and "live" may be one place or three.',
            '**One owner per status.** Deployment status comes from the CI/CD system and change status from the change tool. Others receive copies.',
            '**Safe retries.** Retry failed calls a limited number of times, then alert. A retry must never start a second deployment.',
            '**Conflict handling.** If two systems disagree, block and ask. Our guide to [data reconciliation between systems](/blog/data-reconciliation-between-systems) covers finding mismatches on a schedule.',
            '**Least access.** The workflow should be able to request a production deployment, not change the pipeline or hold production credentials.',
            '**A full log** of every event, decision, override and bypass.',
          ],
        },
        {
          type: 'p',
          text: 'Connecting these systems reliably is the core of our [data and integration services](/services/data-and-integration). If you are releasing low-code workflows rather than software, see environments and pipelines in our guide to [enterprise workflow automation](/products/ai-workflow-business-process-automation/enterprise-workflow-automation).',
        },
      ],
    },
    {
      heading: 'Deployment readiness checklist',
      blocks: [
        {
          type: 'p',
          text: 'Use this as a starting point. Remove what does not apply, add what your architecture, risk and policies require, and keep a shorter version for routine changes.',
        },
        {
          type: 'table',
          caption: 'An illustrative deployment readiness checklist',
          head: ['Category', 'Verify', 'Evidence'],
          rows: [
            ['Change record', 'Owner, scope and affected service identified', 'Change ID and linked commits'],
            ['Build', 'Correct artifact and version available', 'Artifact digest'],
            ['Testing', 'Required suites completed on this version', 'Test report with counts, including skipped tests'],
            ['Security', 'Required scans reviewed', 'Scan results; any exception, with approver and expiry'],
            ['Dependencies', 'Upstream and downstream impact understood', 'Linked changes and their status'],
            ['Infrastructure', 'Target environment ready', 'Configuration and capacity check'],
            ['Operations', 'Monitoring, alerts and runbook available', 'Links, and a named on-call owner'],
            ['Recovery', 'Suitable procedure documented and compatible with the data', 'Steps, owner, last rehearsal or restore test'],
            ['Approvals', 'Required decisions recorded for this version', 'Name, role, time and conditions'],
            ['Scheduling', 'Window confirmed with no open conflict', 'Calendar entry and freeze check'],
            ['Execution', 'Deployment status recorded', 'Pipeline run and logs'],
            ['Verification', 'Post-deployment checks completed', 'Running version, smoke tests, error rate and latency'],
          ],
        },
      ],
    },
    {
      heading: 'KPIs for production release governance',
      blocks: [
        {
          type: 'p',
          text: 'Use one period, such as a month, and one definition of a deployment. Two of these measures use DORA’s current names: **change fail rate** and **failed deployment recovery time**, which it defines as "the time it takes to recover from a deployment that fails and requires immediate intervention" ([DORA](' + DORA_METRICS + ')).',
        },
        {
          type: 'table',
          caption: 'Definitions and formulas',
          head: ['KPI', 'Formula', 'Note'],
          rows: [
            ['Readiness lead time', 'Sum of (approved for deployment − request created) ÷ changes approved', 'Report the median too, by risk level'],
            ['Approval cycle time', 'Sum of (decision − approval requested) ÷ decisions made', 'Show approvals still waiting beside it'],
            ['Complete evidence rate', 'Deployments with all required evidence before release ÷ all deployments', 'Evidence added later does not count'],
            ['Blocked before execution', 'Requests blocked at least once ÷ all requests', 'Neither high nor low is good by itself; read the reasons'],
            ['Deployment success rate', 'Deployments completed and verified ÷ deployments started', 'A finished pipeline alone does not count'],
            ['Change fail rate', 'Deployments needing immediate intervention ÷ all deployments', 'DORA measure'],
            ['Failed deployment recovery time', 'Sum of (service restored − failure began) ÷ failed deployments recovered', 'Often called mean time to recovery'],
            ['Verification completion', 'Deployments with all post-deployment checks recorded ÷ all deployments', 'Unknown results count as incomplete'],
            ['Emergency change share', 'Emergency changes ÷ all changes', 'A rise may mean people avoid the normal route'],
            ['Recovery frequency', 'Deployments that used any recovery method ÷ all deployments', 'Split by method'],
            ['Deployment-related incident rate', 'Incidents linked to a deployment ÷ all deployments', 'Depends on alerts being linked to changes'],
          ],
        },
        {
          type: 'p',
          text: 'Read them together. Faster approvals are no gain if change fail rate rises because reviewers stopped reading. Do not turn them into targets for comparing teams, which DORA warns against. We give no benchmarks here, because your baseline is the useful comparison. Our [AI reporting automation](/services/ai-reporting-automation) service builds this kind of report from system records.',
        },
      ],
    },
    {
      heading: 'Common implementation failures',
      blocks: [
        {
          type: 'table',
          caption: 'Fourteen failures and how to prevent them',
          head: ['Failure', 'Prevention'],
          rows: [
            ['Treating a green pipeline as full readiness', 'Make it one check among several'],
            ['One checklist for every deployment', 'Set requirements by risk level and change type'],
            ['Letting missing evidence pass', 'Treat missing as blocked'],
            ['Unknown service dependencies', 'Keep a service catalog with owners; update it after incidents'],
            ['Stale deployment records', 'Recheck status from the source just before release'],
            ['Too many people with approval or bypass rights', 'Limit by role, review regularly, log each bypass'],
            ['Treating scheduling as authorization', 'Keep two statuses, set by different events'],
            ['No verified recovery plan', 'Require a method, an owner and a rehearsal date by risk'],
            ['Assuming every database change is reversible', 'Ask whether the previous version still works after the migration'],
            ['Duplicate pipeline runs', 'Give each approved request one key, and refuse a second run with it'],
            ['Alerts not linked to changes', 'Put service and version on alerts; match them to recent deployments'],
            ['Treating AI summaries as proof', 'Gates read source systems, never summaries'],
            ['Not checking the version in production', 'Ask production, and compare with the approved version'],
            ['Closing before verification', 'Allow closure only from the verified status, or with a recorded outcome'],
          ],
        },
      ],
    },
    {
      heading: 'Checklists, CI/CD, ITSM and workflow automation compared',
      blocks: [
        {
          type: 'table',
          caption: 'Five approaches to deployment readiness',
          head: ['Approach', 'Strength', 'Limitation'],
          rows: [
            ['Manual checklist', 'Flexible and simple', 'Evidence and approvals can become fragmented'],
            ['CI/CD pipeline alone', 'Automates build, test and deployment', 'May not cover every cross-functional requirement'],
            ['ITSM change management', 'Change records, risk review and approval', 'May need DevOps integrations for technical evidence'],
            ['Workflow automation', 'Connects checks, approvals, notifications and updates', 'Depends on reliable integrations and clear rules'],
            ['AI-assisted readiness workflow', 'Interprets unstructured information and prepares summaries', 'Cannot replace verified controls or authorized decisions'],
          ],
        },
        {
          type: 'p',
          text: 'These work together, and workflow automation does not replace the DevOps or ITSM tools under it. One team with one service and good tests may need only its platform’s gates and a short checklist. No approach guarantees a safe deployment. A change can meet every rule and still fail in a way nobody predicted, which is why verification and recovery matter.',
        },
      ],
    },
    {
      heading: 'How to implement it in phases',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Map the current process.** Trace five recent deployments, including one that went badly.',
            '**List deployment types and risk levels.**',
            '**Set the required checks for each,** with the smallest list you would defend.',
            '**Name the authoritative source** for every status.',
            '**Agree who approves what,** with backups.',
            '**Connect CI/CD and change records** on a shared change ID.',
            '**Bring in test, security and monitoring evidence.**',
            '**Build the readiness decision and escalations.** Run it in report-only mode first and compare its answers with what your team decides.',
            '**Test the failures.** Send an event twice, remove a test report, change the version after approval, let an approval expire and disconnect the scanner. Each should end in a block and an alert.',
            '**Pilot with a few services.**',
            '**Review outcomes,** including blocks that turned out to be wrong.',
            '**Expand gradually.**',
          ],
        },
        {
          type: 'p',
          text: 'Start with one deployment type and a few controls that always work. If a gate blocks good changes for bad reasons, people will find a way around it. Decide early how emergency changes work, too: fewer steps before release, a named approver, and a full review afterward. Once the workflow is live, [monitor it](/blog/ai-automation-monitoring) like any other production system.',
        },
      ],
    },
    {
      heading: 'How Clickmasters can help',
      blocks: [
        {
          type: 'p',
          text: 'Clickmasters is an automation implementation partner. We do not sell a CI/CD tool or a deployment platform, and your engineers keep control of production. We connect the DevOps and ITSM systems you already use. That can include collecting readiness evidence, routing approvals, keeping change records in step, sending notifications and escalations, reporting, and AI help with unstructured tickets and reports.',
        },
        {
          type: 'p',
          text: 'The company was founded in 2022 and has delivered more than 1,000 projects across the wider business. Those span many services and industries, and they are not all DevOps or deployment projects. This work fits our [AI workflow automation services](/services/ai-workflow-automation). If approval rules and ownership are still unclear, [business process automation](/services/business-process-automation) is the better first step.',
        },
        {
          type: 'callout',
          title: 'Start with your last five deployments',
          text: 'Bring them to a [free automation audit](/free-automation-audit). We will trace where the evidence lived, who approved what and what was checked afterward. Then we will tell you which gaps your current tools can close on their own, and where production deployment readiness automation would help.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is production deployment readiness automation?',
      answer:
        'It is a workflow that gathers the test, security, operational, approval and recovery evidence for one software change, checks it against your rules and allows deployment only when every mandatory condition is met. After release, it confirms the running version and service health, then closes the change record.',
    },
    {
      question: 'Is a successful CI/CD pipeline enough to deploy to production?',
      answer:
        'It can be for a low-risk change, if your policy says so and the pipeline covers every required check. For other changes, a green pipeline does not show that security review is finished, on-call is informed, dependencies are ready or the recovery plan works.',
    },
    {
      question: 'What should a deployment readiness checklist include?',
      answer:
        'Most cover the change record, build artifact, tests, security, dependencies, infrastructure, monitoring and runbooks, recovery plan, approvals, schedule, deployment status and post-deployment verification. Each item should have evidence tied to the exact version, and the list should vary with risk.',
    },
    {
      question: 'Does every production change need manual approval?',
      answer:
        'No. Many teams release routine changes on peer review and automated checks under a written policy, and keep named approvers for higher-risk changes. Your own governance, contracts or regulations may require more. A missing response should never count as approval.',
    },
    {
      question: 'Can every deployment be rolled back?',
      answer:
        'No. Redeploying an earlier version does not undo data or schema changes, and the old version may not work with the new structure. Options also include turning off a feature flag, restoring data, reversing infrastructure or fixing forward. Choose and test the method before release.',
    },
    {
      question: 'Can AI approve a production deployment?',
      answer:
        'It should not approve high-impact changes. AI can summarize a change, extract details from tickets and point out missing evidence. Gates should read verified results from the source systems, and authorized people should own risk acceptance, security exceptions and critical approvals.',
    },
  ],
  related: [
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/blog/ai-automation-monitoring', label: 'AI automation monitoring' },
    { href: '/blog/it-service-request-fulfillment-automation', label: 'IT service request fulfillment automation' },
    { href: '/blog/user-access-review-automation', label: 'User access review automation' },
  ],
  sources: [
    { label: 'GitHub Docs: Deployments and environments', url: GH_ENV, checked: '2027-01-01' },
    { label: 'GitHub Docs: Best practices for using webhooks', url: GH_HOOKS, checked: '2027-01-01' },
    { label: 'GitHub Docs: Artifact attestations', url: GH_ATTEST, checked: '2027-01-01' },
    { label: 'GitLab Docs: Deployment approvals', url: GL_APPROVE, checked: '2027-01-01' },
    { label: 'GitLab Docs: Releases (deploy freeze)', url: GL_RELEASES, checked: '2027-01-01' },
    { label: 'GitLab Docs: Deployment safety', url: GL_SAFETY, checked: '2027-01-01' },
    { label: 'Microsoft Learn: Pipeline deployment approvals (Azure Pipelines)', url: ADO_CHECKS, checked: '2027-01-01' },
    { label: 'Microsoft Learn: Integrate with ServiceNow change management', url: ADO_SNOW, checked: '2027-01-01' },
    { label: 'Jenkins: Pipeline syntax (input directive)', url: JENKINS, checked: '2027-01-01' },
    { label: 'Kubernetes: Deployments', url: K8S, checked: '2027-01-01' },
    { label: 'AWS CodeDeploy: Redeploy and roll back a deployment', url: AWS_CD, checked: '2027-01-01' },
    { label: 'AWS: Ensuring rollback safety during deployments', url: AWS_ROLLBACK, checked: '2027-01-01' },
    { label: 'AWS: Operational Readiness Reviews', url: AWS_ORR, checked: '2027-01-01' },
    { label: 'LaunchDarkly docs: Kill switch flags', url: LD_KILL, checked: '2027-01-01' },
    { label: 'DORA: Software delivery performance metrics', url: DORA_METRICS, checked: '2027-01-01' },
    { label: 'DORA: Streamlining change approval', url: DORA_APPROVAL, checked: '2027-01-01' },
  ],
};
