// content/blog/production-deployment-readiness-automation.ts
// Research, keyword map, overlap check and sources: content/seo-content/blog-production-deployment-readiness-automation-seo/README.md
// Images: hand-written SVG in public/images/blog/production-deployment-readiness-automation/ (the WebP generator could not be run
// when this was written). No ogImage yet, so the site's default share image is used; scripts/content-images/pages/
// blog-production-deployment-readiness-automation.mjs renders og.webp.
// Primary keyword: "production deployment readiness checklist" (a real Google US suggestion; the same phrase with "automation" has
// none, so automation is the angle and the slug, not the title). Say "production" or "software": plain "deployment readiness" is
// mostly US military searches. No volume, difficulty or CPC was available and none is stated.
// Angle: a usable checklist, then the workflow that runs it for one software change: evidence tied to one version, approvals,
// gates that fail open or closed, recovery, and proof of what is running afterward. Not a CI/CD tutorial, tool comparison, flag
// guide or general change management guide.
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
const SRE_CANARY = 'https://sre.google/workbook/canarying-releases/';
const DD_GATES = 'https://docs.datadoghq.com/deployment_gates/';
const AWS_RISK = 'https://docs.aws.amazon.com/devopsagent/latest/userguide/code-change-risk-analysis-reviewing-code-changes.html';
const NIST_CM3 = 'https://csf.tools/reference/nist-sp-800-53/r5/cm/cm-3/cm-3-2/';

const IMG = '/images/blog/production-deployment-readiness-automation';

export const productionDeploymentReadinessAutomation: BlogArticle = {
  slug: 'production-deployment-readiness-automation',
  title: 'Production Deployment Readiness Checklist | Clickmasters',
  metaDescription:
    'Production deployment readiness checklist with go/no-go criteria, approval gates in GitHub, GitLab and Azure DevOps, rollback rules and how to automate it.',
  keywords:
    'production deployment readiness checklist, production deployment checklist, production deployment readiness automation, go no go criteria, CI/CD approval gates, deployment approval process, rollback vs roll forward, post deployment verification, production readiness review',
  banner: {
    src: `${IMG}/banner.svg`,
    alt: 'Release stopped at a closed gate: build, test and scan passed, but the recovery plan is missing',
    width: 1280,
    height: 420,
  },
  h1: 'Production Deployment Readiness: The Checklist and How to Automate It',
  excerpt:
    'A green pipeline shows that the pipeline finished, not that the change is ready. A before, during and after checklist, go/no-go criteria, the approval gates that quietly let changes through, and a workflow that runs it all.',
  category: 'AI Workflow Automation',
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
  readMinutes: 32,
  intro: [
    'The pipeline is green. Every test passed, and the release goes out at 4 p.m. At 4:20 the error rate climbs. The on-call engineer did not know a release was planned. The migration changed a column that the previous version still reads, so redeploying that version would make things worse. The security review was still open in another tool.',
    'Nothing was wrong with the pipeline. It answered the question it was built to answer: did these jobs finish? **Production deployment readiness** is a different question: does this change meet our technical, security, operational, approval and recovery requirements, and can we prove it? It is worth asking. Google reports that in its own experience "a majority of incidents are triggered by binary or configuration pushes" ([Google SRE Workbook](' + SRE_CANARY + ')).',
    'This guide starts with a checklist you can copy today. It then shows how to automate it around the pipeline you already have. It is written for DevOps and platform teams, engineering and release managers, IT operations, security teams and CTOs.',
  ],
  keyTakeaways: [
    '**A green pipeline is one piece of evidence,** not a decision to release.',
    '**Missing is not passing.** An absent test report, scan or approval should block the change like a failure does.',
    '**Check what each gate does when it has no answer.** Some widely used tools let the change through.',
    '**Tie every check and approval to one exact version.** If the version changes, they no longer apply.',
    '**Decide how you would recover before you deploy.** Not every change can be rolled back.',
    '**Finish with proof from production,** not with a "deployment succeeded" message.',
  ],
  sections: [
    {
      heading: 'What is production deployment readiness?',
      blocks: [
        {
          type: 'p',
          text: 'Production deployment readiness means that one specific software change has met every requirement you set for going live: it is built, tested, secured, approved, supportable and recoverable, with evidence for each. **Production deployment readiness automation** is the workflow that collects that evidence, checks it against your rules, sends open decisions to the right people and releases the change only when every mandatory condition is met. Afterward, it confirms what is running.',
        },
        {
          type: 'p',
          text: 'Teams usually need the automation when the facts live in different tools. Tests are in the pipeline, findings are in a scanner, approval is in a chat thread, the change record is in Jira or ServiceNow, and the rollback plan is in someone’s head. Approvals get chased by hand, two teams book the same window, and an audit means rebuilding the story from five systems.',
        },
      ],
      subsections: [
        {
          heading: 'Deployment readiness, release readiness and production readiness review',
          blocks: [
            {
              type: 'p',
              text: 'These terms overlap, and teams use them differently. This is how we separate them here:',
            },
            {
              type: 'table',
              caption: 'Three reviews with different questions',
              head: ['Term', 'Question', 'When'],
              rows: [
                ['Production readiness review (PRR), or operational readiness review', 'Is this service fit to run and support in production?', 'Before a service launches, and again when it changes a lot'],
                ['Release readiness', 'Is this version good enough for customers, including quality, documentation and support?', 'Before each release'],
                ['Deployment readiness', 'May this exact change go to production now, and can we recover if it fails?', 'Before every production deployment'],
              ],
            },
            {
              type: 'p',
              text: 'AWS runs a form of the first one. Its Operational Readiness Review turns lessons from incidents into "curated questions with best practices guidance" ([AWS](' + AWS_ORR + ')). A service can pass that review in March and still receive an unsafe change in June, so mature teams do both.',
            },
          ],
        },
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
          ],
        },
      ],
    },
    {
      heading: 'Production deployment readiness checklist',
      blocks: [
        {
          type: 'p',
          text: 'Use this as a template. Select the tables and paste them into Excel, Google Sheets or your ticket, then add an owner and a status column. Remove what does not apply, add what your architecture, risk and policies require, and keep a shorter version for routine changes. An item is done when its evidence exists, not when someone ticks it.',
        },
      ],
      subsections: [
        {
          heading: 'Before deployment',
          blocks: [
            {
              type: 'table',
              caption: 'Pre-deployment checklist',
              head: ['Category', 'Verify', 'Evidence', 'Checked by'],
              rows: [
                ['Change record', 'Owner, scope and affected service identified', 'Change ID and linked commits', 'Automated'],
                ['Build', 'Correct artifact and version available', 'Artifact digest', 'Automated'],
                ['Testing', 'Required suites completed on this version', 'Report with counts, including skipped tests', 'Automated'],
                ['Security', 'Required scans reviewed', 'Scan results; any exception, with approver and expiry', 'Automated; exceptions by a person'],
                ['Database', 'Previous version still works after the migration', 'Migration review, and a tested restore if data changes', 'Person'],
                ['Dependencies', 'Upstream and downstream impact understood', 'Linked changes and their status', 'Automated, if recorded'],
                ['Infrastructure', 'Target environment, configuration and capacity ready', 'Configuration comparison and capacity check', 'Automated'],
                ['Operations', 'Monitoring, alerts and runbook available', 'Links, and a named on-call owner', 'Automated; runbook quality by a person'],
                ['Recovery', 'Method chosen, written and rehearsed where risk requires it', 'Steps, owner, last rehearsal, trigger to use it', 'Person'],
                ['Approvals', 'Required decisions recorded for this version', 'Name, role, time and conditions', 'Person; counted automatically'],
                ['Scheduling', 'Window confirmed with no open conflict or freeze', 'Calendar entry and freeze check', 'Automated'],
              ],
            },
          ],
        },
        {
          heading: 'During deployment',
          blocks: [
            {
              type: 'table',
              caption: 'Deployment checklist',
              head: ['Category', 'Verify', 'Evidence', 'Checked by'],
              rows: [
                ['Final check', 'Nothing has changed since approval', 'Same version, no new blocker, window still open', 'Automated'],
                ['People', 'The recovery owner is available now', 'Acknowledgment in the change record', 'Person'],
                ['Execution', 'Deployment status recorded', 'Pipeline run and logs', 'Automated'],
                ['Exposure', 'Each rollout stage is healthy before the next one', 'Metrics for the new version beside the old one', 'Automated, with a person able to stop it'],
              ],
            },
          ],
        },
        {
          heading: 'After deployment',
          blocks: [
            {
              type: 'table',
              caption: 'Post-deployment checklist',
              head: ['Category', 'Verify', 'Evidence', 'Checked by'],
              rows: [
                ['Version', 'The approved version is running everywhere', 'Version reported by every instance or region', 'Automated'],
                ['Verification', 'Smoke tests pass; errors and latency stay within limits', 'Results for the full watch period', 'Automated'],
                ['Business check', 'A key action still works, such as sign-in or checkout', 'Completed test, or normal volume', 'Automated or person'],
                ['Closure', 'Outcome recorded and follow-ups assigned', 'Closed change with its evidence', 'Person, or policy for routine changes'],
              ],
            },
          ],
        },
        {
          heading: 'Go/no-go criteria examples',
          blocks: [
            {
              type: 'p',
              text: 'A checklist lists the facts. Go/no-go criteria say what each fact means for the decision. Agree on them before the release, when nobody is under pressure. These are examples, not industry standards:',
            },
            {
              type: 'table',
              caption: 'Example go/no-go criteria for a production deployment',
              head: ['Area', 'Go', 'Go with conditions', 'No-go'],
              rows: [
                ['Tests', 'All required suites passed on this version', 'A known, unrelated failure, accepted by a named owner', 'A required suite failed, was skipped or is missing'],
                ['Security', 'No open finding above your limit', 'An approved exception with an expiry date', 'A critical finding, or no scan of this version'],
                ['Recovery', 'Method proven on a recent release', 'Forward fix only, with specialists on hand', 'Nobody can say how you would recover'],
                ['Operations', 'Alerts reach a named person', 'Extra staff watching while one alert is added', 'No alerts, or no on-call owner'],
                ['Schedule', 'Window open, no conflicts', 'Shared window, agreed by both owners', 'Freeze in force, or a dependency is not live'],
              ],
            },
            {
              type: 'p',
              text: '"Go with conditions" needs the most care. Give each condition an owner and a deadline, and turn it into a check. Otherwise it is a no-go that someone talked their way past.',
            },
          ],
        },
        {
          heading: 'A completed example',
          blocks: [
            {
              type: 'table',
              caption: 'Readiness record for a fictional release',
              head: ['Field', 'Value'],
              rows: [
                ['Change', 'CHG-2214: booking service 5.8.0, commit 9f3c1ab'],
                ['Risk', 'Standard: user-facing, no data change'],
                ['Tests', '1,204 passed, 0 failed, 3 skipped (reviewed by QA)'],
                ['Security', 'Image scanned today; no critical or high findings'],
                ['Recovery', 'Turn off the new-calendar flag; fallback is version 5.7.2'],
                ['Recovery trigger', 'Booking errors above the team’s limit for five minutes'],
                ['Approvals', 'Peer review and service owner, both for 5.8.0'],
                ['Open item', 'On-call owner not confirmed for the window'],
                ['Decision', '**Blocked** until on-call is confirmed'],
              ],
            },
            {
              type: 'p',
              text: 'Almost everything here is green. The record still says blocked, and it says why in one line. That is the output you want from the process.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How to automate deployment readiness, step by step',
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
          text: 'The operations row is the easiest one to skip, because the pipeline passes without it. Readiness includes being able to notice a problem and respond to it. If a new endpoint has no alert, customers will report the fault before your tools do.',
        },
        {
          type: 'p',
          text: 'These checks cover the change you are about to release. Insecure settings already live in your cloud accounts need their own process, which our guide to [cloud misconfiguration remediation](/blog/cloud-security-misconfiguration-remediation-automation) describes.',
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
          heading: 'Deployment approval in GitHub, GitLab, Azure DevOps and Jenkins',
          blocks: [
            {
              type: 'p',
              text: 'Use built-in deployment gates first, and read the small print:',
            },
            {
              type: 'table',
              caption: 'Approval behavior that surprises teams (official docs, read January 1, 2027)',
              head: ['Platform', 'Useful feature', 'Know this'],
              rows: [
                ['GitHub Actions', 'Environments with required reviewers', `On Free, Pro and Team plans, required reviewers "are only available for public repositories." You can list up to six, but one approval is enough, and administrators can bypass the rules by default ([docs](${GH_ENV}))`],
                ['GitLab', 'Deployment approvals on protected environments (Premium and Ultimate)', `"Deployment approval doesn’t automatically start the corresponding deployment job." By default, the person who triggered the pipeline cannot approve it ([docs](${GL_APPROVE}))`],
                ['Azure DevOps', 'Approvals and checks, including business hours, REST calls and Azure Monitor alerts', `If a group is the approver, one member is enough. Administrators of the resource can bypass a check, and the bypass is shown ([docs](${ADO_CHECKS}))`],
                ['Jenkins', 'The input directive pauses a stage', `Without a submitter list, any user can respond ([docs](${JENKINS}))`],
              ],
            },
            {
              type: 'p',
              text: 'The first row catches many growing companies. With a private repository on the GitHub Team plan, there is no required-reviewer gate to switch on. And if policy says both security **and** the service owner must approve, listing both as GitHub reviewers does not enforce it. Something has to count the two decisions separately. Review who holds bypass and approval rights on a schedule as well, as covered in our guide to [user access reviews](/blog/user-access-review-automation).',
            },
          ],
        },
        {
          heading: 'Does your gate fail open or fail closed?',
          blocks: [
            {
              type: 'p',
              text: 'Ask this about every automated gate: **what happens when it has no answer?** A gate that fails closed stops the change. A gate that fails open lets it through, often with a green mark that looks like a pass. The defaults differ:',
            },
            {
              type: 'table',
              caption: 'What happens without a clear answer (official docs, read January 1, 2027)',
              head: ['Gate', 'Situation', 'Documented result', 'Effect'],
              rows: [
                ['Datadog Deployment Gates, monitor rule', 'A monitor has no data', `The rule fails ([docs](${DD_GATES}))`, 'Closed'],
                ['Datadog Deployment Gates, dry run', 'Any result', `The gate "always returns pass to your pipeline" ([docs](${DD_GATES}))`, 'Open, by design'],
                ['AWS Ops Agent (formerly DevOps Agent), code change risk analysis', 'The review fails, times out or is canceled', `AWS says "the status passes and a comment asks you to review the change manually" ([docs](${AWS_RISK}))`, 'Open'],
                ['Azure Pipelines approval', 'Nobody responds in time', `The stage is skipped ([docs](${ADO_CHECKS}))`, 'Closed'],
                ['GitLab deploy freeze', 'The job does not test the freeze variable', `The job runs ([docs](${GL_RELEASES}))`, 'Open'],
              ],
            },
            {
              type: 'p',
              text: 'The AWS entry deserves a closer look, because AI release reviews are new and easy to trust. Its status fails only when the recommendation is BLOCK. AWS lists "Insufficient Data" as another possible recommendation, and that one passes. This can be a sensible choice for an advisory reviewer. It is a poor choice for the only gate before production. Read the recommendation itself, and treat "no answer" as blocked in your own workflow.',
            },
          ],
        },
        {
          heading: 'Emergency changes and hotfixes',
          blocks: [
            {
              type: 'p',
              text: 'Some changes cannot wait for the full process. Without an official fast route, people will invent one. Define it in advance:',
            },
            {
              type: 'list',
              items: [
                '**What qualifies.** A live outage or an actively exploited vulnerability does. A missed deadline does not.',
                '**Who can authorize it,** with a backup, and how the decision is recorded at the time. A chat message linked to the change can be enough.',
                '**What is never skipped.** Keep a second person, a known version, a recovery method and post-deployment verification.',
                '**What happens afterward.** Run the skipped checks, review the change within a deadline you set, and link it to the incident.',
                '**How often it is used.** A growing share of emergency changes may mean the normal route is too slow.',
              ],
            },
          ],
        },
        {
          heading: 'Audit evidence and separation of duties',
          blocks: [
            {
              type: 'p',
              text: 'If you follow NIST SP 800-53, control enhancement CM-3(2) asks you to "test, validate, and document changes to the system before finalizing the implementation" ([CM-3(2)](' + NIST_CM3 + ')). SOC 2 has a change management criterion too, CC8.1. Neither one names a tool. Expect to show, for a sample of production changes, the request, the review, the test results, the approval and the deployment record. That is easier when one change ID connects them. Ask your auditor what they will accept, especially for automated approvals and small teams.',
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
          heading: 'Rollback vs roll forward: which one to plan for',
          blocks: [
            {
              type: 'p',
              text: 'Rolling back returns to a version you know. Rolling forward ships a new version that corrects the fault. Under pressure, rollback is usually the calmer choice, because the old version has already run in production. But that only holds if the data still fits it.',
            },
            {
              type: 'table',
              caption: 'Choosing between rollback and roll forward',
              head: ['Situation', 'Lean toward'],
              rows: [
                ['Cause unknown, customers affected, no data change', 'Rollback'],
                ['Fault sits behind a feature flag', 'Turn the flag off, then decide'],
                ['Migration already ran and the old version cannot read the new data', 'Roll forward, or restore if the data is damaged'],
                ['Cause clear, and the fix is small and tested', 'Roll forward'],
                ['Other systems already depend on the new behavior', 'Roll forward, with their owners'],
                ['The old version has a serious security hole', 'Roll forward, or limit access while you fix it'],
              ],
            },
            {
              type: 'p',
              text: 'Write down the trigger as well as the method: which measure, what limit, for how long, and who decides. "Errors look high" starts a debate. "Checkout errors above our limit for five minutes" starts a recovery.',
            },
          ],
        },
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
            {
              type: 'p',
              text: 'For higher-risk changes, verify in stages. Google defines canarying as "a partial and time-limited deployment of a change in a service and its evaluation," and suggests choosing a few metrics, "perhaps no more than a dozen," that reflect what users experience ([Google SRE Workbook](' + SRE_CANARY + ')). A canary limits who is affected. It does not replace the checks before it, and it does not undo a shared database change.',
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
          text: 'Start with one deployment type and a few controls that always work. If a gate blocks good changes for bad reasons, people will find a way around it. Once the workflow is live, [monitor it](/blog/ai-automation-monitoring) like any other production system.',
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
      question: 'What is the difference between production readiness and deployment readiness?',
      answer:
        'Production readiness usually describes a whole service: can it be run, monitored and supported? Deployment readiness describes one change: may this exact version go live now, and can you recover if it fails? A service can be production ready while a particular change to it is not ready to deploy.',
    },
    {
      question: 'Is a successful CI/CD pipeline enough to deploy to production?',
      answer:
        'It can be for a low-risk change, if your policy says so and the pipeline covers every required check. For other changes, a green pipeline does not show that security review is finished, on-call is informed, dependencies are ready or the recovery plan works.',
    },
    {
      question: 'What should a production deployment checklist include?',
      answer:
        'Before deployment: change record, build, tests, security, database compatibility, dependencies, infrastructure, monitoring, recovery plan, approvals and schedule. During: a final check, execution status and staged exposure. After: running version, smoke tests, error rate, latency and closure. Tie the evidence to the exact version.',
    },
    {
      question: 'Who should make the go/no-go decision?',
      answer:
        'One named person, usually the service owner or release manager, using criteria agreed in advance. Security, QA, operations and the business supply evidence or approvals in their own areas. For routine changes, a written policy can make the decision automatically when every required check passes.',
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
    { label: 'Google SRE Workbook: Canarying releases', url: SRE_CANARY, checked: '2027-01-01' },
    { label: 'Datadog Docs: Deployment Gates', url: DD_GATES, checked: '2027-01-01' },
    { label: 'AWS Ops Agent: Reviewing code changes', url: AWS_RISK, checked: '2027-01-01' },
    { label: 'NIST SP 800-53 Rev. 5, CM-3(2) (CSF Tools copy)', url: NIST_CM3, checked: '2027-01-01' },
  ],
};
