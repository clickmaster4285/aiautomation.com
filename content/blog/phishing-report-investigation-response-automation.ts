// content/blog/phishing-report-investigation-response-automation.ts
// Research, keyword map, competitor notes, overlap check and sources:
// content/seo-content/blog-phishing-report-investigation-response-automation-seo/README.md
// Images: hand-written SVG in public/images/blog/phishing-report-investigation-response-automation/. No ogImage yet, so the site's
// default share image is used; scripts/content-images/pages/blog-phishing-report-investigation-response-automation.mjs renders og.webp.
// Primary keyword: "phishing report automation". Google US autocomplete returns nothing for "phishing automation"; "phishing incident
// response playbook", "phishing email triage", "phishing email investigation steps", "what happens when you report phishing" and "phishing
// incident report template" do have suggestions, and each has its own section. No volume, difficulty or CPC was available; none is stated.
// Angle: from an employee's report to a response that was checked. Not an email security product comparison, and not a how-to on attacks.
// Boundaries: /blog/support-ticket-triage-automation owns general ticket triage; /blog/ai-security-questionnaire-automation owns
// questionnaires; /blog/vendor-bank-account-change-verification-automation owns payment-detail changes;
// /blog/cloud-security-misconfiguration-remediation-automation owns cloud findings.
// Platform behavior was read in official docs on 1 Jan 2027. NIST CSF 2.0 outcome text comes from the CSF Tools copy.
// Scenario companies, IDs and times are fictional and labeled. No links in FAQ answers.
import type { BlogArticle } from './types';

const MS_REPORT = 'https://learn.microsoft.com/en-us/defender-office-365/submissions-outlook-report-messages';
const MS_MAILBOX = 'https://learn.microsoft.com/en-us/defender-office-365/submissions-user-reported-messages-custom-mailbox';
const MS_NOTIFY = 'https://learn.microsoft.com/en-us/defender-office-365/submissions-admin-review-user-reported-messages';
const MS_SECOPS = 'https://learn.microsoft.com/en-us/defender-office-365/mdo-sec-ops-guide';
const MS_AIR = 'https://learn.microsoft.com/en-us/defender-office-365/air-about';
const MS_AGENT = 'https://learn.microsoft.com/en-us/defender-xdr/phishing-triage-agent';
const MS_REMEDIATE = 'https://learn.microsoft.com/en-us/defender-office-365/remediate-malicious-email-delivered-office-365';
const MS_BLOCK = 'https://learn.microsoft.com/en-us/defender-office-365/tenant-allow-block-list-about';
const MS_CLICKS = 'https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-urlclickevents-table';
const MS_AUTH = 'https://learn.microsoft.com/en-us/defender-office-365/email-authentication-about';
const MS_REVOKE = 'https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access';
const MS_COMPROMISED = 'https://learn.microsoft.com/en-us/defender-office-365/responding-to-a-compromised-email-account';
const MS_PLAYBOOK = 'https://learn.microsoft.com/en-us/security/zero-trust/security-operations-playbook-phishing';
const G_ALERTS = 'https://knowledge.workspace.google.com/admin/security/view-alert-details';
const G_INVESTIGATE = 'https://knowledge.workspace.google.com/admin/security/investigate-reports-of-malicious-emails';
const G_REVIEWER = 'https://knowledge.workspace.google.com/admin/security/require-reviewers-for-bulk-actions';
const G_COMPROMISED = 'https://knowledge.workspace.google.com/admin/support/troubleshooting/identify-and-secure-compromised-accounts';
const NIST_61 = 'https://csrc.nist.gov/pubs/sp/800/61/r3/final';
const CSF_MA02 = 'https://csf.tools/reference/nist-cybersecurity-framework/v2-0/rs/rs-ma/rs-ma-02/';
const CSF_AN = 'https://csf.tools/reference/nist-cybersecurity-framework/v2-0/rs/rs-an/';
const CISA = 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing';
const IC3_BEC = 'https://www.ic3.gov/CrimeInfo/BEC';
const ETH = 'https://arxiv.org/abs/2112.07498';
const VT_HOW = 'https://docs.virustotal.com/docs/how-it-works';
const VT_PRIVATE = 'https://docs.virustotal.com/docs/private-scanning';
const OWASP = 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/';

const IMG = '/images/blog/phishing-report-investigation-response-automation';

export const phishingReportInvestigationResponseAutomation: BlogArticle = {
  slug: 'phishing-report-investigation-response-automation',
  title: 'Phishing Report Automation: Triage & Response | Clickmasters',
  metaDescription:
    'Phishing report automation, step by step: triage employee reports, group campaigns, find out who clicked, approve containment and verify that it worked.',
  keywords:
    'phishing report automation, phishing email triage, automated phishing email triage, phishing incident response playbook, phishing email investigation steps, employee-reported phishing, user reported phishing, phishing response automation, phishing incident report template, phishing workflow',
  banner: {
    src: `${IMG}/banner.svg`,
    alt: 'One reported email linked to many mailboxes, beside a case where removal is not yet verified',
    width: 1280,
    height: 420,
  },
  h1: 'Phishing Report Automation: Employee Report to Verified Response',
  excerpt:
    'An employee reported a suspicious email. What should happen next? A 14-stage workflow for triage, campaign grouping, click investigation, approved containment and proof that it worked, with a one-page playbook and a completed case record.',
  category: 'AI Workflow Automation',
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
  readMinutes: 32,
  intro: [
    'An employee clicks "Report phishing," and the email disappears from their inbox. It looks as if the problem is solved. But the same email may still be sitting in 40 other inboxes, and one of those people may already have typed in a password.',
    'Employee reports are worth acting on quickly. In a 15-month study of more than 14,000 employees at one company, about 10% of reports on simulated phishing emails arrived within five minutes ([Lain, Kostiainen and Čapkun](' + ETH + ')). That early warning is wasted if the report waits in a mailbox that nobody watches.',
    '**Phishing report automation** turns each report into a security case with an owner, evidence, a decision and a checked result. This guide covers the whole workflow for IT managers, security teams and the business owners who rely on them.',
  ],
  keyTakeaways: [
    '**A report is a signal, not a verdict.** It starts an investigation. It does not prove that the email is malicious.',
    '**Keep the original message.** An ordinary forward can lose the evidence you need.',
    '**One campaign, one case.** Link duplicate reports together, but keep what each person told you.',
    '**Find out what people did.** Opening, clicking and entering a password are different events with different responses.',
    '**"Completed" does not mean contained.** Search again after removal, and check the accounts as well as the mailboxes.',
    '**People approve** account lockouts, broad blocks and unclear verdicts. AI can help them read, but it should not act alone.',
  ],
  sections: [
    {
      heading: 'What happens after an employee reports a phishing email?',
      blocks: [
        {
          type: 'p',
          text: 'Four separate things should happen, and teams often confuse them. The report is **received**. It is **investigated**. Someone **decides** what it means. Then the organization **responds**, and checks that the response worked. An automatic "thank you for reporting" covers only the first.',
        },
        {
          type: 'p',
          text: 'Reports arrive through several channels, and each one can fail quietly:',
        },
        {
          type: 'table',
          caption: 'Reporting channels and how they fail',
          head: ['Channel', 'What it gives you', 'What to watch for'],
          rows: [
            ['Report button in the email program', 'The original message, in one click', 'Where reports go depends on your settings'],
            ['Security mailbox', 'Easy to remember', 'People forward emails, and evidence is lost'],
            ['Security portal or form', 'Answers to your questions', 'Takes longer, so fewer people finish it'],
            ['Help desk or service desk', 'A person who can ask "did you click?"', 'The ticket sits in the general IT queue'],
            ['Approved mobile app', 'Reports from people away from a desk', 'Older app versions may lack the button'],
          ],
        },
        {
          type: 'p',
          text: 'Test every channel yourself. Here is one reason. In several versions of Outlook, a person who reports from a shared mailbox without "Send As" permission does not send a report at all. Microsoft says the message "is **not** sent to the reporting mailbox" and is only removed from the folder ([Microsoft Learn](' + MS_REPORT + ')). Your accounts payable inbox could be in exactly this position.',
        },
        {
          type: 'p',
          text: 'Tell employees to use the approved channel and nothing else. They should not click the link to check it, open the attachment, reply, or forward the email to colleagues as a warning. CISA’s public advice also says to report it and never click. It then tells people to delete the message ([CISA](' + CISA + ')). At work, report first, because a deleted email that nobody reported helps no one.',
        },
      ],
    },
    {
      heading: 'What is phishing report automation?',
      blocks: [
        {
          type: 'p',
          text: 'Phishing report automation is a workflow that begins when a person reports a message. It collects the evidence, groups related reports, adds context, routes decisions to the right people and confirms the result. It works alongside your other security tools:',
        },
        {
          type: 'table',
          caption: 'How it differs from related tools and processes',
          head: ['Tool or process', 'Its job', 'How it relates to a report'],
          rows: [
            ['Spam filter', 'Blocks unwanted email before delivery', 'The reported email already got past it'],
            ['Email threat detection', 'Finds malicious messages and links', 'Supplies evidence and carries out removals'],
            ['SIEM (security information and event management)', 'Collects and searches security logs', 'Shows sign-ins and other activity'],
            ['SOAR (security orchestration, automation and response)', 'Runs security workflows across tools', 'One place to build this workflow'],
            ['Manual investigation', 'An analyst checks each email by hand', 'Still needed for unclear cases'],
            ['IT ticket automation', 'Sorts and routes service requests', 'Can hold the case, but does not judge threats'],
          ],
        },
        {
          type: 'p',
          text: 'General requests such as password resets belong in [support ticket triage](/blog/support-ticket-triage-automation). A suspicious email needs stricter evidence handling and limited access, so give it a separate route.',
        },
      ],
    },
    {
      heading: 'Why manual phishing email triage breaks down',
      blocks: [
        {
          type: 'p',
          text: 'The volume is part of the problem, and the mix is the rest. In the study above, employees also reported 7,191 real emails that were not part of the test. About 49% were harmless and 33% were spam or newsletters. Someone has to find the dangerous ones among them. Without a workflow, this is what goes wrong:',
        },
        {
          type: 'list',
          items: [
            '**The evidence is incomplete.** A screenshot or a forward does not carry the original headers, so the analyst must ask for the original and wait.',
            '**Three people investigate one campaign.** Each has a separate ticket, and each looks up the same link.',
            '**Nobody owns the case.** IT thinks security has it, and security thinks IT has it.',
            '**Severity depends on who is working.** One analyst calls it spam, and another calls it an incident.',
            '**Nobody asks about clicks.** The email is deleted, and the stolen password still works.',
            '**Containment waits.** The person who can remove emails from every mailbox is in a meeting.',
            '**There is no record.** Two months later, no one can say what was checked or who approved it.',
            '**The employee hears nothing.** So next time, they just delete it.',
          ],
        },
      ],
    },
    {
      heading: 'The automated phishing report workflow in 14 stages',
      blocks: [
        {
          type: 'figure',
          src: `${IMG}/workflow.svg`,
          alt: 'Employee-reported phishing investigation and response workflow: fourteen steps from employee report to case closure, each marked as rules and data, people, or AI may assist, with an exception path. 1 Employee report, by a person; test every channel, because a report can fail to arrive. 2 Evidence preservation, automated; if evidence is incomplete, fetch the original. 3 Report normalization, automated; security training emails are recorded and closed. 4 Duplicate detection, by rules; a duplicate joins the open case and keeps its reporter. 5 Indicator extraction, automated; locked or image-only files go to an analyst. 6 Threat enrichment, automated; a clean result is not proof that the email is safe. 7 Classification and prioritization, by rules with optional AI help; an uncertain case goes to an analyst. 8 User interaction investigation, by an analyst; possible account compromise goes to the identity team now. 9 Campaign scoping, automated; if the scope grows, the priority rises. 10 Analyst decision, by a person; a false positive is released and the rules are corrected. 11 Approved response, by a person; high-impact actions wait for the named approver. 12 Containment verification, an automated check; failed containment reopens the case. 13 Employee feedback, automated; if the reporter says they clicked, return to step 8. 14 Case closure, with the verdict, evidence, approvals and proof in one record. The exception path has seven outcomes: incomplete evidence, duplicate report, uncertain classification, possible account compromise, human approval required, failed containment and false positive.',
          width: 960,
          height: 3946,
          caption: 'From employee report to case closure. Each red line leads to the exception path.',
        },
        {
          type: 'p',
          text: 'The tables below explain the same work in more detail, and the numbers differ slightly from the diagram. The tables combine evidence and normalization in stage 2, so duplicates are stage 3 and indicators are stage 4. They also split classification and priority into stages 6 and 7. Stages 8 and 9 match. Stage 10 covers the case and its owner, because that is where ownership becomes firm. In practice, open a draft case as soon as the first report arrives.',
        },
      ],
      subsections: [
        {
          heading: 'Stages 1 to 3: capture the report and group duplicates',
          blocks: [
            {
              type: 'table',
              caption: 'Intake, evidence and duplicate detection',
              head: ['Stage', 'Starts when', 'Needs', 'Automation does', 'Person decides', 'Keep'],
              rows: [
                ['1. Reporting intake', 'Someone uses an approved channel', 'Reporter, original message, time received, time reported, mailbox', 'Opens a case and confirms receipt', 'IT: which channels are approved', 'Who reported, when and how'],
                ['2. Evidence and normalization', 'A report arrives', 'Message ID, headers, sender, recipients, links, attachment details', 'Stores the original with limited access and fills standard fields', 'Security lead: retention and access', 'Untouched original and its file hash'],
                ['3. Duplicates and campaigns', 'Standard fields are ready', 'Open and recent cases', 'Links matching reports to one case', 'Analyst: uncertain matches', 'Why the reports were linked'],
              ],
            },
            {
              type: 'p',
              text: '**Attach, do not forward.** Microsoft’s instructions for third-party reporting tools show why. The original must be attached unmodified as an .EML or .MSG file, because "forwarding strips required headers" ([Microsoft Learn](' + MS_MAILBOX + ')). Headers record the route an email took, and they hold the message ID that finds every other copy.',
            },
            {
              type: 'p',
              text: '**Match in layers.** Use the strongest evidence first:',
            },
            {
              type: 'table',
              caption: 'How strongly each match suggests the same campaign',
              head: ['Match', 'Strength', 'Action'],
              rows: [
                ['Same message ID', 'Very strong', 'Link automatically'],
                ['Same attachment hash or same final web address', 'Strong', 'Link automatically, unless the file or site is common'],
                ['Same sender domain and similar text within a few days', 'Medium', 'Suggest the link, and let an analyst confirm'],
                ['Similar subject line only', 'Weak', 'Never link on this alone. "Invoice attached" is everywhere'],
              ],
            },
            {
              type: 'p',
              text: 'When reports join a case, keep each reporter’s name, time and answers. The fifth reporter of a known campaign may be the only one who entered a password. If you run phishing simulations, identify those emails first, record the good catch and close the report.',
            },
          ],
        },
        {
          heading: 'Stages 4 to 7: add context, classify and prioritize',
          blocks: [
            {
              type: 'table',
              caption: 'Indicators, enrichment, classification and priority',
              head: ['Stage', 'Starts when', 'Needs', 'Automation does', 'Person decides', 'Keep'],
              rows: [
                ['4. Indicator extraction', 'A new case has its original message', 'Headers, body, attachments', 'Lists sender, reply-to, domains, links, redirects, file names, hashes, IP addresses and authentication results', 'Analyst: files it cannot read', 'Indicator list, with links made unclickable'],
                ['5. Enrichment', 'Indicators are listed', 'Approved intelligence tools, past cases, block and allow lists', 'Looks up each indicator and runs approved sandbox tests', 'Security lead: what may leave the company', 'Result, source and time of each check'],
                ['6. Classification', 'Enrichment ends or times out', 'Results, business context, written rules', 'Proposes a category with its reasons', 'Analyst: anything unclear', 'Category, reasons and confidence'],
                ['7. Prioritization', 'A category is proposed, or new facts arrive', 'Who received it, their role, what they did', 'Sets and updates the priority', 'Analyst: overrides', 'Each change and its reason'],
              ],
            },
            {
              type: 'p',
              text: '**An indicator is not proof.** A link shortener, a new domain or a mismatched reply-to address is a reason to look closer. Honest companies use all three. The opposite is also true, and more dangerous:',
            },
            {
              type: 'list',
              items: [
                '**Passing authentication does not make an email safe.** SPF, DKIM and DMARC are checks on which domain sent an email, not on whether the sender is honest. Microsoft explains that an attacker can register a domain, set up SPF or DKIM for it, and pass those checks while showing a different sender ([Microsoft Learn](' + MS_AUTH + ')). DMARC checks that the domains match, but a lookalike domain can pass DMARC too, because the attacker owns it.',
                '**A clean reputation does not make a link safe.** It may only mean that nobody has reported the site yet. Check again later, and record the time of every check.',
              ],
            },
            {
              type: 'p',
              text: '**Be careful where you send evidence.** VirusTotal says that the contents of submitted files or pages "may also be shared with premium VirusTotal customers" ([VirusTotal](' + VT_HOW + ')). If the attachment turns out to be a real contract, you have disclosed it. Look up the file hash first, which does not upload the file. If you must submit the file, use an approved private service. VirusTotal sells one that does not share files outside your organization ([VirusTotal](' + VT_PRIVATE + ')). Links can also carry personal tokens, so remove those or keep the check internal.',
            },
            {
              type: 'p',
              text: 'Use a small set of categories, each with a clear next step:',
            },
            {
              type: 'table',
              caption: 'Seven categories for reported emails',
              head: ['Category', 'When to use it', 'Next step'],
              rows: [
                ['Confirmed malicious', 'Direct evidence, such as a fake sign-in page or known malware', 'Contain after approval'],
                ['Likely malicious', 'Several strong signs, no direct proof', 'Fast analyst review. Consider temporary quarantine'],
                ['Suspicious, needs review', 'Signs that conflict', 'Analyst decides by a deadline'],
                ['Insufficient evidence', 'The original is missing or a check failed', 'Get the evidence. Do not close as safe'],
                ['Spam or unwanted marketing', 'Annoying, but not deceptive', 'Filter it and tell the reporter'],
                ['Benign or legitimate', 'The sender and purpose are confirmed', 'Return the email and thank the reporter'],
                ['False positive', 'A tool or rule flagged a safe email', 'Return it, and correct the rule'],
              ],
            },
            {
              type: 'p',
              text: '**Priority is a separate question.** Category asks "is it bad?" Priority asks "how much could it hurt us, and how soon?" Raise it when the recipient is an administrator, an executive or in finance, when the email impersonates someone trusted, when it asks for money or data, when many people received it, and above all when someone interacted with it. An unproven email with a password already entered outranks a proven one that was never delivered.',
            },
          ],
        },
        {
          heading: 'Stages 8 to 10: find out who is affected and who owns the case',
          blocks: [
            {
              type: 'table',
              caption: 'User interaction, campaign scope and ownership',
              head: ['Stage', 'Starts when', 'Needs', 'Automation does', 'Person decides', 'Keep'],
              rows: [
                ['8. User interaction', 'The email is not clearly harmless', 'Reporter’s answers; email, identity, endpoint and application logs', 'Asks the reporter short questions and collects permitted logs', 'Analyst: whether an account may be compromised', 'What each person did, with the source'],
                ['9. Campaign scope', 'The email is suspicious or worse', 'Message ID, links, domains, hashes, delivery logs', 'Searches for other copies and versions', 'Analyst: which results belong', 'Search used, time and list of recipients'],
                ['10. Case and ownership', 'A case needs an analyst', 'Case ID, reports, indicators, category, severity, status', 'Assigns an owner, sets a deadline and escalates if nobody accepts', 'Team lead: reassignment', 'Owner and escalation history'],
              ],
            },
            {
              type: 'p',
              text: '**Know the blind spots in click data.** Microsoft’s click table, for example, records Safe Links clicks in email, Teams and Office apps ([Microsoft Learn](' + MS_CLICKS + ')). It will not show someone who scanned a QR code with a personal phone or typed the address at home. Security scanners can also open links automatically, so a recorded click is not always a person. No record of a click means "not seen." It does not mean "did not happen." Ask the person too, without blame.',
            },
            {
              type: 'p',
              text: '**Search for the campaign, not just the email.** Attackers change the subject, the sender and the link for each group. Search by message ID, then by link domain, attachment hash, sending server and distinctive wording. Repeat the search later, because more copies may still be arriving.',
            },
          ],
        },
        {
          heading: 'Stages 11 to 14: respond, verify, reply and close',
          blocks: [
            {
              type: 'table',
              caption: 'Containment, verification, feedback and closure',
              head: ['Stage', 'Starts when', 'Needs', 'Automation does', 'Person decides', 'Keep'],
              rows: [
                ['11. Approved response', 'An analyst confirms a threat', 'Action list, impact, approval rules', 'Prepares the actions, requests approval and runs what was approved', 'Named approver: high-impact actions', 'What was recommended, approved and done'],
                ['12. Verification', 'An action reports that it finished', 'The expected result for each action', 'Checks the real state and compares it with the target', 'Analyst: gaps and failures', 'Result of each check, with the time'],
                ['13. Employee feedback', 'The status changes', 'Approved message templates', 'Sends the outcome and next step', 'Analyst: sensitive cases', 'Message and time sent'],
                ['14. Closure and learning', 'Every check has passed', 'The complete case', 'Blocks closure if a field is empty', 'Case owner: final classification', 'The full record, until its retention date'],
              ],
            },
            {
              type: 'p',
              text: 'Separate **recommended**, **approved** and **executed** in your case record. A note that says "account secured" is dangerous if the action was only suggested. Typical actions are removing confirmed malicious emails, blocking a link or sender, starting an identity or endpoint investigation, and calling in incident response, finance or legal.',
            },
            {
              type: 'p',
              text: 'Blocks can hurt you too. In Microsoft 365, blocking a domain also stops your own staff from sending to it ([Microsoft Learn](' + MS_BLOCK + ')). If an attacker used a real supplier’s hacked mailbox, blocking that domain stops your real orders. Block the specific link or address instead, and call the supplier.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How to verify that a phishing response worked',
      blocks: [
        {
          type: 'p',
          text: 'This stage is easy to skip, because the tool says the work is done. But when a tool accepts a request, it has agreed to try. Microsoft’s own documentation defines the remediation status "Completed" as actions that "either completed successfully or with some failures" ([Microsoft Learn](' + MS_REMEDIATE + ')). Emails in on-premises or external mailboxes cannot be removed this way at all.',
        },
        {
          type: 'p',
          text: 'Here is an invented example. A removal job targets 41 copies of one email, and its status says "Completed":',
        },
        {
          type: 'table',
          caption: 'Illustrative result behind one "Completed" status',
          head: ['Result', 'Copies', 'What to do next'],
          rows: [
            ['Removed', '36', 'Nothing more for the mailbox'],
            ['Already removed earlier', '2', 'Confirm who removed them, and when'],
            ['Failed', '1', 'Retry, then check that mailbox by hand'],
            ['Not actionable: delivered to an outside mailbox', '2', 'Out of reach. Contact both people directly'],
            ['**Total**', '**41**', '**Three copies are still a risk**'],
          ],
        },
        {
          type: 'p',
          text: 'Check each action by looking at the real result, and not at the tool’s reply:',
        },
        {
          type: 'table',
          caption: 'What to check after each containment action',
          head: ['Action', 'Weak evidence', 'Better evidence'],
          rows: [
            ['Remove emails', 'The job says "Completed"', 'A new search finds no copies in reachable mailboxes, and every failure is listed'],
            ['Block a link or sender', 'The rule exists', 'A safe test shows the block working. The expiry date is on the case'],
            ['Reset a password', 'The reset was sent', 'Old sessions are ended, and no unknown sign-in follows'],
            ['End sessions', 'The command succeeded', 'Connected applications were checked too'],
            ['Check an account', 'A ticket was opened', 'The identity team recorded its findings'],
            ['Consider all recipients', 'The reporter was helped', 'Every recipient has a status: no action seen, clicked or exposed'],
          ],
        },
        {
          type: 'p',
          text: 'Two details are easy to miss. In Microsoft 365, block entries for senders, files and links expire after 30 days by default ([Microsoft Learn](' + MS_BLOCK + ')). And ending a user’s sessions may not take effect everywhere at once. Microsoft Entra ID access tokens last one hour by default, and Entra ID "can’t directly revoke a session token issued by an application" ([Microsoft Learn](' + MS_REVOKE + ')). If the person used other business applications, check those as well.',
        },
      ],
    },
    {
      heading: 'What to do if an employee clicked on a phishing link',
      blocks: [
        {
          type: 'p',
          text: 'Start with what happened. Opening an email is not the same as being compromised, and deleting the email does not fix a stolen password. Use the highest row that the evidence supports:',
        },
        {
          type: 'table',
          caption: 'Response by level of interaction',
          head: ['What the person did', 'What it may mean', 'First response'],
          rows: [
            ['Received or opened it', 'Usually no harm on its own', 'Remove the email if it is confirmed malicious. Keep watching'],
            ['Clicked the link', 'They reached the page. Nothing else is proven', 'Ask what they saw and typed. Check sign-ins and the device'],
            ['Opened or ran an attachment', 'The device may be affected', 'Endpoint investigation. Isolate the device if evidence supports it'],
            ['Entered a password', 'Treat the account as exposed', 'Identity team now: disable the account or reset the password, end sessions, review the account'],
            ['Approved an unexpected sign-in request', 'Someone may be signed in right now', 'Same as above, at the highest urgency'],
            ['Replied with information', 'Data may be exposed', 'Record exactly what was sent. Involve the data owner'],
            ['Paid, or changed payment details', 'Possible fraud', 'Call the bank immediately, then finance, legal and law enforcement'],
          ],
        },
        {
          type: 'p',
          text: 'A password reset alone is not enough. Microsoft’s guide for a compromised mailbox prefers disabling the account until the investigation is complete, and treats a reset as the next best step. It also covers ending sessions and reviewing sign-in methods, connected applications, administrator roles, forwarding settings and hidden inbox rules. It adds a warning: do not email the new password, because the attacker may be reading the mailbox ([Microsoft Learn](' + MS_COMPROMISED + ')). In Google Workspace, suspending the user resets their sign-in cookies and OAuth tokens, and the checklist then covers app passwords ([Google](' + G_COMPROMISED + ')).',
        },
        {
          type: 'p',
          text: 'If money moved, time matters most. The FBI’s Internet Crime Complaint Center advises contacting the bank "as soon as fraud is recognized" to request a recall or reversal, then filing a complaint at ic3.gov ([IC3](' + IC3_BEC + ')). Do not wait for the email investigation to finish.',
        },
      ],
    },
    {
      heading: 'Three illustrative phishing investigations',
      blocks: [
        {
          type: 'callout',
          title: 'These scenarios are illustrative',
          text: 'Tarrow Lane Supply and every person, case number and time below are invented to show the workflow. They are not Clickmasters customers, projects or results.',
        },
      ],
      subsections: [
        {
          heading: 'Scenario 1: a fake Microsoft 365 sign-in message',
          blocks: [
            {
              type: 'list',
              ordered: true,
              items: [
                '**Report.** At 9:12 a.m., a sales coordinator reports an email that says their password expires today. Case PH-114 opens with the original message attached.',
                '**Extract and enrich.** The link leads through a redirect to a domain registered two days ago. One reputation source has no result and another says clean. The approved sandbox shows a page that copies a Microsoft sign-in screen.',
                '**Classify.** The copied page is direct evidence, so the analyst confirms the email as malicious. The clean result does not change that.',
                '**Check interaction.** The coordinator says they clicked, but closed the page. The logs agree: one click, and no unusual sign-in.',
                '**Scope.** A search finds 23 recipients. One other person clicked and had a sign-in from an unfamiliar location four minutes later. That person never reported anything.',
                '**Contain.** The approver accepts three actions: remove the emails, block the link, and disable the second account during the investigation. The identity team ends sessions and finds a new forwarding rule, which it removes.',
                '**Verify.** A second search finds no copies. A test confirms the block. The account returns to use only after the identity team signs off.',
                '**Reply.** The coordinator gets a message: "You were right, it was phishing. Your report helped us protect a colleague. You do not need to do anything."',
              ],
            },
          ],
        },
        {
          heading: 'Scenario 2: several finance employees report the same invoice',
          blocks: [
            {
              type: 'p',
              text: 'Four people in finance report emails from a known supplier, with an invoice and new bank details. The subjects differ, but the reply-to address is the same, so the workflow suggests one case and the analyst agrees. The sending domain is the supplier’s real one and passes authentication. The reply-to address is a lookalike with one extra letter.',
            },
            {
              type: 'list',
              ordered: true,
              items: [
                '**Compare.** The new bank details do not match the approved supplier record. That is a strong warning, but not proof of fraud, because suppliers do change banks.',
                '**Confirm by phone.** Finance calls the supplier on the number already in its records, and never the one in the email. The supplier did not send the message. Its mailbox has been hacked.',
                '**Look for payments.** One $18,400 payment was approved that morning. Finance calls the bank at once to ask for a recall, and the company files a report with IC3.',
                '**Contain with care.** The team removes the emails and blocks the lookalike domain. In Microsoft 365, a domain block checks the From address ([Microsoft Learn](' + MS_BLOCK + ')). These emails show the real supplier there, so the block will not stop new ones. It does stop staff from replying to the attacker. To cover the gap without blocking the real supplier, messages from that supplier are held for review until its mailbox is secure.',
                '**Verify.** The search is clean, the supplier record is unchanged, and the bank confirms in writing what happened to the payment. Until that answer arrives, the case stays open.',
              ],
            },
            {
              type: 'p',
              text: 'The controls that stop this earlier are in our guide to [verifying changes to vendor bank details](/blog/vendor-bank-account-change-verification-automation).',
            },
          ],
        },
        {
          heading: 'Scenario 3: an attachment that nobody can classify',
          blocks: [
            {
              type: 'p',
              text: 'A recruiter reports a password-protected file from a "job applicant." The password is in the email. Automated scanning cannot open the file, so the workflow sets "insufficient evidence" and does not mark it clean. The recruiter says they opened it, saw a blank page and closed it.',
            },
            {
              type: 'list',
              ordered: true,
              items: [
                '**Handle safely.** The file stays in restricted storage. A hash lookup finds nothing. Because it may contain an applicant’s personal data, it is not uploaded to a public service.',
                '**Investigate the device.** The file was opened, so the endpoint team checks the laptop without waiting for a verdict. The recruiter is asked to stop using it, and gets a spare.',
                '**Analyze.** An analyst opens the file in an isolated environment. It tries to contact an unknown site, but the site no longer responds. The evidence is suspicious and incomplete.',
                '**Escalate by rule.** The policy says that an unclear file that was opened goes to a senior analyst within two hours. They classify it as "likely malicious," write down why, and approve rebuilding the laptop as a precaution.',
                '**Reply honestly.** "We could not confirm what the file does. We are replacing your laptop to be safe. Thank you for telling us that you opened it."',
              ],
            },
            {
              type: 'p',
              text: 'The final record says "likely malicious, not confirmed." That is a valid result. A forced "safe" or "malicious" would hide what the team did not know.',
            },
          ],
        },
      ],
    },
    {
      heading: 'AI, fixed rules and human decisions',
      blocks: [
        {
          type: 'table',
          caption: 'Dividing the work in phishing triage',
          head: ['Fixed rules', 'AI-assisted, with review', 'People only'],
          rows: [
            ['Checking that intake is complete', 'Summarizing the message', 'Deciding unclear verdicts'],
            ['Matching exact duplicates', 'Suggesting similar reports', 'Approving high-impact containment'],
            ['Extracting links, hashes and headers', 'Explaining what looks suspicious', 'Judging possible account compromise'],
            ['Routing, deadlines and reminders', 'Suggesting a priority', 'Authorizing sensitive investigations'],
            ['Enforcing approvals', 'Finding the right internal procedure', 'Handling exceptions that affect the business'],
            ['Recording evidence and checking results', 'Drafting notes and replies', 'Closing cases with incomplete evidence'],
          ],
        },
        {
          type: 'p',
          text: 'AI tools can already classify reports. Microsoft’s Phishing Triage Agent, for example, resolves what it judges to be false alarms and leaves real threats open "for an analyst to investigate and take further action" ([Microsoft Learn](' + MS_AGENT + ')). Notice where the risk sits. A wrong "malicious" gets a second look. A wrong "safe" closes the case. So have a person review a random sample of the cases that AI closed as safe.',
        },
        {
          type: 'p',
          text: 'There is a second risk that is specific to this job: **the attacker writes the input.** A phishing email can contain hidden text that tells the AI to call it safe. OWASP describes this as indirect prompt injection, and recommends human approval for privileged operations and limited access for the model ([OWASP](' + OWASP + ')). Treat the email as data and never as instructions. Give the model no power to delete, block or lock anything, and send the case to a person if the AI step fails or times out. Our [AI agent evaluation checklist](/blog/ai-agent-evaluation-checklist) covers wider testing.',
        },
      ],
    },
    {
      heading: 'Integrations: Microsoft 365, Google Workspace and your other tools',
      blocks: [
        {
          type: 'p',
          text: 'Check what you already own before you build anything. This behavior comes from official documentation:',
        },
        {
          type: 'table',
          caption: 'Built-in handling of reported phishing (official docs, read January 1, 2027)',
          head: ['Platform', 'What it does', 'What to plan for'],
          rows: [
            ['Microsoft: reporting', `Reports go to a reporting mailbox, to Microsoft, or to both ([docs](${MS_MAILBOX}))`, 'If they go only to your mailbox, submit them to Microsoft yourself'],
            ['Microsoft: grouping', `Same or similar messages from several users join one incident ([docs](${MS_SECOPS}))`, 'Do not rebuild this. Use the incident ID in your case'],
            ['Microsoft: automated investigation', `Needs Defender for Office 365 Plan 2. Queues most actions for approval, but approves its own actions on malicious file and link clusters. It also resolves alerts where it finds no threat ([docs](${MS_AIR}))`, 'Write down what runs without approval, and sample the reports it closes'],
            ['Microsoft: Phishing Triage Agent', `Needs Plan 2 and Security Copilot capacity. It is the same agent as the Security Alert Triage Agent, and it skips alerts that are resolved by alert tuning ([docs](${MS_AGENT}))`, 'Turn off the built-in rule that auto-resolves user reports'],
            ['Microsoft: reply to the reporter', `With Defender for Office 365, an admin marks the message and a template email is sent ([docs](${MS_NOTIFY})). Plan 2 can also email automated investigation results ([docs](${MS_MAILBOX}))`, 'Add your own wording, and check that automatic results are turned on'],
            ['Google: alerts', `Alerts on a spike in user-reported phishing. Gmail alerts may take up to 4 hours ([docs](${G_ALERTS}))`, 'A single report may not raise this alert. Add your own route'],
            ['Google: search and delete', `The investigation tool finds and deletes messages. Gmail log events need certain editions ([docs](${G_INVESTIGATE}))`, 'Check your edition first'],
            ['Google: second approval', `A super admin can require a reviewer for actions on more than 300 items. Requests expire after 72 hours. Certain editions only ([docs](${G_REVIEWER}))`, 'Smaller actions need your own approval step'],
          ],
        },
        {
          type: 'p',
          text: 'If one platform holds all your email, identity and devices, its built-in features may be enough. A separate workflow helps when reports come from several channels, when finance or HR must act, or when approvals and proof sit in different systems. The usual connections are:',
        },
        {
          type: 'table',
          caption: 'Systems to connect and what each one provides',
          head: ['System', 'Role in the workflow'],
          rows: [
            ['Email security or email gateway', 'Original message, delivery logs, search and removal'],
            ['Threat intelligence and sandbox', 'Reputation and safe analysis'],
            ['Identity and access management', 'Sign-ins, sessions and account actions'],
            ['Endpoint detection and response', 'What ran on the device, and isolation'],
            ['SIEM and SOAR', 'Log search, and running approved steps'],
            ['ITSM or ticketing', 'Case, owner, deadline and approvals'],
            ['Chat and on-call tools', 'Alerts that someone must accept'],
            ['Reporting and audit', 'Evidence, trends and KPIs'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Native integration:** built and supported by the vendor. Use it first where it fits.',
            '**API-based integration:** your workflow calls each tool. Use webhooks or events for speed, and a scheduled query to catch anything that was missed.',
            '**Custom workflow:** adds your own rules, such as a call to finance whenever payment details appear.',
          ],
        },
        {
          type: 'p',
          text: 'These are common examples, not a list of Clickmasters partnerships or ready-made connectors. Give each connection its own account with the fewest permissions it needs. One that reads reports should not be able to delete email. Our [data and integration services](/services/data-and-integration) cover this kind of work.',
        },
      ],
    },
    {
      heading: 'Security, privacy and governance',
      blocks: [
        {
          type: 'p',
          text: 'A store of reported emails holds live threats and private messages side by side. People report real payslips, medical notes and customer complaints by mistake. Decide these points before launch:',
        },
        {
          type: 'list',
          items: [
            '**Who can read reported emails.** Limit it to the people who investigate, and log every view.',
            '**How long you keep them.** Set separate periods for confirmed threats and harmless emails. Ask legal about holds and about the rules that apply to you.',
            '**What may leave the company.** List approved analysis services, and what may be sent to each.',
            '**Where files are opened.** Only in an isolated environment, and never on an analyst’s everyday computer.',
            '**How far an investigation goes.** Check the activity connected to the case, not everything the employee did that week. Involve HR or legal if the purpose changes.',
            '**Who approves what.** Name a backup for every approver. Attackers do not avoid weekends.',
            '**How to undo a mistake.** Keep a tested way to restore a wrongly removed email and lift a wrong block.',
            '**Who may know.** Confirmed compromises are confidential. Tell people only what they need.',
          ],
        },
        {
          type: 'p',
          text: 'NIST’s current incident response guide, SP 800-61 Revision 3, replaced the 2012 version in April 2025 and is built around the Cybersecurity Framework 2.0 ([NIST](' + NIST_61 + ')). Two outcomes in that framework describe this workflow well: "Incident reports are triaged and validated" ([RS.MA-02](' + CSF_MA02 + ')), and investigation actions are recorded with "the records’ integrity and provenance" preserved ([RS.AN-06](' + CSF_AN + ')). Good records support an audit, but they do not make you compliant on their own.',
        },
      ],
    },
    {
      heading: 'Phishing incident response playbook: one page to copy',
      blocks: [
        {
          type: 'p',
          text: 'Use this as a starting point, and replace the roles with names. Microsoft publishes a longer [phishing investigation playbook](' + MS_PLAYBOOK + ') for its own tools.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Confirm receipt,** and ask: did you click, open, type, approve, reply or pay?',
            '**Secure the original message.** If it is missing, get it from the mail system.',
            '**If a password was entered or money moved, act on that now.** Do the rest in parallel.',
            '**Check for an open case.** Link the report if it matches.',
            '**List the indicators** and check them in approved tools only.',
            '**Classify and set the priority.** If it is unclear, give it to an analyst with a deadline.',
            '**Find every recipient,** and record what each one did.',
            '**Get approval** for each action that affects accounts, devices or business email.',
            '**Act, then verify.** Search again, test the block and confirm account checks.',
            '**Reply to the reporter,** and instruct anyone else affected.',
            '**Close with evidence,** and fix one thing that let the email through.',
          ],
        },
      ],
      subsections: [
        {
          heading: 'Phishing incident report template, with a completed example',
          blocks: [
            {
              type: 'p',
              text: 'These fields work in a ticket, a form or a spreadsheet. The entries come from fictional scenario 1:',
            },
            {
              type: 'table',
              caption: 'Phishing case record: fields and a fictional completed example',
              head: ['Field', 'Example entry'],
              rows: [
                ['Case and owner', 'PH-114, security analyst on duty'],
                ['Reported by, channel', 'Sales coordinator, report button'],
                ['Received, reported', '8:57 a.m., 9:12 a.m.'],
                ['Evidence', 'Original message stored, with its hash'],
                ['Related reports', 'None. Case found 23 recipients'],
                ['Indicators', 'Link domain, redirect address, sender address (all unclickable)'],
                ['Checks', 'Source A: no result. Source B: clean. Sandbox: copied sign-in page'],
                ['Classification and reason', 'Confirmed malicious: the page imitates a Microsoft sign-in'],
                ['User interaction', '2 clicked. 1 had a suspicious sign-in. 21 no click seen'],
                ['Actions approved', 'Remove emails, block link, disable one account. Approved by the IT manager, 9:41 a.m.'],
                ['Actions done', 'All three, by 9:52 a.m. Forwarding rule also removed'],
                ['Verification', 'New search at 10:30 a.m.: no copies. Block tested. Identity team signed off at 2:15 p.m.'],
                ['Reporter told', '10:35 a.m.'],
                ['Follow-up', 'Block expires in 30 days: review. Alert on new forwarding rules, owner IT'],
                ['Closed, keep until', '2:40 p.m. Date set by the retention policy'],
              ],
            },
          ],
        },
        {
          heading: 'What to tell the employee',
          blocks: [
            {
              type: 'table',
              caption: 'Reply templates by status',
              head: ['Status', 'Message'],
              rows: [
                ['Report received', '"Thank you. We have your report. Please do not click, reply or forward. If you clicked or entered anything, call us now."'],
                ['Under investigation', '"We are still checking this email. Please leave it alone until you hear from us."'],
                ['More information needed', '"Did you open the attachment? Either answer helps, and you are not in trouble."'],
                ['Confirmed malicious', '"It was phishing. We have taken action, and you do not need to do anything else."'],
                ['Confirmed legitimate', '"This one is real, and you can use it. Reporting it was still the right call."'],
              ],
            },
            {
              type: 'p',
              text: 'Leave out other people’s names, who clicked, and how you detected it. Replies are worth the effort: in the study above, employees who received positive feedback were more likely to report more emails ([Lain, Kostiainen and Čapkun](' + ETH + ')).',
            },
          ],
        },
      ],
    },
    {
      heading: 'KPIs for phishing report management',
      blocks: [
        {
          type: 'p',
          text: 'Use the median as well as the average, because one forgotten case can distort an average. We give no benchmarks. Published targets define these terms differently, so your own trend is the fair comparison.',
        },
        {
          type: 'table',
          caption: 'What to measure and how to read it',
          head: ['KPI', 'Formula', 'How to read it'],
          rows: [
            ['Time to acknowledgment', 'First reply − time reported', 'Should be near zero. If not, intake is broken'],
            ['Time to initial triage', 'First review − time reported', 'Split by business hours and nights'],
            ['Time to classification', 'Category set − time reported', 'Report it with the reopened rate, or speed hides errors'],
            ['Automatic enrichment rate', 'Cases with every planned check done ÷ cases', 'Failed lookups count as not enriched'],
            ['Duplicate report rate', 'Reports joined to an existing case ÷ reports', 'A high rate shows alert employees, not waste'],
            ['Human review rate', 'Cases an analyst decided ÷ cases', 'Should fall slowly. A sudden drop needs checking'],
            ['False-positive rate', 'Safe emails labeled malicious ÷ all emails confirmed safe', 'Track missed threats too. They matter more'],
            ['Confirmed malicious rate', 'Reports confirmed malicious ÷ reports', 'Describes the mix. A low rate is not a failure'],
            ['Time to approved containment', 'Action done − threat confirmed', 'Measure the wait for approval separately'],
            ['Verified containment rate', 'Actions with a passed check ÷ actions done', 'The most useful number here'],
            ['Repeat campaign detection', 'New reports matched to a past campaign ÷ reports later found to belong to one', 'Shows whether grouping works'],
            ['Feedback completion', 'Reporters told the outcome ÷ reporters', 'Aim for everyone'],
            ['Reopened cases', 'Cases reopened for missed work ÷ cases closed', 'Read the reasons, not only the rate'],
          ],
        },
        {
          type: 'p',
          text: 'Do not reward people for reporting fewer emails, and do not publish a list of who clicked. Both teach staff to stay silent. Our [reporting automation services](/services/ai-reporting-automation) can help once the case data is reliable.',
        },
      ],
    },
    {
      heading: 'How to automate phishing reports in ten steps',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Map the channels.** Find every way people report today, including the colleague they message.',
            '**Define evidence and retention.** Decide what each case must hold, who can see it and for how long.',
            '**Write the categories and severity rules.** Test them on 20 old reports. If two analysts disagree, rewrite the rule.',
            '**Connect one channel to one case workflow.** Add the automatic receipt.',
            '**Add duplicate matching and enrichment.** Start with exact matches only.',
            '**Add investigation and escalation routes.** Include identity, endpoint, finance and legal contacts.',
            '**Add containment with approval.** Begin with email removal, which is the easiest to undo.',
            '**Add verification and employee replies.** Do not launch step 7 for long without this.',
            '**Test with past and simulated reports.** Include a missing original, a failed lookup, an absent approver and a removal that partly fails.',
            '**Expand slowly.** Automate one more decision only after its record is good.',
          ],
        },
        {
          type: 'p',
          text: '**Start in analyst-review mode.** The workflow proposes, and a person decides every case. Compare the two for several weeks. You will see where the rules are wrong before they can remove a real customer’s email. When you do automate closing, start with a narrow group, such as your own newsletters, and keep checking samples.',
        },
        {
          type: 'p',
          text: 'Afterward, [monitor the workflow itself](/blog/ai-automation-monitoring). Send a harmless test report through every channel on a schedule, because a broken intake looks exactly like a quiet week.',
        },
      ],
    },
    {
      heading: 'Common mistakes in phishing response automation',
      blocks: [
        {
          type: 'table',
          caption: 'Twelve mistakes and how to avoid them',
          head: ['Mistake', 'Do this instead'],
          rows: [
            ['Treating every report as a confirmed attack', 'Classify first, with "insufficient evidence" as an option'],
            ['Losing the original message', 'Collect an attached .EML or .MSG, never a forward'],
            ['Investigating duplicates separately', 'Link them to one case, and keep each reporter’s answers'],
            ['Relying on one reputation source', 'Combine sources with sandbox results and business context'],
            ['Reading "clean" as "safe"', 'Record it as "nothing found at this time"'],
            ['Deleting every reported email automatically', 'Remove only what is confirmed, and keep a way to restore it'],
            ['Ignoring clicks and passwords', 'Ask every reporter, and check every recipient'],
            ['Giving the automation administrator rights', 'Use separate accounts with narrow permissions'],
            ['Uploading company files to public services', 'Look up the hash first, then use approved private analysis'],
            ['Closing when the tool says "Completed"', 'Search again and account for every copy'],
            ['Leaving the reporter without an answer', 'Send the outcome automatically'],
            ['Letting an AI verdict trigger any action', 'Limit AI to suggestions, and require approval'],
          ],
        },
      ],
    },
    {
      heading: 'How Clickmasters can help',
      blocks: [
        {
          type: 'p',
          text: 'Clickmasters is a business automation company. We do not sell email security, and we are not an incident response provider. A workflow supports those services and does not replace them. We can build the layer that connects them: collecting reports, grouping cases, routing decisions, enforcing approvals, tracking checks and sending replies.',
        },
        {
          type: 'p',
          text: 'The company was founded in 2022 and has delivered more than 1,000 projects across many kinds of work. They are not all security projects. This kind of build fits our [workflow automation services](/services/ai-workflow-automation), and [AI agents and assistants](/services/ai-agents-and-assistants) can help with summaries and drafts. If nobody has agreed who approves an account lockout, begin with [business process automation](/services/business-process-automation), because that is a decision and not a software problem.',
        },
        {
          type: 'p',
          text: 'Two related guides may help. [User access reviews](/blog/user-access-review-automation) limit what a stolen account can reach, and [vendor risk monitoring](/blog/vendor-risk-monitoring-automation) covers what to do when a supplier is the one that was breached.',
        },
        {
          type: 'callout',
          title: 'Trace your last ten reports',
          text: 'Bring your last ten phishing reports to a [free automation audit](/free-automation-audit), with names and sensitive content removed. We will follow each one from the click to the close, and show where it waited, what was never checked and which steps your current tools can already handle.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What happens after an employee reports a phishing email?',
      answer:
        'The security or IT team should save the original message, check its sender, links and attachments, and decide whether it is malicious. If it is, they find everyone who received it, learn who interacted with it, remove it and secure any affected accounts. The employee should then be told the outcome.',
    },
    {
      question: 'What is automated phishing email triage?',
      answer:
        'It is the use of software to sort reported emails. The system extracts links, files and sender details, checks them in approved tools, groups duplicates and suggests a category and priority. Clear cases can move quickly, and uncertain ones go to an analyst.',
    },
    {
      question: 'How can businesses automate phishing report investigations?',
      answer:
        'Connect one reporting channel to one case system, then add automatic evidence capture, duplicate matching and lookups. Next, add routes to the people who handle accounts, devices and payments. Keep human approval for containment, and have an analyst review every result until the rules prove reliable.',
    },
    {
      question: 'How are duplicate phishing reports handled?',
      answer:
        'Link them to one case by message ID, attachment hash or web address. Similar wording or subject lines should only suggest a match for an analyst to confirm. Keep every reporter’s name and answers, because one of them may have clicked or entered a password.',
    },
    {
      question: 'What information should a phishing report contain?',
      answer:
        'The original email as an attachment, who reported it, when it was received and when it was reported. Ask whether the person clicked, opened a file, entered a password, approved a sign-in, replied or paid. A screenshot helps, but it does not replace the original message.',
    },
    {
      question: 'Can AI determine whether an email is phishing?',
      answer:
        'AI can give a useful opinion and explain it, but it can be wrong, and attackers can hide text in an email to mislead it. Use it to summarize and suggest. A person should confirm unclear cases, approve high-impact actions and review a sample of emails that AI marked as safe.',
    },
    {
      question: 'Should reported phishing emails be automatically deleted?',
      answer:
        'Not from every mailbox. Many reported emails are harmless, so automatic deletion can remove real business messages. Keep the evidence first, then remove confirmed threats with a method you can undo. Some report buttons delete the reporter’s own copy, which does not affect other people’s mailboxes.',
    },
    {
      question: 'How can security teams identify a phishing campaign?',
      answer:
        'Search for what the emails share: message ID, link domain, attachment hash, sending server, reply-to address and unusual wording. Attackers vary the subject and sender, so one search is not enough. Look at delivery times and recipients too, and repeat the search later.',
    },
    {
      question: 'What happens if an employee clicks a phishing link?',
      answer:
        'A click alone does not prove a compromise. Ask what the person saw and did, then check sign-in and device logs. If they entered a password or approved a sign-in, treat the account as exposed: reset access, end sessions, and check forwarding rules and connected applications.',
    },
    {
      question: 'How can organizations verify that a phishing response was successful?',
      answer:
        'Check the result and not the tool’s status message. Run a new search for the email, list any copies that could not be removed, test the block and confirm that the account investigation finished. Every recipient should have a recorded status before the case closes.',
    },
  ],
  related: [
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/services/ai-agents-and-assistants', label: 'AI agents and assistants' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/blog/support-ticket-triage-automation', label: 'Support ticket triage automation' },
    { href: '/blog/cloud-security-misconfiguration-remediation-automation', label: 'Cloud misconfiguration remediation' },
    { href: '/blog/ai-security-questionnaire-automation', label: 'AI security questionnaire automation' },
  ],
  sources: [
    { label: 'NIST SP 800-61 Rev. 3: Incident Response Recommendations', url: NIST_61, checked: '2027-01-01' },
    { label: 'NIST CSF 2.0, RS.MA-02 (CSF Tools copy)', url: CSF_MA02, checked: '2027-01-01' },
    { label: 'NIST CSF 2.0, RS.AN Incident Analysis (CSF Tools copy)', url: CSF_AN, checked: '2027-01-01' },
    { label: 'CISA: Recognize and Report Phishing', url: CISA, checked: '2027-01-01' },
    { label: 'FBI IC3: Business Email Compromise', url: IC3_BEC, checked: '2027-01-01' },
    { label: 'Microsoft Learn: Report phishing and suspicious emails in Outlook', url: MS_REPORT, checked: '2027-01-01' },
    { label: 'Microsoft Learn: User reported settings', url: MS_MAILBOX, checked: '2027-01-01' },
    { label: 'Microsoft Learn: Admin review for user reported messages', url: MS_NOTIFY, checked: '2027-01-01' },
    { label: 'Microsoft Learn: Security Operations Guide for Defender for Office 365', url: MS_SECOPS, checked: '2027-01-01' },
    { label: 'Microsoft Learn: Automated investigation and response', url: MS_AIR, checked: '2027-01-01' },
    { label: 'Microsoft Learn: Phishing Triage Agent', url: MS_AGENT, checked: '2027-01-01' },
    { label: 'Microsoft Learn: Remediate malicious email', url: MS_REMEDIATE, checked: '2027-01-01' },
    { label: 'Microsoft Learn: Tenant Allow/Block List', url: MS_BLOCK, checked: '2027-01-01' },
    { label: 'Microsoft Learn: UrlClickEvents table', url: MS_CLICKS, checked: '2027-01-01' },
    { label: 'Microsoft Learn: How email authentication works', url: MS_AUTH, checked: '2027-01-01' },
    { label: 'Microsoft Learn: Revoke user access in an emergency', url: MS_REVOKE, checked: '2027-01-01' },
    { label: 'Microsoft Learn: Respond to a compromised email account', url: MS_COMPROMISED, checked: '2027-01-01' },
    { label: 'Microsoft Learn: Phishing investigation playbook', url: MS_PLAYBOOK, checked: '2027-01-01' },
    { label: 'Google Workspace: View alert details', url: G_ALERTS, checked: '2027-01-01' },
    { label: 'Google Workspace: Investigate reports of malicious emails', url: G_INVESTIGATE, checked: '2027-01-01' },
    { label: 'Google Workspace: Require reviewers for bulk actions', url: G_REVIEWER, checked: '2027-01-01' },
    { label: 'Google Workspace: Identify and secure compromised accounts', url: G_COMPROMISED, checked: '2027-01-01' },
    { label: 'Lain, Kostiainen and Čapkun: Phishing in Organizations (arXiv 2112.07498)', url: ETH, checked: '2027-01-01' },
    { label: 'VirusTotal: How it works', url: VT_HOW, checked: '2027-01-01' },
    { label: 'VirusTotal: Private Scanning', url: VT_PRIVATE, checked: '2027-01-01' },
    { label: 'OWASP: LLM01 Prompt Injection', url: OWASP, checked: '2027-01-01' },
  ],
};
