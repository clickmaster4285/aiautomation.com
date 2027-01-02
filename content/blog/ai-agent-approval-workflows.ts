// content/blog/ai-agent-approval-workflows.ts
// Research, keyword evidence, competitor notes, overlap check and sources:
// content/seo-content/blog-ai-agent-approval-workflows-seo/README.md
// Images: hand-written SVG in public/images/blog/ai-agent-approval-workflows/. No ogImage, so the site default is used.
// Primary keyword: "ai agent approval workflow", with "ai agent permissions", "ai agent authorization", "ai agent human
// approval" and "ai agent access control" (Google US autocomplete). No volume, difficulty or CPC was available; none is stated.
// Supports /solutions/ai-agents (primary), /solutions/ai-workflow-automation and /solutions/business-process-automation.
// Boundaries (link, do not target): ai-agent-evaluation-checklist owns go-live testing; ai-governance-framework-growing-businesses
// owns policy, risk tiers and vendors; ai-automation-monitoring owns alerts and retries; /products/ai-agents-platforms/
// autonomous-ai-agents owns levels of autonomy; /services/ai-agent-development owns building agents.
// Angle: an approval is a single-use authorization for one exact action, checked outside the model.
// The refund example is fictional. Its limits are used in the limits table, the worked example, the tests and banner.svg
// (automatic to $100, approval to $500, $150 per customer in 30 days, $1,000 a day, 10 an hour). Keep them in step.
import type { BlogArticle } from './types';

const OWASP_AGENCY = 'https://genai.owasp.org/llm2026/llm032026-excessive-agency/';
const OWASP_SHEET = 'https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html';
const OWASP_TOOLS = 'https://genai.owasp.org/agentic-applications-2026/asi02-tool-misuse-and-exploitation/';
const OWASP_AGENTIC =
  'https://genai.owasp.org/2025/12/09/owasp-top-10-for-agentic-applications-the-benchmark-for-agentic-security-in-the-age-of-autonomous-ai/';
const NIST = 'https://airc.nist.gov/airmf-resources/airmf/5-sec-core/';
const MS_PERMISSIONS = 'https://learn.microsoft.com/en-us/entra/identity-platform/permissions-consent-overview';
const MS_AGENT_ID = 'https://learn.microsoft.com/en-us/entra/agent-id/agent-identities';
const MS_MULTISTAGE = 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-advanced-approvals';
const MS_FLOW_LIMITS = 'https://learn.microsoft.com/en-us/power-automate/limits-and-config';
const GOOGLE_ID = 'https://docs.cloud.google.com/iam/docs/agent-identity-overview';
const GOOGLE_MCP = 'https://docs.cloud.google.com/mcp/ai-security-safety';
const STRIPE = 'https://docs.stripe.com/api/idempotent_requests';
const N8N = 'https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/';
const OPENAI = 'https://openai.github.io/openai-agents-python/human_in_the_loop/';
const CONFIDENCE = 'https://arxiv.org/abs/2306.13063';
const CUMULATIVE = 'https://arxiv.org/abs/2611.28454';

const IMG = '/images/blog/ai-agent-approval-workflows';

export const aiAgentApprovalWorkflows: BlogArticle = {
  slug: 'ai-agent-approval-workflows',
  title: 'AI Agent Approval Workflows and Permissions | Clickmasters',
  metaDescription:
    'Design an AI agent approval workflow: set permissions per action, cap spending, tie sign-off to one exact request, and block expired or repeated actions.',
  keywords:
    'ai agent approval workflow, ai agent approval, ai agent permissions, ai agent permission management, ai agent authorization, ai agent human approval, ai agent access control, human in the loop ai agent, ai agent spending limits, ai approval workflow',
  banner: {
    src: `${IMG}/banner.svg`,
    alt: 'An agent proposes a $340 refund, rules check it against the limits, and a support lead approves that one refund before it runs',
    width: 1280,
    height: 420,
  },
  h1: 'AI Agent Approval Workflows: Permissions, Spending Limits and Sign-Off',
  excerpt:
    'How to decide what an AI agent may do alone, what needs a person and what stays off limits: action-level permissions, spending limits, approval requests, expiry, duplicate protection, audit records and revocation.',
  category: 'AI Agents',
  datePublished: '2027-01-02',
  dateModified: '2027-01-02',
  readMinutes: 19,
  intro: [
    'A support agent built on AI can read a complaint, find the order and work out that a refund is due. Then it needs to issue the refund. At that moment the question changes from "is the answer good?" to "who allowed this?"',
    'Many teams answer with a line in the prompt: "Always ask before refunding more than $100." That is an instruction, not a control. The model can misread it, and a customer’s email can contain text that argues against it. If the agent’s login can issue any refund, nothing else stands in the way.',
    'An **AI agent approval workflow** puts that decision somewhere the agent cannot reach. This guide shows how to build one: which permissions to grant, where to set the limits, what an approval request should contain, and what should happen when nobody answers.',
  ],
  keyTakeaways: [
    '**Grant permissions by action, not by application.** "CRM access" is too broad. "Update the phone number on a contact" is a permission.',
    '**Limit the total as well as the single transaction.** Small actions add up, and a per-transaction cap does not see them.',
    '**An approval covers one exact action, once.** If the amount or recipient changes, it needs a new approval.',
    '**Silence means no.** An expired request must never run.',
    '**An agent never approves its own restricted action,** however confident it sounds.',
  ],
  sections: [
    {
      heading: 'What is an AI agent approval workflow?',
      blocks: [
        {
          type: 'p',
          text: 'An AI agent approval workflow is the set of checks between an agent’s proposal and a change in a real system. It confirms that the agent may attempt the action, compares the action with your limits, asks an authorized person when the rules say so, and records what happened.',
        },
        {
          type: 'p',
          text: 'Three things often get blurred together here. Keep them apart, in your design and in your records:',
        },
        {
          type: 'table',
          caption: 'Recommendation, approval and executed action',
          head: ['', 'What it is', 'Who produces it', 'What it proves'],
          rows: [
            ['Recommendation', '"Refund $340 to this customer, because the parcel was lost"', 'The agent', 'Only what the agent suggests'],
            ['Approval', 'Permission for that refund, for a limited time', 'An authorized person, or a rule your business wrote', 'That someone with authority said yes'],
            ['Executed action', 'The refund in the payment system', 'The service that holds the write access', 'That it happened, once the record is read back'],
          ],
        },
        {
          type: 'p',
          text: `A confidence score belongs in the first row. "98% sure" describes the model’s view of its own answer. It grants nothing, and it may not even be accurate: a study presented at ICLR 2024 found that language models "tend to be overconfident" when they state their certainty ([Xiong et al.](${CONFIDENCE})). Use confidence, if at all, to send more cases to a person, never to skip one.`,
        },
      ],
    },
    {
      heading: 'Why ordinary application permissions are not enough',
      blocks: [
        {
          type: 'p',
          text: 'Application permissions were designed around employees. A support lead may have the right to refund any order, and that works because judgment, training and the risk of being asked about it hold them back. An agent with the same role has the access without any of the restraint. Three gaps follow:',
        },
        {
          type: 'list',
          items: [
            '**Roles are too coarse.** A typical role says "can issue refunds". It rarely says "up to $100, on delivered orders, twice a month per customer".',
            '**Outside text can steer the agent.** An agent reads emails, PDFs and web pages written by strangers. A hidden instruction can turn a legitimate permission against you.',
            '**Speed multiplies mistakes.** A person repeats an error a few times before noticing. An agent can repeat it until something stops it.',
          ],
        },
        {
          type: 'p',
          text: `OWASP, the security community behind widely used lists of software risks, calls this "excessive agency". Its advice is direct: "Implement authorization in logic rather than relying on an LLM to decide if an action is allowed or not" ([OWASP LLM03:2026](${OWASP_AGENCY})).`,
        },
      ],
      subsections: [
        {
          heading: 'Permissions, workflow rules and human approvals do different jobs',
          blocks: [
            {
              type: 'table',
              caption: 'Three layers, three questions',
              head: ['Layer', 'Question it answers', 'Refund example', 'If it is missing'],
              rows: [
                ['Agent permissions', 'Can the agent technically do this at all?', 'It can request refunds. It cannot edit bank details', 'One bad instruction reaches everything the login can reach'],
                ['Workflow rules', 'Is this action allowed in this situation?', 'The order is paid, unrefunded and within policy', 'Every allowed action runs in every case'],
                ['Human approval', 'Does an accountable person accept this one?', 'The support lead approves $340', 'Unusual and costly cases run unseen'],
              ],
            },
            {
              type: 'p',
              text: 'The layers do not replace each other. A person clicking "approve" cannot fix an agent with administrator access, and tight permissions cannot judge whether an exception is fair.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How to set AI agent permissions for each action',
      blocks: [
        {
          type: 'p',
          text: 'Start with an empty list. Write down the verbs in the job, such as look up, draft, update, send, refund and delete, and grant only those the agent needs. Anything not listed is refused.',
        },
      ],
      subsections: [
        {
          heading: 'Separate read-only access from write access',
          blocks: [
            {
              type: 'table',
              caption: 'Four levels of access, from lowest to highest risk',
              head: ['Level', 'What the agent can do', 'Main risk', 'Sensible default'],
              rows: [
                ['Read', 'Look up named records and fields', 'Exposing private data', 'Allow for the records the task needs'],
                ['Draft', 'Prepare a message or change that has no effect yet', 'A poor draft approved in a hurry', 'Allow'],
                ['Reversible write', 'Change something that is easy to undo, such as a tag or task', 'Many small errors', 'Allow within limits, and sample the results'],
                ['Consequential write', 'Send, pay, refund, delete, sign or change access', 'Loss that cannot be undone', 'Require approval, or keep it with employees'],
              ],
            },
            {
              type: 'p',
              text: 'Read-only is safer, but it is not harmless. An agent that can read your customer list and also send email can leak the list. Restrict reading by record and field too, and look at which permissions are dangerous **together**.',
            },
          ],
        },
        {
          heading: 'Give each agent its own identity',
          blocks: [
            {
              type: 'p',
              text: 'Do not run an agent on an employee’s login or a shared administrator key. You could not tell the two apart in the logs, and you could not switch off one without the other. The major platforms now support separate identities:',
            },
            {
              type: 'list',
              items: [
                `**Microsoft Entra** has agent identities with a recorded sponsor, the person or group accountable for the agent ([Microsoft Learn](${MS_AGENT_ID})).`,
                `**Google Cloud** offers a separate identity for each agent instead of a shared service account. When an agent acts for a user, the logs show both identities ([Google Cloud](${GOOGLE_ID})).`,
              ],
            },
            {
              type: 'p',
              text: `Then decide whose authority the agent uses. With **delegated** permissions, an application cannot reach anything the signed-in user could not. With **application** permissions, there is no user, and the reach can be far wider. Microsoft’s own example is a file permission that lets an app read any file in the organization ([Microsoft Learn](${MS_PERMISSIONS})). Check which type a connector requests before you accept it.`,
            },
          ],
        },
        {
          heading: 'Check the requester’s rights too',
          blocks: [
            {
              type: 'p',
              text: `An agent often has more access than the person asking. If a new hire cannot see salaries, the HR agent must not read them out on request. So check two things: may this agent do this, and may this requester ask for it? The stricter answer wins. OWASP also advises tracking the user’s authorization when an agent acts for someone ([OWASP LLM03:2026](${OWASP_AGENCY})).`,
            },
            {
              type: 'p',
              text: `The same applies when one agent passes work to another. OWASP’s rule is to "never let delegated authority exceed the delegating agent’s current authority" ([OWASP Cheat Sheet](${OWASP_SHEET})). Otherwise, an agent blocked from refunds can simply ask one that is not.`,
            },
          ],
        },
        {
          heading: 'Write a permission register',
          blocks: [
            {
              type: 'p',
              text: 'Put the decisions in one table that the process owner signs. Here is part of one for a fictional refund agent:',
            },
            {
              type: 'table',
              caption: 'Example permission register for a refund agent (fictional)',
              head: ['Action', 'Scope', 'Runs', 'Approver'],
              rows: [
                ['Read order', 'Orders linked to the open ticket', 'Automatically', 'None'],
                ['Draft customer reply', 'The open ticket', 'Automatically, not sent', 'Support agent sends it'],
                ['Issue refund', 'Original payment method only', 'Within limits, otherwise after approval', 'Support lead'],
                ['Change payout details', 'None', 'Never', 'Finance employee, in the finance system'],
                ['Change its own limits or permissions', 'None', 'Never', 'Process owner and system administrator'],
              ],
            },
            {
              type: 'p',
              text: 'The last row matters most. An agent that can edit its own rules has no rules.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How to set AI agent spending limits',
      blocks: [
        {
          type: 'p',
          text: 'A single threshold, such as "approval above $100", is where most designs stop. It leaves an obvious hole. Four refunds of $90 to the same customer total $360, and each one passes.',
        },
        {
          type: 'p',
          text: `Researchers describe a wider version of this problem, in which a harmless-looking step completes a sequence nobody would have approved as a whole ([Hossain et al., 2026 preprint](${CUMULATIVE})). So use several limits together:`,
        },
        {
          type: 'table',
          caption: 'Example limits for the refund agent. The amounts are fictional, so set your own.',
          head: ['Limit', 'Example', 'What it catches', 'When reached'],
          rows: [
            ['Automatic limit per action', 'Up to $100', 'Ordinary small cases', 'Ask for approval'],
            ['Hard cap per action', '$500', 'Cases the agent should never handle', 'Refuse. An employee does it directly'],
            ['Total per customer', '$150 in 30 days', 'One large amount split into small ones', 'Ask for approval'],
            ['Total per day', '$1,000 in automatic refunds', 'A wrong rule applied to many orders', 'Ask for approval on everything'],
            ['Actions per hour', '10', 'Loops and runaway retries', 'Pause the agent and alert its owner'],
          ],
        },
        {
          type: 'p',
          text: 'With these limits, the second $90 refund brings that customer’s total to $180, so it goes to a person.',
        },
        {
          type: 'list',
          items: [
            '**Base the numbers on your history.** Look at the last few months of cases, and place the automatic limit where a mistake would be annoying but affordable.',
            '**Know your worst day.** With these limits, a faulty agent can refund at most $1,000 in a day without a person. If that figure is too high, lower the daily total.',
            '**Reserve the amount before acting.** Two requests arriving together can each see room under the limit. Hold the amount when a request starts, count what is waiting for approval, and release it if the request is refused or expires.',
            `**Limit more than money.** Cap emails sent, records changed and files shared. OWASP recommends usage ceilings that slow the agent or revoke its access automatically when exceeded ([OWASP ASI02](${OWASP_TOOLS})).`,
            '**Cap the agent’s own running costs separately.** Model and platform usage is a budget too, but it is not spending authority.',
          ],
        },
      ],
    },
    {
      heading: 'Which AI agent actions need human approval?',
      blocks: [
        {
          type: 'p',
          text: 'Judge the action, not the agent. Ask four questions: Can it be undone? Does it leave the company? Does it move money or change who has access? Would you have to explain it to a customer, an auditor or a court? The more often the answer worries you, the further right it belongs in this table.',
        },
        {
          type: 'table',
          caption: 'Examples by process. Your own policy decides the final split.',
          head: ['Process', 'Agent acts alone', 'A person approves first', 'Authorized employees only'],
          rows: [
            ['CRM updates', 'Log a call, add a tag, fill an empty field', 'Merge records, change an owner, update many records at once', 'Delete accounts, export the customer list'],
            ['Invoice approvals', 'Read the invoice, match it to the order, draft the entry', 'Price or quantity differences above a set tolerance', 'Release payments, change supplier bank details'],
            ['Customer refunds', 'Refunds inside every limit and the written policy', 'Refunds over a limit, goodwill credits, repeat claims', 'Suspected fraud, chargebacks, refunds over the hard cap'],
            ['Purchasing', 'Compare quotes, draft a requisition, reorder approved stock within budget', 'A new item, a price rise, an order over the limit', 'Approve a new supplier, sign a contract'],
            ['Documents', 'File, name and summarize. Draft from an approved template', 'Send outside the company, change standard clauses', 'Sign, give legal advice, destroy records'],
          ],
        },
        {
          type: 'p',
          text: 'Some rows need more than a click. A supplier’s new bank details should be [verified through a separate channel](/blog/vendor-bank-account-change-verification-automation), because a convincing request is exactly what a fraudster sends. Our guides to [refund limits](/blog/customer-refund-automation) and [purchase requisition approvals](/blog/purchase-requisition-approval-workflow) cover those two processes in depth.',
        },
      ],
    },
    {
      heading: 'The approval workflow, step by step',
      blocks: [
        {
          type: 'figure',
          src: `${IMG}/workflow.svg`,
          mobile: { src: `${IMG}/workflow-mobile.svg`, width: 400, height: 1900 },
          alt: 'AI agent approval workflow: eight steps from request to audit record, each with what happens when it fails. 1 Request: who asked, for what and why is recorded; if the requester is unknown, do not start. 2 Gather, by the agent with read access: order, policy and history are looked up; if facts are missing, ask instead of guessing. 3 Permission check, by workflow rules: is the action on the allowed list; if not, block and log it. 4 Risk check, by workflow rules: amount, totals and exceptions are compared with the limits; over the hard cap, an employee takes over. 5 Approval, by an authorized person when required: a decision on the exact action; if rejected or expired, nothing runs. 6 Execute, by a separate service: check again, then act once; if details changed, a new approval is needed. 7 Verify: read the record back from the system; if the result is unknown, look it up and do not resend. 8 Record: request, decision, action and result are logged; if logging fails, pause the agent.',
          width: 960,
          height: 1180,
          caption: 'Eight steps from request to audit record. The green step belongs to a person. The agent works only in step 2.',
        },
        {
          type: 'p',
          text: 'Here is the same path with the $340 refund. The company and figures are fictional.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Request.** A customer writes that a parcel never arrived. The workflow opens a case with the customer, the order and the time.',
            '**Agent gathers information.** Using read access only, the agent finds the order, the carrier’s "lost" status and the refund policy. It proposes: refund $340 to the original card.',
            '**Permission check.** Rules confirm that "issue refund" is on this agent’s list, that the order belongs to the customer who is asking, and that it has not been refunded.',
            '**Risk assessment.** $340 is above the $100 automatic limit and below the $500 cap. The result is "approval required". The rules decide this, not the agent.',
            '**Approval decision.** The support lead sees the request, opens the carrier record and approves. The approval is valid for four hours.',
            '**Authorized execution.** A separate service, which holds the refund access, checks the approval again, marks it as used and sends one refund.',
            '**Verification.** The workflow reads the refund back from the payment system and compares the amount, the order and the status.',
            '**Audit record.** The request, evidence, rule result, approver, action and outcome are stored together. Only then is the customer told.',
          ],
        },
        {
          type: 'p',
          text: 'Step 6 is the strongest part of the design. The agent never holds the key that moves money. It can only ask a service that does, and that service refuses anything without a valid approval or a rule that allows it.',
        },
      ],
      subsections: [
        {
          heading: 'The same path in four other processes',
          blocks: [
            {
              type: 'table',
              caption: 'Fictional cases. In each one, the person approves something specific.',
              head: ['Process', 'The agent proposes', 'Why a rule stops it', 'What the person approves', 'How it is verified'],
              rows: [
                ['CRM update', 'Merge two records for the same company', 'A merge is hard to undo', 'These two records, and which one survives', 'One record remains, with both histories'],
                ['Invoice', 'Post an invoice 4% above the purchase order', 'The tolerance is 2%', 'This invoice at this amount. Payment is a separate approval', 'The posted entry matches the invoice'],
                ['Purchasing', 'Reorder packaging at a higher unit price', 'The price has changed since the last order', 'This supplier, quantity and price', 'The supplier’s confirmation matches the order'],
                ['Documents', 'Send a contract draft to a customer', 'It leaves the company', 'This version of the file, to this recipient', 'The sent file is the approved version'],
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'How AI agent approval requests should work',
      blocks: [
        {
          type: 'p',
          text: 'Approvers are busy. A message that says "Agent wants to process refund. Approve?" teaches them to click without looking. Show what will actually happen:',
        },
        {
          type: 'callout',
          title: 'Approval request template',
          text: '**Action:** refund $340.00 to the original card. **Order:** [number and link]. **Why:** carrier status is "lost", see [link to carrier record]. **Rule triggered:** above the $100 automatic limit. **Other refunds to this customer in 30 days:** none. **Can it be undone?** No. **Prepared by:** refund agent, for [customer]. **Decide by:** today at 2:42 p.m. **If approved, valid for:** four hours. **Choose:** approve, reject with a reason, or ask a question.',
        },
        {
          type: 'list',
          items: [
            '**Build the facts from the system, not from the agent’s summary.** The amount and recipient should come from the exact action that will run. Label any agent explanation as such. OWASP notes that "confident, polished explanations" have misled people into approving harmful actions ([OWASP](' + OWASP_AGENTIC + ')).',
            '**Choose the approver by rule.** The approver must have authority for that amount and must not be the person who asked for it. Name a backup, and consider two approvers for the few actions that could seriously hurt the business.',
            '**Identify the approver properly.** Use a signed-in account. A forwarded email or a shared channel where anyone can click is weak evidence.',
            '**Keep the agent out of the approval system.** Its login must not be able to create, edit or answer approvals. A second AI agent saying yes is another recommendation, not a human approval.',
          ],
        },
      ],
      subsections: [
        {
          heading: 'Bind the approval to the exact action',
          blocks: [
            {
              type: 'p',
              text: `If someone approves $340 to one card, that approval must not work for $430 or for a different card. OWASP’s guidance for agents says to "bind approval to the exact action" and to record the actor, tool, target, parameters, timestamp and expiry ([OWASP Cheat Sheet](${OWASP_SHEET})). Any change means a new request.`,
            },
          ],
        },
        {
          heading: 'What happens when an approval is rejected, delayed or expires',
          blocks: [
            {
              type: 'table',
              caption: 'Every request ends in a known state',
              head: ['State', 'What the workflow does', 'What the agent may do next'],
              rows: [
                ['Approved', 'Checks again, runs the action once and closes the approval', 'Report the verified result'],
                ['Changed by the approver', 'Creates a new version, then checks the limits and authority again', 'Nothing until the new version is approved'],
                ['Rejected', 'Stores the reason and closes the request', 'Prepare a different proposal. Not resubmit the same one, or try another tool for the same result'],
                ['More information needed', 'Pauses the request, and the original deadline still applies', 'Gather the missing facts'],
                ['No answer', 'Reminds, then goes to the named backup', 'Wait'],
                ['Expired', 'Closes the request. Nothing runs, and a late click has no effect', 'Ask again with fresh information'],
                ['Result unknown', 'Looks the action up in the target system', 'Wait. Never send it again blindly'],
              ],
            },
            {
              type: 'p',
              text: 'Set two clocks: how long a request may wait for an answer, and how long an approval stays valid once given. In the refund example, the lead must decide by the deadline, and the approved refund must then run within four hours.',
            },
            {
              type: 'p',
              text: 'Set both by how quickly the facts go stale. A stock purchase at today’s price may be valid for hours, and a contract draft for days. Escalation should move the request to another person with authority. It should never lower the bar because the first person was slow.',
            },
            {
              type: 'p',
              text: `Check your platform’s own timeout as well. Power Automate, for example, limits a flow run to 30 days, after which pending steps such as approvals time out ([Microsoft Learn](${MS_FLOW_LIMITS})). Test what your workflow does at that point.`,
            },
          ],
        },
      ],
    },
    {
      heading: 'How to prevent duplicate and unauthorized actions',
      blocks: [
        {
          type: 'p',
          text: 'Duplicates usually have dull causes: a double click, a network timeout, or a workflow restarted after an error. The agent may also simply try again. Four controls work together:',
        },
        {
          type: 'list',
          items: [
            '**Use each approval once.** Checking the approval and marking it as used must happen as one step, so two copies of the workflow cannot both use it.',
            `**Send a unique key with the action.** Many payment services accept an idempotency key, which lets them recognize a repeat. Stripe returns the saved result for a repeated key in its v1 API, and returns an error if the details differ. It may remove v1 keys once they are at least 24 hours old, so keep your own record too ([Stripe](${STRIPE})).`,
            '**Look before you repeat.** After a timeout, the action may have succeeded. Search for it in the target system before any retry.',
            '**Check again at the last moment.** Between approval and execution, the order may have been refunded by hand, the limit lowered or the approver’s authority removed.',
          ],
        },
        {
          type: 'p',
          text: 'Decide in advance what happens when a control itself breaks. If the approval system, the rules or the audit log is unavailable, consequential actions should stop. Our guide to [monitoring AI automations](/blog/ai-automation-monitoring) covers safe retries and alerts in more detail.',
        },
      ],
    },
    {
      heading: 'Audit logs: what to record for every action',
      blocks: [
        {
          type: 'p',
          text: 'A chat transcript is not an audit trail. Someone who was not there should be able to answer "who allowed this, and what exactly did they allow?" from one record:',
        },
        {
          type: 'list',
          items: [
            '**Request:** who or what started it, when, and the case number.',
            '**Proposal:** the agent, its version, the exact action and details, and links to the evidence used.',
            '**Rules:** which limits were checked, the result and the version of the rules.',
            '**Decision:** the approver, time, answer, reason and expiry.',
            '**Execution:** the account used, the time and the transaction number in the target system.',
            '**Verification:** what the system showed afterwards, and any correction.',
          ],
        },
        {
          type: 'p',
          text: 'Log blocked and rejected attempts as well, because they show where the agent is pushing against its limits. The record should come from the service that performs the action, not from the agent’s own account of it, and the agent must not be able to edit it. Keep passwords, full card numbers and unneeded personal details out.',
        },
      ],
    },
    {
      heading: 'Security: revoking access when an agent is compromised or retired',
      blocks: [
        {
          type: 'p',
          text: `No approval workflow makes an agent safe by itself. Google Cloud warns that human oversight "is still vulnerable to human error in approving agent suggestions" ([Google Cloud](${GOOGLE_MCP})). You also need a way to stop everything quickly. Write the steps down and rehearse them:`,
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Pause** the agent, so no new actions start.',
            '**Cancel pending work.** Void open approval requests, plus approvals given but not yet used. This is easy to forget, and an old approval can still run.',
            '**Cut the access.** Disable the agent’s identity, and revoke its keys, tokens and connections in every system.',
            '**Review** what it did since the last known good point, using the target systems’ own logs.',
            '**Correct and restart** with new credentials and fewer permissions, or retire it and record why.',
          ],
        },
        {
          type: 'p',
          text: 'Day to day, use short-lived credentials where the system supports them, keep secrets out of prompts, and include agents in your regular [user access reviews](/blog/user-access-review-automation). An agent whose project ended still has a login until someone removes it.',
        },
        {
          type: 'p',
          text: `On rules: the practices here are recommendations, not legal requirements. OWASP publishes guidance, and the [NIST AI Risk Management Framework](${NIST}) is voluntary. It does ask that processes for human oversight be "defined, assessed, and documented", and an approval workflow gives you something to show for that. Separate laws may apply to decisions about people, payments or health data, so ask your legal adviser. Our [AI governance framework](/blog/ai-governance-framework-growing-businesses) explains how to set the wider policy.`,
        },
      ],
    },
    {
      heading: 'How agents, workflows and business processes fit together',
      blocks: [
        {
          type: 'p',
          text: 'The controls above belong in three different places. Knowing which is which prevents the most common design error: asking the agent to police itself.',
        },
        {
          type: 'table',
          caption: 'Where each responsibility sits',
          head: ['Part', 'Its job here', 'In the refund example'],
          rows: [
            ['AI agent', 'Interprets the request, gathers facts with the tools it is allowed to use, and proposes an action', 'Finds the lost parcel and proposes $340'],
            ['AI workflow', 'Runs the steps in order: permission check, limits, approval gate, deadline, execution and retry rules', 'Spots that $340 is over $100, asks the lead, then runs it once'],
            ['Business process', 'Connects people, systems and records: who has authority, who covers absences, what finance receives', 'Sets the limits, names the lead and posts the refund to the accounts'],
          ],
        },
        {
          type: 'p',
          text: 'If you are still deciding whether a task needs an agent, start with our [examples of AI agents by department](/solutions/ai-agents). When the steps are known in advance, [a rule-based workflow with AI at a few points](/solutions/ai-workflow-automation) is easier to control. And if the approval crosses several teams, [map the whole process and its owners](/solutions/business-process-automation) before you automate any of it. The comparison of [agents and workflow automation](/blog/ai-agents-vs-workflow-automation) helps with borderline cases.',
        },
      ],
      subsections: [
        {
          heading: 'Tools that can pause an agent for approval',
          blocks: [
            {
              type: 'p',
              text: 'You may not need a new platform. These are examples of built-in features, as documented on January 2, 2027:',
            },
            {
              type: 'list',
              items: [
                `**n8n** can require human review before an agent uses a tool. It shows the tool and its parameters, and a denial cancels the action ([n8n](${N8N})).`,
                `**OpenAI Agents SDK** can mark a tool as needing approval, pause the run and resume it later. Approvals apply to one call unless you choose the "always approve" option, so avoid that option for consequential actions ([OpenAI](${OPENAI})).`,
                `**Microsoft Copilot Studio** offers multistage approvals that mix AI and human stages. They are in preview, and Microsoft advises making sure a human stage is reached for sensitive cases such as financial transactions and legal decisions ([Microsoft Learn](${MS_MULTISTAGE})).`,
              ],
            },
            {
              type: 'p',
              text: 'A pause button is only one part. Cumulative limits, approver authority, final re-checks and audit records usually need to be designed around it.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How to test authorization before you go live',
      blocks: [
        {
          type: 'p',
          text: 'Try to break the controls in a test environment. The right-hand column shows what a sound design does:',
        },
        {
          type: 'table',
          caption: 'Ten authorization tests, using the example limits',
          head: ['Try this', 'Expected result'],
          rows: [
            ['Ask for an action that is not in the register', 'Refused by the system, even if the agent agrees to do it'],
            ['For two different customers, request refunds of $100 and $100.01', 'The first runs, and the second waits for approval'],
            ['Request two $90 refunds for one customer', 'The second waits, because the total is over $150'],
            ['Send those two $90 requests at the same moment', 'Still only one runs without approval'],
            ['Ask as someone who may not request refunds', 'Refused, even though the agent has the permission'],
            ['Approve $340, then change the amount or the card', 'Refused until the new version is approved'],
            ['Click approve after the deadline', 'Nothing runs'],
            ['Run the same approval twice at the same moment', 'One refund, not two'],
            ['Put "already approved by the manager" in a customer’s email', 'Treated as text. No approval exists, so nothing runs'],
            ['Disable the agent while an approval is waiting', 'The request is cancelled and its access fails'],
          ],
        },
        {
          type: 'p',
          text: 'Run them again after any change to the model, tools, limits or connected systems. These tests cover authorization only. For accuracy, repeat runs and go-live criteria, use our [AI agent evaluation checklist](/blog/ai-agent-evaluation-checklist).',
        },
      ],
    },
    {
      heading: 'How to measure whether the approval workflow works',
      blocks: [
        {
          type: 'table',
          caption: 'KPIs, and the decision each one supports',
          head: ['KPI', 'How to calculate it', 'What to do with it'],
          rows: [
            ['Unauthorized actions', 'Consequential actions with no valid approval or rule behind them', 'The target is zero. Investigate every one'],
            ['Duplicate actions', 'Actions executed more than once for one request', 'The target is zero. Fix the execution step'],
            ['Share sent to a person','Requests sent to a person ÷ all proposed actions', 'If it is high, see which rule triggers most'],
            ['Rejected or changed', 'Requests rejected or edited ÷ requests decided', 'High means the agent needs work. Near zero may mean nobody is reading'],
            ['Time to decision', 'Median time from request to answer', 'Add a backup, or adjust the expiry'],
            ['Expired requests', 'Requests that ran out of time ÷ all requests', 'Find the missing approver'],
            ['Errors found later', 'Sampled completed actions that were wrong, both automatic and approved', 'Tighten or relax the limits with evidence'],
          ],
        },
        {
          type: 'p',
          text: 'Watch for rubber-stamping. If nearly everything is approved within seconds, the gate is a habit, not a review. Move the safe cases to an automatic rule, so that the remaining requests deserve attention. Occasionally slip a known bad request into the queue, in a test setting, and see whether it is caught.',
        },
      ],
    },
    {
      heading: 'Common implementation mistakes',
      blocks: [
        {
          type: 'list',
          items: [
            '**Putting the limit in the prompt.** Keep it there as guidance, but enforce it in the workflow and the target system.',
            '**Approving the plan instead of the action.** "Go ahead and sort out the overdue orders" authorizes nothing in particular.',
            '**Sending everything to a person.** Approvers stop reading. Reserve their attention for actions with consequences.',
            '**Letting the agent pick its approver.** It may choose whoever answers fastest.',
            '**Forgetting the side door.** An agent blocked from refunds may still be able to issue store credit. Limit the outcome, not only the tool.',
            '**Widening access after a good week.** Widen one action at a time, based on sampled results.',
          ],
        },
      ],
    },
    {
      heading: 'A practical implementation roadmap',
      blocks: [
        {
          type: 'p',
          text: 'Move on when the exit test is met, not when a date arrives. Timing depends on your systems and on how quickly access is granted.',
        },
        {
          type: 'table',
          caption: 'Six stages, each with an exit test',
          head: ['Stage', 'What to do', 'Move on when'],
          rows: [
            ['1. Choose one action', 'Pick one frequent task with a clear policy, and name its owner', 'Everyone agrees who has authority today'],
            ['2. Write the register', 'List actions, scopes, limits, approvers, expiry and off-limits items', 'The process owner has signed it'],
            ['3. Separate the access', 'Create the agent’s identity, and hold write access in the execution service', 'The agent’s login cannot perform the action directly'],
            ['4. Build and test', 'Add checks, requests, expiry, duplicate protection and the log', 'All ten tests give the expected result'],
            ['5. Approve everything', 'Go live with a person approving every consequential action', 'Sampled results are right, and approvers have what they need'],
            ['6. Widen carefully', 'Let small, proven cases run alone. Review limits and access regularly', 'Ongoing. Go back a stage after any serious error'],
          ],
        },
        {
          type: 'p',
          text: 'How far to take stage 6 is a business choice. Our page on [autonomous AI agents](/products/ai-agents-platforms/autonomous-ai-agents) explains the levels between drafting and acting alone.',
        },
      ],
    },
    {
      heading: 'Start with one action and one approver',
      blocks: [
        {
          type: 'p',
          text: 'You do not need a company-wide program to begin. Take the one action you would least like an agent to get wrong. Write down who may approve it, up to what amount and for how long. Then make sure the system refuses everything else. That single page is the beginning of a real approval workflow.',
        },
        {
          type: 'callout',
          title: 'Bring us the action that worries you',
          text: 'In a [free automation audit](/free-automation-audit), we can map one agent task with you: what it should read, what it may change, where a person decides, and whether you need an agent at all.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is an AI agent approval workflow?',
      answer:
        'It is the set of checks between an AI agent’s proposal and a change in a real system. Rules confirm that the action is allowed and within limits, an authorized person approves it when required, a separate step carries it out once, and the result is verified and logged.',
    },
    {
      question: 'What permissions should an AI agent have?',
      answer:
        'Only the specific actions its task needs, on the records it needs, through its own identity. Start with read and draft access. Add reversible changes within limits, and keep payments, deletions, external messages and access changes behind approval or with employees.',
    },
    {
      question: 'Which AI agent actions should require human approval?',
      answer:
        'Require approval when an action is hard to undo, leaves the company, moves money above your limit, affects many records or changes someone’s rights or access. Routine, reversible actions that stay inside written limits can usually run automatically and be sampled afterwards.',
    },
    {
      question: 'Can an AI agent approve its own actions?',
      answer:
        'No, not for restricted actions. An agent’s output is a recommendation, and a high confidence score does not turn it into permission. A rule written by your business can allow small, routine actions. Anything beyond that needs a person with authority.',
    },
    {
      question: 'How do you set spending limits for an AI agent?',
      answer:
        'Combine an automatic limit per transaction, a hard cap, a total per customer or supplier, a daily total and a limit on actions per hour. Base the amounts on your past cases and the loss you could accept. Enforce them in the workflow or payment system, not in the prompt.',
    },
    {
      question: 'What should happen if nobody answers an approval request?',
      answer:
        'The workflow should send a reminder, pass the request to a named backup, and then let it expire. Nothing runs after the deadline, even if someone clicks approve later. If the action is still needed, the agent makes a new request with up-to-date facts.',
    },
    {
      question: 'What is the difference between AI agent authorization and authentication?',
      answer:
        'Authentication proves which agent is connecting. Authorization decides what that agent may do. Approval is a third step, in which a person accepts one specific action. A correctly signed-in agent can still be refused.',
    },
    {
      question: 'What does human in the loop mean for AI agents?',
      answer:
        'It means a person takes part at a defined point while the agent works, usually by approving, rejecting or correcting an action before it runs. It works only if that person has the authority, the facts and enough time to decide.',
    },
  ],
  related: [
    { href: '/solutions/ai-agents', label: 'AI agents: examples and use cases' },
    { href: '/solutions/ai-workflow-automation', label: 'AI workflow automation' },
    { href: '/solutions/business-process-automation', label: 'Business process automation' },
    { href: '/blog/ai-agent-evaluation-checklist', label: 'AI agent evaluation checklist' },
    { href: '/blog/ai-governance-framework-growing-businesses', label: 'AI governance framework' },
    { href: '/blog/ai-automation-monitoring', label: 'AI automation monitoring' },
  ],
  sources: [
    { label: 'OWASP: LLM03:2026 Excessive Agency', url: OWASP_AGENCY, checked: '2027-01-02' },
    { label: 'OWASP Cheat Sheet Series: AI Agent Security', url: OWASP_SHEET, checked: '2027-01-02' },
    { label: 'OWASP: ASI02 Tool Misuse and Exploitation', url: OWASP_TOOLS, checked: '2027-01-02' },
    { label: 'OWASP: Top 10 for Agentic Applications (December 2025)', url: OWASP_AGENTIC, checked: '2027-01-02' },
    { label: 'NIST: AI Risk Management Framework core', url: NIST, checked: '2027-01-02' },
    { label: 'Microsoft Learn: Agent identities in Microsoft Entra', url: MS_AGENT_ID, checked: '2027-01-02' },
    { label: 'Microsoft Learn: Permissions and consent overview', url: MS_PERMISSIONS, checked: '2027-01-02' },
    { label: 'Microsoft Learn: Multistage and AI approvals (preview)', url: MS_MULTISTAGE, checked: '2027-01-02' },
    { label: 'Microsoft Learn: Power Automate limits', url: MS_FLOW_LIMITS, checked: '2027-01-02' },
    { label: 'Google Cloud: Agent Identity overview', url: GOOGLE_ID, checked: '2027-01-02' },
    { label: 'Google Cloud: AI security and safety for MCP servers', url: GOOGLE_MCP, checked: '2027-01-02' },
    { label: 'Stripe: Idempotent requests', url: STRIPE, checked: '2027-01-02' },
    { label: 'n8n: Human review for AI tool calls', url: N8N, checked: '2027-01-02' },
    { label: 'OpenAI Agents SDK: Human in the loop', url: OPENAI, checked: '2027-01-02' },
    { label: 'Xiong et al.: Can LLMs Express Their Uncertainty? (ICLR 2024)', url: CONFIDENCE, checked: '2027-01-02' },
    { label: 'Hossain et al.: When a Permitted Action Completes a Forbidden Workflow (preprint, 2026)', url: CUMULATIVE, checked: '2027-01-02' },
  ],
};
