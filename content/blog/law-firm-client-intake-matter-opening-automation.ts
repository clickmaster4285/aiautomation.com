// content/blog/law-firm-client-intake-matter-opening-automation.ts
// Research, keyword ownership and sources: content/seo-content/blog-law-firm-client-intake-matter-opening-automation-seo/
// (README report and score, 02 competitors and SERP, 03 keywords with autocomplete data, 06 evidence, 10 images).
// Uniqueness gate (22 Dec 2026): /industries/ai-automation-for-law-firms (sector view, ethics) and
// /products/industry-specific-ai-automation/ai-legal-automation (software and services; owns "legal workflow automation",
// "law firm intake automation", "conflict check automation", "engagement letter automation", "matter onboarding
// automation") describe intake, conflicts, engagement and matter opening in one section each. No blog post covers them.
// This post is the operational guide: staged statuses, data minimization before conflict review, name normalization and
// related entities, duplicate prospective clients, possible-match handling, the conflict gate, engagement and signature
// status, controlled matter creation, exceptions, metrics and AI governance. It links to both commercial pages and does
// not repeat their service lists. The /solutions/*/for-law-firms pages are noindexed (lib/solution-indexing.ts).
// Primary keyword: "law firm client intake process" (title, H1, intro, 2 H2s). It is a Google autocomplete phrase and is
// not owned by the product page. Secondary: law firm conflict check process, new matter opening process, legal client
// intake workflow, law firm client onboarding process, prospective client confidentiality, conflict check preparation.
// "Law firm intake automation" is used once as the anchor to the product page that owns it.
// Keyword data: Google Trends returned HTTP 429; Ubersuggest needs a sign-in. Google/DuckDuckGo autocomplete and live US
// SERPs only (03-keywords.md). Nothing estimated.
// Facts only from pages read 22 Dec 2026 (06-evidence.md). americanbar.org refuses automated access (403, also to the
// fetch agent), so: Rule 1.18 text and comments are quoted from Minnesota's adopted rule (revisor.mn.gov), with D.C.'s
// different wording as a variation example; Formal Opinion 510 is described through the ABA Business Law Section's
// Business Law Today (13 Jun 2024); Formal Opinion 512 (29 Jul 2024) is quoted as reproduced in NCBE's The Bar Examiner;
// California State Bar practical guidance (approved 14 May 2026); Clio webhooks guide; Docusign status codes and Connect.
// Not legal advice; state rules vary and the post says so. AI never clears conflicts, accepts matters, sets terms,
// gives advice or calculates deadlines here. The Ohio example is hypothetical and labeled; all names are invented.
// Company facts (founded 2022, 1,000+ projects) are owner-confirmed. No links in FAQ answers. US spelling ("inquiry").
import type { BlogArticle } from './types';

const MN_RULE_1_18 = 'https://www.revisor.mn.gov/court_rules/rule/prcond-1.18/pdf';
const MN_RULE_1_5 = 'https://www.revisor.mn.gov/court_rules/rule/prcond-1.5/pdf';
const DC_RULE_1_18 = 'https://dcbar.org/for-lawyers/legal-ethics/rules-of-professional-conduct/client-lawyer-relationship/duties-to-prospective-client';
const BLT_OP_510 = 'https://businesslawtoday.org/2024/06/conflicts-and-imputation-from-the-client-that-never-was/';
const ABA_OP_512 = 'https://www.americanbar.org/content/dam/aba/administrative/professional_responsibility/ethics-opinions/aba-formal-opinion-512.pdf';
const NCBE_OP_512 = 'https://thebarexaminer.ncbex.org/article/fall-2024/generative-artificial-intelligence-tools/';
const CALBAR_AI = 'https://www.calbar.ca.gov/Portals/0/documents/ethics/Generative-AI-Practical-Guidance.pdf';
const CLIO_WEBHOOKS = 'https://docs.developers.clio.com/guides/clio-manage/webhooks/';
const DOCUSIGN_STATUS = 'https://developers.docusign.com/docs/esign-rest-api/esign101/concepts/envelopes/status-codes/';
const DOCUSIGN_CONNECT = 'https://developers.docusign.com/platform/webhooks/connect/';

const IMG = '/images/blog/law-firm-client-intake-matter-opening-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const lawFirmClientIntakeMatterOpeningAutomation: BlogArticle = {
  slug: 'law-firm-client-intake-matter-opening-automation',
  title: 'Automating the Law Firm Client Intake Process | Clickmasters',
  metaDescription:
    'Automate the law firm client intake process in stages: capture inquiries, prepare conflict searches, wait for a lawyer’s decision, then open the matter.',
  keywords:
    'law firm client intake process, law firm conflict check process, new matter opening process, legal client intake workflow, law firm client onboarding process, prospective client confidentiality, conflict check preparation, client intake process law firm, how do law firms do conflict checks, how to automate client intake at a law firm',
  h1: 'Law Firm Client Intake Process: From First Inquiry to Opened Matter',
  excerpt:
    'A staged guide to automating the administration between a prospective client’s first inquiry and an opened matter: minimum data before conflicts, name normalization, a conflict-review gate, engagement and signature tracking, and controlled matter creation, with lawyers making every legal decision.',
  ogImage: `${IMG}/og.webp`,
  category: 'AI Workflow Automation',
  datePublished: '2026-12-22',
  dateModified: '2026-12-22',
  readMinutes: 20,
  intro: [
    'A prospective client fills in the website form on Sunday night. On Monday a partner forwards it from her inbox to an assistant, who retypes the names into the conflicts search, spelling the other side’s company two different ways. Meanwhile the same person phones the front desk and is booked for a consultation before anyone has seen the search results. By Thursday an associate has drafted an engagement letter from last year’s template, and a matter has been opened in the practice management system because someone needed a number to record time against.',
    'Nothing in that sequence required legal judgment, and nearly every step could have gone in the wrong order. The law firm client intake process is a chain of administrative handoffs around a few decisions that only lawyers can make: whether there is a conflict, whether to take the matter, on what terms and scope. When inquiries, party names, search results, letters and matter records live in different tools, the handoffs fail first, and the order of the decisions goes with them.',
    'This guide is for managing partners, practice managers and operations leads at US law firms. It sets out an eleven-stage workflow from first inquiry to opened matter, with an explicit gate where the workflow stops until the person responsible for conflicts records a decision. It covers what to collect before that gate, how to handle names and possible matches, how to keep engagement and matter creation in the right order, and how professional responsibility rules on prospective clients and generative AI shape the design. It is general information about workflow design, not legal advice; your firm applies its own jurisdiction’s rules.',
  ],
  keyTakeaways: [
    'Treat intake as **stages with statuses**, and let nothing skip a stage: inquiry, conflict review, engagement, opened matter.',
    'Collect **only what the conflict search and intake decision need** before conflicts are reviewed; ask for the full story after.',
    'Automation **prepares and routes** the conflict search; the person responsible for conflicts **decides**, and that decision is recorded.',
    'Keep submitted names exactly as given, add normalized versions alongside, and **never merge uncertain identities** automatically.',
    'A **sent** engagement letter is not an **executed** one; open the matter only when your firm’s acceptance conditions are all met.',
    'Check whether any AI tool in the flow **retains or trains on** what you send it, before prospective-client data goes anywhere near it.',
  ],
  sections: [
    {
      heading: 'What is law firm client intake automation?',
      blocks: [
        {
          type: 'p',
          text: 'Law firm client intake automation handles the administrative side of taking on new work with forms, workflow rules, integrations and, in a few places, AI: capturing every inquiry in one place, collecting the right information at the right stage, preparing the conflict search, routing it for review, scheduling consultations, preparing engagement documents from approved templates, tracking signatures and opening the matter in the practice management system once the firm’s conditions are met.',
        },
        {
          type: 'p',
          text: 'It is not legal advice and it does not make legal decisions. Whether a conflict exists, whether it can be waived, whether the firm takes the matter, what the scope and fee terms are, and when a deadline falls are professional judgments. The workflow’s job is to bring the right information to the right person, wait for the decision, record it and act on it.',
        },
        {
          type: 'table',
          caption: 'What the intake workflow coordinates and what lawyers decide',
          head: ['Workflow coordination (automate)', 'Professional decisions (lawyers)'],
          rows: [
            ['Capture inquiries from every channel into one record', 'Whether the person is owed prospective-client duties in a borderline case'],
            ['Ask for the minimum fields before conflict review', 'What information is reasonably necessary for this matter type'],
            ['Normalize names and flag possible duplicates', 'Whether two records are the same person or entity'],
            ['Assemble and run the conflict search request', 'Whether there is a conflict, and whether it can be resolved'],
            ['Hold every later step until a decision is recorded', 'Whether to accept or decline the matter'],
            ['Schedule the consultation and send reminders', 'What to say in the consultation'],
            ['Fill the engagement template from validated data', 'Scope, fee basis and terms of the engagement'],
            ['Track signature status and create the matter on the trigger', 'Deadlines, limitation periods and docketing entries'],
          ],
        },
        {
          type: 'p',
          text: 'For the broader picture of what firms automate across the practice, see our overview of [AI automation for law firms](/industries/ai-automation-for-law-firms). This guide stays on one legal client intake workflow: the controlled transition from inquiry to opened matter, sometimes called the law firm client onboarding process.',
        },
      ],
    },
    {
      heading: 'Inquiry, prospective client, engagement and opened matter',
      blocks: [
        {
          type: 'p',
          text: 'Most intake errors come from treating these as one thing. They are different states with different obligations, and the workflow should record which state each record is in.',
        },
        {
          type: 'table',
          caption: 'The states an intake record passes through',
          head: ['State', 'What it means', 'What it does not mean'],
          rows: [
            ['Inquiry', 'Someone contacted the firm about a possible matter', 'That the firm has agreed to act, or that a client-lawyer relationship exists'],
            ['Prospective client', 'A person who has consulted the firm about possibly forming a client-lawyer relationship', 'That the firm owes the full duties owed to a client; but confidentiality duties can already apply'],
            ['Conflict review complete', 'The person responsible for conflicts has recorded a decision on the search results', 'That the firm has accepted the matter'],
            ['Engagement sent', 'An approved engagement letter has been sent for signature', 'That the engagement is agreed or executed'],
            ['Engagement executed', 'The engagement letter is signed as the firm requires', 'That every other acceptance condition (such as a retainer, where required) is met'],
            ['Opened matter', 'The firm’s acceptance conditions are met and the matter record is open', 'That deadlines have been calculated; that remains a docketing task for qualified staff'],
          ],
        },
        {
          type: 'p',
          text: 'The prospective-client stage matters because duties start before engagement. Each state adopts its own rules of professional conduct, and many include a rule numbered 1.18, as the ABA Model Rules do. Minnesota’s Rule 1.18, for example, says that “a person who consults with a lawyer about the possibility of forming a client-lawyer relationship with respect to a matter is a prospective client”, and “even when no client-lawyer relationship ensues, a lawyer who has consulted with a prospective client shall not use or reveal information obtained in the consultation”, except as the former-client rule would permit ([Minnesota Rule 1.18](' +
            MN_RULE_1_18 +
            ')). Paragraph (c) goes further: information “that could be significantly harmful” to that person can prevent the lawyer, and in some cases the firm, from acting against them in the same or a substantially related matter.',
        },
        {
          type: 'p',
          text: 'The wording varies by state. The D.C. version, for example, defines a prospective client as a person who “discusses with a lawyer” a possible relationship and points to Rule 1.6 rather than Rule 1.9 in paragraph (b) ([D.C. Bar](' +
            DC_RULE_1_18 +
            ')). Texas, according to the ABA Business Law Section’s Business Law Today, “does not have a version of Rule 1.18” ([Business Law Today](' +
            BLT_OP_510 +
            ')). Build the workflow around the rules of the jurisdictions where your lawyers practice, confirmed by the firm’s ethics counsel or general counsel.',
        },
        {
          type: 'p',
          text: 'Two more points shape the design. A sound law firm conflict check process is not just name matching: related companies, former names, opposing counsel and the substance of the matter can all matter, and only a person can judge a near match. And matter creation should follow the firm’s defined acceptance process rather than an administrative need, such as wanting a number to record time against.',
        },
      ],
    },
    {
      heading: 'Why a manual law firm client intake process breaks down',
      blocks: [
        {
          type: 'list',
          items: [
            '**Inquiries trapped in personal inboxes.** Web forms go to one lawyer, calls to the front desk, referrals to whoever the referrer knows. Nobody sees the full list.',
            '**Slow acknowledgment.** The prospective client hears nothing for days and calls another firm.',
            '**Incomplete party information.** The form asked for the client’s name but not the other side’s, so the conflict search cannot start.',
            '**Different spellings and aliases.** “Smith & Sons”, “Smith and Sons, LLC” and “S&S Holdings” are searched as three unrelated names, or not at all.',
            '**Missing related entities.** Parents, subsidiaries, spouses and former names are not asked for, so the search misses them.',
            '**Repeated data entry.** The same names are typed into the intake sheet, the conflicts database, the calendar, the letter and the practice management system.',
            '**Delayed conflict searches.** Poor records mean the search waits for someone to clean up the names first.',
            '**Too much, too early.** An open “tell us what happened” box invites detailed confidential facts before conflicts have been reviewed.',
            '**Outdated engagement letters.** Letters are copied from an old file instead of the current approved template.',
            '**Signed documents that go nowhere.** The signed letter sits in an e-signature account and never reaches the matter record.',
            '**Premature or incomplete matters.** Matters are opened before conflicts are cleared or the letter is signed, or with the wrong responsible lawyer.',
          ],
        },
        {
          type: 'p',
          text: 'If inquiries arrive in a shared mailbox, the same routing and ownership patterns covered in our guide to [shared inbox automation](/blog/shared-inbox-automation) apply to the very first step.',
        },
      ],
    },
    {
      heading: 'The intake-to-matter-opening workflow',
      blocks: [
        {
          type: 'p',
          text: 'The workflow below has eleven stages. Records move forward only when the condition for the next stage is met, and every stage leaves a record. For each one you will find what triggers it, the information it needs, the automated action, the human responsibility, how exceptions are handled and the record it produces.',
        },
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: 'Law firm intake workflow in eleven stages: integration captures inquiries from forms, email, phone and chat into one record; rules collect only the minimum fields; rules and AI normalize names and flag possible duplicates; rules assemble the conflict search; the person responsible for conflicts reviews the results and records a decision; rules run controlled follow-up for the full intake questions; integration schedules the consultation; rules fill the engagement template for a lawyer to review; integration tracks the signature status; rules create the matter only when every acceptance condition is met; and the log keeps the full history. Gates a person must clear: conflict decision, decision to accept, engagement terms approved, and acceptance conditions confirmed. Never automated: clearing conflicts, giving legal advice, setting scope and fees, and calculating deadlines. Sent is not signed.',
          width: 1920,
          height: 2792,
        },
        {
          type: 'table',
          caption: 'Table A: Intake lifecycle',
          head: ['Stage', 'Required information', 'Automation activity', 'Human approval', 'Output'],
          rows: [
            ['1. Centralized inquiry capture', 'Channel, time, contact details, original message', 'Create one intake record; acknowledge receipt with a “not yet acting” notice', 'Intake staff confirm unclear submissions', 'Intake record with original preserved'],
            ['2. Minimum information', 'Names, other parties, related entities, matter category, practice group', 'Short form or call script; block submission without required fields', 'None, unless the firm’s policy asks for a screen', 'Conflict-ready fields'],
            ['3. Normalization and duplicates', 'Submitted names, existing contacts and matters', 'Add normalized variants; flag possible duplicate records', 'Intake staff confirm or reject proposed links', 'Clean, linked party list'],
            ['4. Conflict-check preparation', 'Party list and roles', 'Build a structured search request; run it where the system allows', 'Conflicts staff check the request is complete', 'Search request and results'],
            ['5. Conflict review gate', 'Search results and context', 'Route to the responsible person; hold every later stage', 'Responsible lawyer or conflicts counsel records the decision', 'Recorded conflict decision'],
            ['6. Controlled follow-up', 'Full intake questions for the matter type', 'Send the detailed questionnaire; remind on gaps', 'Staff handle unusual answers', 'Complete intake file'],
            ['7. Consultation scheduling', 'Lawyer availability, prospective client preferences', 'Offer times, confirm, remind, reschedule', 'Lawyer conducts the consultation', 'Booked and logged consultation'],
            ['8. Engagement documentation', 'Validated intake data, scope and fee terms', 'Fill the approved template; route for review', 'Responsible lawyer approves scope and terms', 'Approved engagement letter'],
            ['9. Signature and status', 'Document version, signers', 'Send for e-signature; track status; chase; expire', 'Lawyer handles revisions requested by the client', 'Executed engagement on file'],
            ['10. Matter creation', 'Acceptance conditions, responsible lawyer, billing details', 'Create matter, contacts, folder, tasks; hand off to docketing', 'Practice manager confirms; docketing staff calculate deadlines', 'Opened matter'],
            ['11. Integration and audit', 'Every event', 'Sync approved records; log who, what, when', 'Periodic review of the log', 'Complete intake history'],
          ],
        },
      ],
      subsections: [
        {
          heading: 'Stage 1: Centralized inquiry capture',
          blocks: [
            {
              type: 'p',
              text: '**Trigger:** a website form, an email to the firm’s intake address, a call logged by reception or an answering service, a chat conversation or a referral. **Required information:** the channel, the time received, contact details and the original message. **Automated action:** every channel feeds one intake record. The original submission is stored unchanged, and an acknowledgment goes out from approved wording that says the firm has not yet agreed to represent the person and asks them not to send details or documents yet. **Human responsibility:** intake staff look at anything the workflow could not classify. **Exceptions:** spam and solicitations are filtered to a review queue, not deleted; an inquiry from an existing client is linked to their contact record and routed to their lawyer. **Resulting record:** an intake record with a reference number and the untouched original.',
            },
          ],
        },
        {
          heading: 'Stage 2: Minimum information collection',
          blocks: [
            {
              type: 'p',
              text: '**Trigger:** a new intake record. **Required information:** only what the conflict search and the initial intake decision need: the prospective client’s name and any business they act for, contact details, the names of the other parties, related entities such as parents, subsidiaries or spouses where the matter type calls for them, a general matter category and the practice group. **Automated action:** a short form or call script with required fields and a plain warning not to include case details. **Human responsibility:** the firm decides, by matter type, what counts as necessary. **Exceptions:** if someone pastes their whole story into a free-text field, the workflow does not spread it further; it is restricted to the intake record and flagged for the conflicts team. **Resulting record:** conflict-ready fields.',
            },
            {
              type: 'p',
              text: 'This is the stage where the professional rules are most concrete. Minnesota’s Comment [4] to Rule 1.18 says that a lawyer considering a new matter “should limit the initial consultation to only such information as reasonably appears necessary for that purpose” ([Minnesota Rule 1.18](' +
                MN_RULE_1_18 +
                ')). ABA Formal Opinion 510 addresses the “reasonable measures” in Rule 1.18(d), and as Business Law Today summarizes it, the opinion “suggests that lawyers provide a warning that they’ve not yet agreed to take on the matter and information should be limited only to what’s necessary for the lawyer to determine whether to move forward” ([Business Law Today](' +
                BLT_OP_510 +
                ')).',
            },
            {
              type: 'table',
              caption: 'What to ask before and after conflict review (adapt by matter type)',
              head: ['Before the conflict decision', 'After the conflict decision, if the firm proceeds'],
              rows: [
                ['Prospective client’s full name and any former names', 'Detailed account of events'],
                ['Business or organization they act for', 'Supporting documents, contracts and correspondence'],
                ['Contact details and preferred contact method', 'Financial details and damages'],
                ['Names of other parties and their counsel, if known', 'Witnesses and third parties with knowledge'],
                ['Related entities: parents, subsidiaries, spouses, guarantors', 'Prior legal advice and prior proceedings'],
                ['General matter category and location', 'Sensitive personal information the matter requires'],
              ],
            },
          ],
        },
        {
          heading: 'Stage 3: Data normalization and duplicate checks',
          blocks: [
            {
              type: 'p',
              text: '**Trigger:** conflict-ready fields are complete. **Required information:** the names as submitted, the firm’s contact and matter records. **Automated action:** rules add normalized variants next to each submitted name: consistent case and punctuation, “and” and “&”, legal suffixes such as LLC or Inc. treated consistently, common nicknames and transliterations where the firm configures them. The original spelling is always kept, with its source. Matching logic then looks for possible duplicate prospective clients and existing contacts. AI can help suggest variants or spot that “the distributor” in a message is the company named elsewhere, but it adds suggestions; it never silently merges identities. **Human responsibility:** intake staff confirm or reject each proposed link. **Exceptions:** an uncertain match stays as two linked records with a note, never one merged record. **Resulting record:** a party list with original names, variants, roles and links.',
            },
          ],
        },
        {
          heading: 'Stage 4: Conflict-check preparation',
          blocks: [
            {
              type: 'p',
              text: '**Trigger:** a confirmed party list. **Required information:** each name with its role (prospective client, adverse party, related entity, counsel) and the matter category. **Automated action:** the workflow builds a structured search request in the format your conflicts process uses and, where your conflicts or practice management system allows it, runs the search and attaches the results. If your search is run by a person in a system with no API, the workflow puts the prepared request in that person’s queue instead. **Human responsibility:** conflicts staff confirm the request is complete before relying on it. **Exceptions:** a search that fails or times out is logged and retried; it is never treated as “no results”. **Resulting record:** the exact search request and its results, kept together.',
            },
          ],
        },
        {
          heading: 'Stage 5: Human conflict review gate',
          blocks: [
            {
              type: 'p',
              text: '**Trigger:** search results are attached. **Required information:** the results, the party list and the matter category. **Automated action:** the workflow routes the record to the person your firm makes responsible for conflicts, with a summary of the hits, and then waits. Every later stage is locked. **Human responsibility:** that person reviews the results and records one of the outcomes below, with their name and reasons. **Exceptions:** if the decision is overdue, the workflow escalates on a defined path; it never times out into a default. **Resulting record:** a recorded conflict decision.',
            },
            {
              type: 'table',
              caption: 'Conflict review outcomes and what the workflow does next',
              head: ['Outcome recorded by the reviewer', 'What the workflow does'],
              rows: [
                ['No apparent conflict; proceed', 'Unlocks controlled follow-up and scheduling'],
                ['Possible match requiring investigation', 'Keeps the gate closed; opens a task for the reviewer with the hits attached'],
                ['Confirmed issue for a responsible lawyer’s decision', 'Routes to that lawyer; records any waiver or consent steps they decide on'],
                ['More information needed', 'Sends a targeted request for the missing names only; returns to stage 4'],
                ['Declined', 'Sends the approved non-engagement message; restricts access to the record; applies the retention rule'],
                ['Paused', 'Holds the record with a reason and a review date'],
              ],
            },
            {
              type: 'p',
              text: 'An empty search result is not a cleared conflict, and a hit is not a confirmed one. The workflow never writes “cleared” on its own. That word appears only when an authorized person records it.',
            },
          ],
        },
        {
          heading: 'Stage 6: Controlled follow-up',
          blocks: [
            {
              type: 'p',
              text: '**Trigger:** a “proceed” decision at the gate. **Required information:** the full intake questions for that matter type. **Automated action:** the detailed questionnaire and document request go out, with reminders for incomplete submissions at intervals the firm sets. Answers flow into the intake record, not into email threads. **Human responsibility:** staff review unusual answers, such as a new party name, which sends the record back to stage 3 for a fresh search. **Exceptions:** no response after the final reminder pauses the record and tells the responsible lawyer. **Resulting record:** a complete intake file.',
            },
          ],
        },
        {
          heading: 'Stage 7: Consultation scheduling',
          blocks: [
            {
              type: 'p',
              text: '**Trigger:** follow-up complete, or a decision that the consultation should happen first. **Required information:** the lawyer’s availability, meeting type and the prospective client’s preferences. **Automated action:** booking links or offered slots, confirmations, reminders and rescheduling, with the booking written to the lawyer’s calendar and the intake record. **Human responsibility:** the lawyer conducts the consultation; substantive questions from the prospective client go to qualified people, never to an automated reply. **Exceptions:** a no-show triggers one rebooking offer and a note to the lawyer. **Resulting record:** a logged consultation and the lawyer’s decision on whether to proceed to engagement.',
            },
          ],
        },
        {
          heading: 'Stage 8: Engagement documentation',
          blocks: [
            {
              type: 'p',
              text: '**Trigger:** the lawyer records a decision to offer engagement. **Required information:** validated intake data, the matter type and the scope and fee terms the lawyer sets. **Automated action:** the workflow picks the current approved template for the matter type and fee arrangement, fills it with validated names and details, and routes the draft to the responsible lawyer. **Human responsibility:** the lawyer reviews and approves scope, fee basis and terms before anything is sent. Rules on fee communication vary by state; Minnesota’s Rule 1.5(b), for example, requires the scope and the basis or rate of the fee to be “communicated to the client, preferably in writing, before or within a reasonable time after commencing the representation” ([Minnesota Rule 1.5](' +
                MN_RULE_1_5 +
                ')). **Exceptions:** a template that does not fit the matter goes to the lawyer as a flagged draft, never sent as is. **Resulting record:** an approved engagement letter with its version number.',
            },
          ],
        },
        {
          heading: 'Stage 9: Signature and engagement status',
          blocks: [
            {
              type: 'p',
              text: '**Trigger:** lawyer approval. **Required information:** the approved version and the signers. **Automated action:** the letter goes out for e-signature and the workflow tracks its status: version, review status, signature request sent, viewed, signed, declined, expired or withdrawn. Docusign, for example, distinguishes “sent” (a notification “has been sent to at least one recipient”) from “completed” (“completed by all the recipients”) ([Docusign status codes](' +
                DOCUSIGN_STATUS +
                ')). Only the completed state counts. **Human responsibility:** the lawyer handles revisions the client asks for; each revision goes back through approval as a new version. **Exceptions:** an unsigned letter gets reminders, then a note to the lawyer; an expired or voided request is recorded as such, not left as “sent”. **Resulting record:** an executed engagement letter stored against the intake record.',
            },
          ],
        },
        {
          heading: 'Stage 10: Matter creation',
          blocks: [
            {
              type: 'p',
              text: '**Trigger:** every acceptance condition your firm’s new matter opening process defines is met: for example, conflict decision recorded, lawyer decision to accept, engagement executed and any required retainer received. **Required information:** the client and related-party records, the responsible lawyer, practice area, billing arrangement and the executed letter. **Automated action:** the workflow creates or updates the matter record, client and related-party contacts, the document folder structure, the responsible-lawyer assignment, initial administrative tasks and, where appropriate, the billing setup. It hands off to docketing by creating a task for the docketing team, not by calculating dates. **Human responsibility:** the practice manager confirms the new matter; docketing staff calculate and verify deadlines under the firm’s approved procedure. **Exceptions:** if any condition is missing, the matter is not created; the workflow shows which condition is outstanding. **Resulting record:** an opened matter linked to its intake history.',
            },
          ],
        },
        {
          heading: 'Stage 11: Integration and audit history',
          blocks: [
            {
              type: 'p',
              text: '**Trigger:** every event, from first capture to matter creation. **Required information:** who did what, when, on which version. **Automated action:** approved records sync to the systems that need them, and the log keeps the original submission, each status change, the search request and results, the conflict decision and its author, every engagement version and its approver, the signature events and the matter creation. **Human responsibility:** someone reviews the log periodically, including declined and paused records. **Exceptions:** a sync that keeps failing becomes a task for a named person, with the error attached. **Resulting record:** a complete history that shows the order of decisions.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How AI, workflow rules and lawyers work together',
      blocks: [
        {
          type: 'p',
          text: 'Most of the intake workflow is rules: fixed fields, statuses, gates, reminders and integrations. AI is useful in a few places where input is unstructured, and it is held to the same gates as everything else.',
        },
        {
          type: 'table',
          caption: 'Table B: AI vs rules vs lawyer review',
          head: ['Activity', 'Recommended approach', 'Why', 'Required control'],
          rows: [
            ['Capturing inquiries', 'Forms and workflow rules', 'Channels and fields are known in advance', 'Original submission preserved'],
            ['Standardizing submitted names', 'Rules, with AI suggestions', 'Variants follow patterns; some need interpretation', 'Originals kept; suggestions shown, not applied silently'],
            ['Finding possible duplicate records', 'Matching logic and human review', 'Similar names can be different people', 'Staff confirm every link; no automatic merge'],
            ['Preparing conflict searches', 'Workflow automation', 'Same structure every time', 'Request stored with results'],
            ['Clearing a conflict', 'Authorized lawyer or conflicts counsel', 'Professional judgment with consequences for the firm', 'Named decision with reasons'],
            ['Summarizing an intake submission', 'AI draft, reviewed', 'Saves reading time', 'Marked as a draft; original attached; approved tool only'],
            ['Preparing engagement documents', 'Approved templates and workflow rules', 'Wording is set by the firm', 'Current template version only'],
            ['Approving engagement terms', 'Responsible lawyer', 'Scope and fees are legal decisions', 'Approval recorded against the version'],
            ['Creating the matter', 'Controlled workflow after authorization', 'Must follow the acceptance conditions', 'Condition check before creation'],
            ['Calculating legal deadlines', 'Approved docketing process, qualified verification', 'Errors are costly and rules vary', 'Docketing staff own every date'],
          ],
        },
        {
          type: 'p',
          text: 'AI should not answer legal questions, decide conflicts or accept matters, and it is not a substitute for the firm’s professional obligations. The California State Bar’s 2026 practical guidance lists “autonomously facilitating client intake” as an example of agentic AI and says that autonomy “does not satisfy a lawyer’s duty to exercise independent judgment, nor does it alter an attorney’s existing ethical obligations” ([State Bar of California](' +
            CALBAR_AI +
            ')). Our [AI workflow automation services](/services/ai-workflow-automation) use AI for extraction, classification, routing and administrative drafts, inside workflows where a person accepts or rejects every output that matters.',
        },
      ],
    },
    {
      heading: 'Confidentiality, data minimization and AI governance',
      blocks: [
        {
          type: 'p',
          text: 'Intake is where the firm first holds confidential information, often before it has decided to act. The design choices below are how a workflow supports the firm’s professional obligations. They do not replace the firm’s own review of the rules in its jurisdictions.',
        },
        {
          type: 'list',
          items: [
            '**Prospective-client confidentiality.** Treat intake records as confidential from the first submission, including inquiries the firm declines. The confidentiality duty in Rule 1.18(b) applies “even when no client-lawyer relationship ensues”.',
            '**Collect less at first.** The stage 2 form is the main control. Every field asked before the conflict decision should have a reason tied to the search or the intake decision.',
            '**Access control and role-based permissions.** Intake staff see what they process; conflicts staff see the search; lawyers see their own intakes. Declined intakes are restricted further, because the firm may need to show who could see them.',
            '**Encryption, storage and retention.** Store intake records and uploads in the firm’s approved systems, encrypted in transit and at rest, not in form-builder accounts or personal drives. Set a retention period for declined and abandoned intakes and delete on schedule, consistent with the firm’s records policy.',
            '**Vendor data handling.** For every vendor in the flow (forms, scheduling, e-signature, AI), know where the data is stored, who can access it, how long it is kept and whether it is used for anything else. Put the answers in the contract or data-processing terms.',
            '**AI tools and training.** Check whether an AI service retains prompts or uses them to train models, and choose settings or contracts that prevent it. Send the minimum text needed: a summary task does not need the client’s contact details.',
            '**Audit logs and human review.** Log access and changes, and keep the human approvals described above as recorded steps, not informal habits.',
          ],
        },
        {
          type: 'p',
          text: 'ABA Formal Opinion 512, issued on July 29, 2024, is the main ABA guidance on generative AI ([ABA Formal Opinion 512](' +
            ABA_OP_512 +
            ')). As reproduced in The Bar Examiner, it says that because “many of today’s self-learning GAI tools are designed so that their output could lead directly or indirectly to the disclosure of information relating to the representation of a client, a client’s informed consent is required prior to inputting information relating to the representation into such a GAI tool”, and that lawyers can protect against improper disclosure by “read[ing] and understand[ing] the Terms of Use, privacy policy, and related contractual terms and policies of any GAI tool they use”, or by consulting someone who has ([The Bar Examiner](' +
            NCBE_OP_512 +
            ')). It also says that “managerial lawyers must establish clear policies regarding the law firm’s permissible use of GAI, and supervisory lawyers must make reasonable efforts to ensure that the firm’s lawyers and nonlawyers comply with their professional obligations when using GAI tools.”',
        },
        {
          type: 'p',
          text: 'State guidance adds its own detail. California’s guidance says an attorney “must not input any confidential information of the client into a generative AI solution that may present material risks to confidentiality or security, absent informed client consent”, and that reasonable efforts “require more than reliance on generalized marketing assurances” ([State Bar of California](' +
            CALBAR_AI +
            ')). Other states have their own opinions. Write the firm’s AI use policy first, then configure the intake workflow to follow it. Our guide to an [AI governance framework for growing businesses](/blog/ai-governance-framework-growing-businesses) covers the policy side in general terms.',
        },
        {
          type: 'callout',
          title: 'Not legal advice',
          text: 'This section describes workflow controls that support professional obligations. Whether a person is a prospective client, what counts as reasonably necessary information, and what consent or disclosure a tool requires are questions for the firm’s lawyers under the rules of their own jurisdictions.',
        },
      ],
    },
    {
      heading: 'Hypothetical example: a contract dispute inquiry in Ohio',
      blocks: [
        {
          type: 'callout',
          title: 'Illustrative example',
          text: 'Everything here is made up to illustrate the stages: the firm, the people and both companies are fictional, and none of it describes a Clickmasters engagement.',
        },
        {
          type: 'p',
          text: 'A 14-lawyer business litigation firm in Columbus, Ohio, receives a website inquiry on a Saturday from the owner of a small manufacturer, Kestrel Fabrication LLC, about an unpaid-invoice dispute with a former distributor.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Capture.** The form creates intake record IN-2291 and sends the approved acknowledgment: the firm has not yet agreed to act, and the sender should not send documents or details yet.',
            '**Minimum information.** The form collected the owner’s name, the company, contact details, the distributor’s name (“Northgate Supply”), its parent company and the category “commercial contract dispute”.',
            '**Normalization.** Rules add variants: “Northgate Supply”, “Northgate Supply Co.”, “Northgate Supply Company”. Matching finds an existing contact “Northgate Supply Holdings, Inc.” from a closed 2023 matter, and flags it as a possible match. The intake coordinator links it for review rather than merging it.',
            '**Conflict search.** The workflow sends the structured request to the firm’s conflicts system and attaches the results: one hit on the closed matter, where the firm represented Northgate Supply Holdings.',
            '**Gate.** The record goes to the firm’s conflicts partner with the hit attached. Every later step stays locked. The partner reviews the closed file, decides what the conflicts analysis requires and records the outcome with reasons. In this example, the recorded outcome is that the firm may proceed.',
            '**Follow-up.** The detailed questionnaire and document request go out. The answers mention a guarantor not named before, so the record returns to normalization and a second search for that name, which the partner reviews and records.',
            '**Consultation.** The owner books a video consultation with the responsible partner from offered slots and receives reminders.',
            '**Engagement.** After the consultation the partner decides to offer engagement. The workflow fills the current hourly-rate template; the partner narrows the scope to pre-suit negotiation and approves version 2.',
            '**Signature.** The letter is sent for e-signature. It sits at “sent” for four days; one reminder goes out, and it is signed on day five. The status changes to executed only when the signature service reports completion.',
            '**Matter creation.** With the conflict decision, acceptance, executed letter and retainer all recorded, the workflow creates the matter, the contacts for both companies and the guarantor, the folder structure and first tasks, including a docketing task for the docketing clerk to review any time limits. The workflow calculates no dates.',
            '**History.** IN-2291 shows each step, who decided what and when, and links to the new matter.',
          ],
        },
        {
          type: 'p',
          text: 'The workflow made no legal decisions. It made sure the conflicts partner saw a complete search before anyone booked a consultation, and that the matter opened only after every condition was recorded.',
        },
      ],
    },
    {
      heading: 'Integrating intake with legal practice management systems',
      blocks: [
        {
          type: 'p',
          text: 'Intake touches most of the firm’s systems. Which ones connect, and how, depends on what each product and plan offers, so confirm it from vendor documentation before designing around it.',
        },
        {
          type: 'table',
          caption: 'Systems an intake workflow may connect',
          head: ['System', 'Role', 'Data exchanged'],
          rows: [
            ['Practice management system', 'Usually the system of record for contacts and matters', 'Contacts, matters, status, responsible lawyer, tasks'],
            ['Conflicts database or module', 'Searches past and current parties', 'Search requests and results'],
            ['CRM or intake tool', 'Tracks inquiries and referral sources', 'Inquiry records and statuses'],
            ['Document management', 'Stores intake documents and the matter folder', 'Folders, uploaded files, executed letter'],
            ['E-signature', 'Executes engagement letters', 'Envelopes, status events, signed PDFs'],
            ['Email and calendar', 'Communication and consultations', 'Acknowledgments, reminders, bookings'],
            ['Billing', 'Fee arrangements and retainers', 'Billing setup and retainer status'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Record identifiers.** Give each intake a firm ID at stage 1 and store each system’s own IDs against it, so a signed letter can always be traced to its intake and matter.',
            '**Source-of-truth ownership.** Decide which system owns each field: the practice management system for matters and contacts, the e-signature service for signature status, the document system for files.',
            '**Data mapping.** Map intake fields to matter fields once, including party roles, so the matter is not rebuilt by hand.',
            '**Duplicate prevention.** Search for an existing contact before creating one, and make matter creation safe to repeat, so a retried request does not open a second matter.',
            '**Permissions.** Integration accounts get only the access they need, held in the firm’s name.',
            '**Failed synchronization and retries.** Retry a limited number of times, then raise a task with the error. Vendors document their own behavior: Docusign Connect retries failed messages on a schedule that starts “five minutes later” and runs “once per day for a 15-day span” ([Docusign Connect](' +
              DOCUSIGN_CONNECT +
              ')). Clio webhooks expire, defaulting “to 3 days after creation” with a maximum of 31 days, so an integration must renew them; matters also have their own events, such as matter_opened when “a matter’s status changes to Open” ([Clio developer guide](' +
              CLIO_WEBHOOKS +
              ')).',
            '**Audit logs and version control.** Log every automated write and keep every engagement version with its approver.',
          ],
        },
        {
          type: 'p',
          text: 'Connecting forms, practice management, document storage and calendars so approved information moves once and correctly is the job our [data and integration services](/services/data-and-integration) are built for. For the software side, including what practice management platforms already offer, see our page on [law firm intake automation](/products/industry-specific-ai-automation/ai-legal-automation).',
        },
      ],
    },
    {
      heading: 'How to measure intake workflow performance',
      blocks: [
        {
          type: 'p',
          text: 'Measure the current process before changing it. Take thirty or so recent inquiries, including some the firm declined, and reconstruct from inboxes, call logs and the practice management system when each arrived, was acknowledged, was searched, was decided, was engaged and was opened. That baseline is your comparison. This guide does not quote industry benchmarks, because they say nothing about your firm.',
        },
        {
          type: 'table',
          caption: 'Table D: Performance metrics',
          head: ['Metric', 'Definition', 'What it measures', 'Review frequency'],
          rows: [
            ['Time to acknowledge', 'Inquiry received to acknowledgment sent', 'Responsiveness', 'Weekly'],
            ['Central capture rate', 'Inquiries in the intake system ÷ inquiries found in all channels (sampled)', 'Leakage into personal inboxes', 'Monthly'],
            ['Intake completion rate', 'Intakes with all stage 2 fields ÷ intakes started', 'Form and script quality', 'Monthly'],
            ['Missing-information rate', 'Intakes returned for missing names or parties', 'Clarity of the first form', 'Monthly'],
            ['Time to prepare conflict search', 'Fields complete to search request ready', 'Normalization and preparation delay', 'Weekly'],
            ['Time awaiting conflict review', 'Search results attached to decision recorded', 'Reviewer capacity', 'Weekly'],
            ['Possible duplicate rate', 'Intakes with a proposed duplicate link ÷ all intakes', 'Matching quality and repeat inquiries', 'Monthly'],
            ['Engagement turnaround', 'Decision to offer engagement to letter approved', 'Drafting and review delay', 'Monthly'],
            ['Signature completion rate', 'Letters completed ÷ letters sent', 'Client follow-through', 'Monthly'],
            ['Acceptance to matter creation', 'Last acceptance condition met to matter open', 'Handoff delay', 'Monthly'],
            ['Premature or incomplete matters', 'Matters opened before a condition was met, or missing required fields', 'Control failures', 'Monthly, with a sample audit'],
            ['Integration failure rate', 'Failed syncs ÷ sync attempts', 'Integration reliability', 'Weekly'],
          ],
        },
        {
          type: 'p',
          text: 'Watch the failure numbers as closely as the speed numbers. A faster process that opens matters before conflicts are decided is worse than a slow one. For catching failed syncs and expired connections early, see our guide to [monitoring automations after launch](/blog/ai-automation-monitoring).',
        },
      ],
    },
    {
      heading: 'Intake workflow exceptions',
      blocks: [
        {
          type: 'table',
          caption: 'Table C: Intake workflow exceptions',
          head: ['Exception', 'Example', 'Workflow response', 'Responsible person'],
          rows: [
            ['Same person, two channels', 'Form submitted and phone call logged the same day', 'Link as a probable duplicate for confirmation', 'Intake coordinator'],
            ['Existing client', 'A current client asks about a new matter', 'Link to the client record; route to their lawyer; still run the conflict search', 'Responsible lawyer'],
            ['Uncertain identity', '“J. Martinez” matches three contacts', 'Keep separate; ask for a middle name or date of birth only if policy allows', 'Intake coordinator'],
            ['Possible conflict match', 'Adverse party resembles a former client', 'Keep the gate closed; route the hit to the reviewer', 'Conflicts partner'],
            ['Too much information submitted', 'Prospective client pastes a detailed account', 'Restrict the record; do not forward; flag to conflicts', 'Conflicts staff'],
            ['New party after clearance', 'Questionnaire names a guarantor', 'Return to normalization and search again', 'Intake coordinator'],
            ['Search system unavailable', 'Conflicts search times out', 'Retry; then queue for a manual search; never treat as no results', 'Conflicts staff'],
            ['Decision overdue', 'Review waiting beyond the firm’s target', 'Escalate on the defined path', 'Practice manager'],
            ['Letter not signed', 'Engagement at “sent” after reminders', 'Notify the lawyer; expire on the set date', 'Responsible lawyer'],
            ['Client edits the letter', 'Client returns a marked-up version', 'New version goes back to lawyer approval', 'Responsible lawyer'],
            ['Condition missing at opening', 'Retainer not received', 'Do not create the matter; show the outstanding condition', 'Billing or practice manager'],
            ['Declined inquiry', 'Firm declines after review', 'Approved non-engagement message; restrict access; apply retention', 'Responsible lawyer'],
          ],
        },
      ],
    },
    {
      heading: 'Common legal intake automation mistakes',
      blocks: [
        {
          type: 'list',
          items: [
            '**Collecting excessive sensitive information too early.** An open text box on the first form undoes the rest of the design.',
            '**Treating an automated match as a conflict decision.** A hit, or the absence of one, is input for a person, not an outcome.',
            '**Advancing intake before required review.** If scheduling or letters can start before the gate, they eventually will.',
            '**Allowing AI to give legal advice.** Chat and email replies should be limited to approved administrative wording.',
            '**Sending engagement terms without lawyer approval.** Templates reduce drafting; they do not set scope or fees.',
            '**Creating matter records too early.** Use a separate intake ID for pre-engagement work, not a matter number.',
            '**Merging uncertain party identities.** A wrong merge can hide a conflict or create a false one.',
            '**Ignoring vendor confidentiality terms.** Each tool that touches intake data needs its terms read, not assumed.',
            '**Failing to record authorization.** A decision made in a hallway and not recorded cannot be shown later.',
            '**Treating an automated acknowledgment as acceptance.** Every early message should say the firm has not yet agreed to act.',
          ],
        },
      ],
    },
    {
      heading: 'How to implement a law firm client intake process workflow',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Map the existing intake process.** Trace recent inquiries from first contact to opened or declined, noting every channel, handoff and system.',
            '**Identify the firm’s approved conflict-check procedure.** Who runs searches, in which system, who decides, and how decisions are recorded today.',
            '**Define minimum initial data fields** by matter type, approved by the lawyer responsible for conflicts.',
            '**Establish permissions and confidentiality requirements**, including retention for declined intakes and the firm’s AI use policy.',
            '**Define workflow gates and decision owners**: conflict decision, acceptance, engagement approval, acceptance conditions for opening.',
            '**Connect intake and practice management systems**, with IDs, field mapping, duplicate checks and retry handling.',
            '**Configure engagement templates and signature tracking**, with version control and expiry rules.',
            '**Test duplicate, incomplete, possible-conflict and rejected cases**, plus a failed search and a failed sync, before going live.',
            '**Pilot with one practice group**, keeping the manual route open until the new one has proven itself against the baseline.',
            '**Monitor performance and exceptions**, and change rules through a recorded decision.',
          ],
        },
        {
          type: 'p',
          text: 'Our [business process automation services](/services/business-process-automation) put that sequence in place, with a named owner for each gate, a deadline for each review and a defined path for every exception. For the general method, from mapping real cases to naming an owner, see our guide to [automating a business process step by step](/blog/how-to-automate-a-business-process).',
        },
      ],
    },
    {
      heading: 'Start with one handoff',
      blocks: [
        {
          type: 'p',
          text: 'You do not need to automate the whole law firm client intake process at once. Many firms start with one handoff: getting every inquiry into one record with the right minimum fields, or turning those fields into a clean conflict search request. Each step built that way makes the next one easier, and none of them moves a legal decision away from a lawyer.',
        },
        {
          type: 'p',
          text: 'Clickmasters AI Automation belongs to Clickmasters, which has operated since 2022 and has delivered 1,000+ projects across its business. Those are company facts, not results for law firms. If you would like a second view of your own intake, our [free automation audit](/free-automation-audit) maps one real intake from inquiry to opened matter against your existing systems and shows which handoffs are worth automating first.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is law firm client intake automation?',
      answer:
        'Software that runs the administration between a first inquiry and an opened matter, using forms, workflow rules, integrations and limited AI: capture, minimum data collection, conflict search preparation, routing, scheduling, engagement documents, signature tracking and matter creation. Lawyers still make every legal decision.',
    },
    {
      question: 'How do law firms do conflict checks?',
      answer:
        'The firm collects the names of the prospective client, other parties and related entities, searches them against its records of current and former clients and other parties, and the person responsible for conflicts reviews the results and records a decision. Automation can prepare and run the search; it cannot make the decision.',
    },
    {
      question: 'What information should be collected before a conflict check?',
      answer:
        'Generally only what the search and the intake decision need: names of the prospective client and any business involved, contact details, other parties and their counsel if known, related entities and a general matter category. Detailed facts and documents should wait until the firm’s process allows them. Rules vary by state.',
    },
    {
      question: 'Can AI clear a law firm conflict check?',
      answer:
        'No. AI can help normalize names and suggest possible matches, but deciding whether a conflict exists, and whether it can be resolved, is a professional judgment for an authorized lawyer. The workflow should record that person’s decision before anything else happens.',
    },
    {
      question: 'When should a law firm open a new matter?',
      answer:
        'When the firm’s defined acceptance conditions are met, typically a recorded conflict decision, a decision to accept, an executed engagement letter and any required retainer. Opening a matter earlier for administrative convenience blurs the line between prospective and actual clients.',
    },
    {
      question: 'Can intake forms connect to legal practice management software?',
      answer:
        'Often, where the practice management system offers an API, webhooks or a built-in intake feature. Confirm what your product and plan support, decide which system owns each record, and plan for expiring connections and failed syncs.',
    },
    {
      question: 'How should law firms protect prospective-client information?',
      answer:
        'Collect the minimum at first, restrict access by role, store records in approved systems, set retention rules for declined intakes, check vendor and AI terms for retention and training, and log access and changes. Apply the confidentiality rules of your own jurisdictions.',
    },
    {
      question: 'Can engagement letters be generated automatically?',
      answer:
        'A draft can be filled automatically from an approved template and validated intake data. The responsible lawyer must still review and approve the scope, fee terms and wording before it is sent, and the letter counts as executed only when the signature process is complete.',
    },
  ],
  related: [
    { href: '/products/industry-specific-ai-automation/ai-legal-automation', label: 'Legal workflow automation' },
    { href: '/industries/ai-automation-for-law-firms', label: 'AI automation for law firms' },
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation' },
    { href: '/services/data-and-integration', label: 'Data and integration' },
    { href: '/services/business-process-automation', label: 'Business process automation' },
  ],
  sources: [
    { label: 'Minnesota Rules of Professional Conduct, Rule 1.18 and comments (Office of the Revisor of Statutes)', url: MN_RULE_1_18, checked: '2026-12-22' },
    { label: 'D.C. Rules of Professional Conduct, Rule 1.18 (D.C. Bar)', url: DC_RULE_1_18, checked: '2026-12-22' },
    { label: 'Business Law Today (ABA Business Law Section): Conflicts and Imputation from “The Client That Never Was” (Formal Opinion 510), 13 June 2024', url: BLT_OP_510, checked: '2026-12-22' },
    { label: 'The Bar Examiner (NCBE): Generative Artificial Intelligence Tools, on ABA Formal Opinion 512', url: NCBE_OP_512, checked: '2026-12-22' },
    { label: 'State Bar of California: Practical Guidance for the Use of Generative AI in the Practice of Law (approved 14 May 2026)', url: CALBAR_AI, checked: '2026-12-22' },
    { label: 'Minnesota Rules of Professional Conduct, Rule 1.5 (Office of the Revisor of Statutes)', url: MN_RULE_1_5, checked: '2026-12-22' },
    { label: 'Clio developer guide: Webhooks', url: CLIO_WEBHOOKS, checked: '2026-12-22' },
    { label: 'Docusign developer docs: Envelope status codes', url: DOCUSIGN_STATUS, checked: '2026-12-22' },
    { label: 'Docusign developer docs: Connect overview (webhooks)', url: DOCUSIGN_CONNECT, checked: '2026-12-22' },
  ],
};
