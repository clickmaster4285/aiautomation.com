// content/blog/trade-show-lead-follow-up-automation.ts
// Research, keyword evidence, competitor notes, overlap check and sources:
// content/seo-content/blog-trade-show-lead-follow-up-automation-seo/README.md
// Images: hand-written SVG in public/images/blog/trade-show-lead-follow-up-automation/. No ogImage, so the site default is used.
// Primary keyword: "trade show lead follow-up", with "trade show follow up" and "trade show follow up email" (Google US
// autocomplete). No volume, difficulty or CPC was available; none is stated.
// Supports /solutions/lead-generation-automation (primary), /solutions/crm-automation and /solutions/marketing-automation.
// Boundaries: the solution pages own "lead generation automation", "CRM automation" and "marketing automation";
// b2b-lead-routing owns routing rules and SLAs; inbound-lead-funnel-audit owns the full-funnel audit. Link, do not target.
// Angle: reconcile the show. Every scan ends in a known status, existing customers and open deals come out first.
// The example is fictional and its numbers add up (412 = 31 + 42 + 18 + 321; 321 = 54 + 23 + 244; 244 = 41 + 88 + 115). Keep them
// in step with banner.svg. No response-rate or conversion benchmarks: the published ones could not be traced to a source.
import type { BlogArticle } from './types';

const FTC = 'https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business';
const CRTC = 'https://crtc.gc.ca/eng/com500/faq500.htm';
const ICO = 'https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/';
const FCC = 'https://www.fcc.gov/document/fcc-confirms-tcpa-applies-ai-technologies-generate-human-voices';
const HS_DEDUPE = 'https://knowledge.hubspot.com/records/deduplication-of-records';
const HS_ERRORS = 'https://knowledge.hubspot.com/import-and-export/troubleshoot-import-errors';
const SF_DUPES = 'https://help.salesforce.com/s/articleView?id=000274887&language=en_US&type=1';
const SF_STATUS = 'https://help.salesforce.com/s/articleView?id=000384463&language=en_US&type=1';
const HBR = 'https://hbr.org/2011/03/the-short-life-of-online-sales-leads';

const IMG = '/images/blog/trade-show-lead-follow-up-automation';

export const tradeShowLeadFollowUpAutomation: BlogArticle = {
  slug: 'trade-show-lead-follow-up-automation',
  title: 'Trade Show Lead Follow-Up Automation Guide | Clickmasters',
  metaDescription:
    'Automate trade show lead follow-up: match badge scans to CRM accounts, assign owners, send approved emails, respect opt-outs and track every lead.',
  keywords:
    'trade show lead follow-up, trade show follow up, trade show follow up email, trade show follow up email template, trade show follow up best practices, post trade show follow up, trade show leads, trade show lead capture, trade show lead form template, trade show lead retrieval, trade show lead follow-up automation',
  banner: {
    src: `${IMG}/banner.svg`,
    alt: 'A scanner export of 412 rows, the duplicates, customers and open deals hidden inside it, and a show ledger where every row has a status',
    width: 1280,
    height: 420,
  },
  h1: 'Trade Show Lead Follow-Up Automation: From Badge Scan to CRM',
  excerpt:
    'How to automate trade show lead follow-up without emailing your own customers by mistake: booth capture, import checks, CRM matching, owners, approved emails, nurture, consent and reporting.',
  category: 'Business Growth Automation',
  datePublished: '2027-01-02',
  dateModified: '2027-01-02',
  readMinutes: 18,
  intro: [
    'The show closes on Thursday. On Monday the badge scanner export arrives: 412 rows and one column of hurried notes. Marketing sends everyone the same "Great to meet you" email. One copy reaches a customer with an open complaint. Another reaches a buyer who is already negotiating with your sales team. The visitor who asked for a quote by Wednesday gets it too, and never gets the quote.',
    'Speed would not have fixed that. The email went out on time, to people nobody had sorted. Good **trade show lead follow-up** means knowing who each person already is to your company, what you promised them at the booth, and who will act on it.',
    'This guide shows how to build that as a workflow: capture at the booth, a checked import, matching against your CRM, a named owner, a first message that a person stands behind, and nurture for everyone who is not ready.',
  ],
  keyTakeaways: [
    '**Match before you email.** Take customers and open deals out of the list before any message goes out.',
    '**Capture the promise, not just the badge.** The next step agreed at the booth decides the first follow-up.',
    '**Account for every row.** Each scan should end up followed up, nurtured, held for review or closed with a reason.',
    '**Let people send the messages that matter.** Automation prepares, assigns and reminds. A rep speaks for the company.',
    '**Build it before the show.** Fields, owners and emails cannot be designed well on the flight home.',
  ],
  sections: [
    {
      heading: 'Why trade show leads go cold',
      blocks: [
        {
          type: 'p',
          text: 'A web form sends one lead at a time, with a fresh request attached. A trade show delivers hundreds in a batch, in the same week your sales team returns to a full inbox. Most follow-up problems start with that difference:',
        },
        {
          type: 'list',
          items: [
            '**The list arrives late.** Scans stay in the organizer’s lead retrieval app until someone remembers to export them.',
            '**The context stays in people’s heads.** "Interested" in a notes field does not say in what, or by when.',
            '**Nobody owns the batch.** Marketing assumes sales has it, and sales is waiting for marketing to clean it.',
            '**Everyone gets the same message.** Students, competitors, customers and serious buyers are all "leads" in the export.',
            '**Losses are invisible.** If 30 rows fail to import, no alarm goes off.',
          ],
        },
        {
          type: 'p',
          text: `Research on a related problem is not encouraging. An audit of how companies handled web leads, published in [Harvard Business Review](${HBR}), concluded that "most companies are not responding nearly fast enough." Event leads have the same weakness, plus an export file in the middle. You will find many precise claims online about how trade show leads decay. We could not trace them to a published method, so we do not repeat them here. Your own last show is better evidence.`,
        },
      ],
      subsections: [
        {
          heading: 'Why a spreadsheet and a mail merge fall short',
          blocks: [
            {
              type: 'p',
              text: 'For 20 leads and one salesperson, a spreadsheet works. Beyond that, it has three limits. It cannot see your CRM, so it treats a ten-year customer as a stranger. It cannot tell whether a task was done. And once it has been emailed around, several versions exist and nobody knows which one is right.',
            },
          ],
        },
      ],
    },
    {
      heading: 'What trade show lead follow-up automation does',
      blocks: [
        {
          type: 'p',
          text: 'Trade show lead follow-up automation moves each scan from the booth into your CRM, works out who the person is, gives the record an owner and a deadline, and keeps track until there is an outcome. Three kinds of automation share the work:',
        },
        {
          type: 'table',
          caption: 'How three solutions divide one workflow',
          head: ['Part of the workflow', 'What it handles', 'What it hands on'],
          rows: [
            ['[Lead generation automation](/solutions/lead-generation-automation)', 'Brings in scans, cards and booth forms, checks that none were lost, and routes them', 'A complete record with its source, notes and owner'],
            ['[CRM automation](/solutions/crm-automation)', 'Matches people and companies, protects open deals, creates tasks and chases overdue ones', 'A clear status, and a list of people who are not ready yet'],
            ['[Marketing automation](/solutions/marketing-automation)', 'Sends relevant, permitted email over time and stops when someone replies', 'A returning lead, sent back to its owner'],
          ],
        },
        {
          type: 'p',
          text: 'The order matters. If nurture email starts before matching is finished, you get the story at the top of this page. Our comparison of [sales and marketing automation](/blog/sales-automation-vs-marketing-automation) explains that handoff in more depth.',
        },
      ],
    },
    {
      heading: 'The trade show follow-up workflow, step by step',
      blocks: [
        {
          type: 'figure',
          src: `${IMG}/workflow.svg`,
          mobile: { src: `${IMG}/workflow-mobile.svg`, width: 400, height: 1900 },
          alt: 'Trade show follow-up workflow: eight steps from preparation to reporting, each with its exception. 1 Prepare before the show: fields, owners and emails are approved; if the test import fails, fix the mapping. 2 Capture at the booth, done by booth staff: scan, need and agreed next step; if there is no note, treat it as scan only. 3 Import and count: rows exported must equal rows accounted for; failed rows are held and repaired. 4 Match to the CRM: customer, open deal, known or new; an uncertain match goes to a person. 5 Assign owner and deadline: existing owner first, then routing rules; if the owner is away, use the backup. 6 First follow-up, sent by the owner: keep the promise made at the booth; if overdue, alert the manager. 7 Nurture or close: permitted email that stops on a reply; opted-out people are suppressed. 8 Report the outcome: meetings, deals and reasons; rows without a status are reopened.',
          width: 960,
          height: 1180,
          caption: 'Eight steps from badge scan to outcome. Green steps belong to people. The right-hand column shows what happens when a step fails.',
        },
      ],
      subsections: [
        {
          heading: 'Step 1: prepare the fields, owners and emails before the show',
          blocks: [
            {
              type: 'p',
              text: 'Ask the organizer early how leads leave the scanner: live integration, scheduled export or a file after closing. Ask which fields come with a badge as well, because some shows release only part of the registration data. Then create the event in your CRM, agree on the statuses and write the first emails.',
            },
            {
              type: 'p',
              text: `In Salesforce, a campaign can hold this. Each campaign has its own member statuses, and you choose which ones count as a response ([Salesforce Help](${SF_STATUS})). "Scanned", "Conversation" and "Meeting agreed" tell you far more than one status called "Attended".`,
            },
            {
              type: 'p',
              text: 'Finally, run a **test import** with ten made-up people, including one existing customer, one person with no email address and one duplicate. A broken notes field is a small problem two weeks before the show and a serious one two days after it.',
            },
          ],
        },
        {
          heading: 'Step 2: capture the conversation at the booth',
          blocks: [
            {
              type: 'p',
              text: 'A badge tells you who stood there. It does not tell you why. Give booth staff four quick fields, mostly taps:',
            },
            {
              type: 'table',
              caption: 'A trade show lead form template: four fields',
              head: ['Field', 'Options to tap', 'What it decides later'],
              rows: [
                ['Type of contact', 'Conversation, scan only, customer, partner, not a prospect', 'Whether a person or an approved email follows up'],
                ['Need', 'One product or problem from a short list', 'Which rep, document or nurture topic fits'],
                ['Next step promised', 'Quote, demo, sample, call, document or none, with a date', 'The priority and the deadline'],
                ['Permission', 'Yes or no to marketing email, with the wording the person saw', 'Whether nurture email is allowed'],
              ],
            },
            {
              type: 'p',
              text: 'Add one free-text line for the detail a rep will want later. If you want sharper questions for booth staff, borrow from our list of [lead qualification questions](/blog/lead-qualification-questions), but pick two or three. Nobody completes a ten-question form in a crowded aisle.',
            },
          ],
        },
        {
          heading: 'Step 3: import every day and count the rows',
          blocks: [
            {
              type: 'p',
              text: 'Import at the end of each show day rather than once at the end. Then do the check that most guides leave out: **compare the number of rows exported with the number accounted for.** Every row is either imported, merged as a duplicate, excluded with a reason or held for repair. If the totals differ, someone is missing.',
            },
            {
              type: 'p',
              text: `This matters because CRMs do not always fail loudly. HubSpot lists import errors after the import finishes and lets you download the affected rows, and some errors skip a whole row while others drop a single value ([HubSpot](${HS_ERRORS})). Salesforce duplicate rules can show users an alert on screen, but records added through import tools or the API are blocked with no alert to click past ([Salesforce Help](${SF_DUPES})). Send those failures to a named person, not to a log nobody opens.`,
            },
            {
              type: 'p',
              text: 'Read the notes on held rows the same day. A row with no email address can still contain a promised quote, and the booth rep may have a phone number or remember the company. Repair those rows first.',
            },
          ],
        },
        {
          heading: 'Step 4: match each person to your CRM',
          blocks: [
            {
              type: 'p',
              text: 'Look for the person by email address first, then for the company by its web domain. After that, check for open deals and support issues. The answer decides what happens next:',
            },
            {
              type: 'table',
              caption: 'What the match decides',
              head: ['Who they are', 'What the workflow does', 'What it must not do'],
              rows: [
                ['Existing customer', 'Tells the account manager and attaches the booth note', 'Send a "nice to meet you" email'],
                ['Contact on an open deal', 'Adds the note to the deal and alerts its owner', 'Create a second lead or start a nurture series'],
                ['Known contact, no open deal', 'Updates the record and keeps the current owner', 'Overwrite good data with badge data'],
                ['New person at a known company', 'Links the person to the company and tells its owner', 'Route to a new rep without checking'],
                ['New person, new company', 'Creates both records and applies the routing rules', 'Leave the owner blank'],
                ['Uncertain match', 'Holds the record for a person to check', 'Merge automatically'],
              ],
            },
            {
              type: 'p',
              text: `Know how your own CRM behaves here. HubSpot matches imported contacts by email address, so a row without an email or another unique identifier becomes a new contact. Companies created through its API, including by third-party sync apps, are not deduplicated by domain ([HubSpot](${HS_DEDUPE})). That is a real risk with badge apps. Personal email addresses and shared domains also need care. Our guide to [CRM data quality automation](/blog/crm-data-quality-automation) covers matching and merging in detail.`,
            },
          ],
        },
        {
          heading: 'Step 5: give every lead an owner and a deadline',
          blocks: [
            {
              type: 'p',
              text: 'Existing owners come first, and your normal rules cover the rest. For an event, add one more rule: if the person who had the conversation is allowed to keep the lead, say so before the show. Otherwise the booth rep introduces the new owner in the first email. Set a backup too, because some owners will still be traveling. Our [B2B lead routing](/blog/b2b-lead-routing) guide covers rule order and fallback queues.',
            },
            {
              type: 'table',
              caption: 'Suggested starting deadlines. Adjust them to your team and sales cycle.',
              head: ['Priority', 'Evidence from the booth', 'First action', 'Starting deadline'],
              rows: [
                ['A', 'A next step was agreed', 'The owner does what was promised', 'The promised date, or the next business day'],
                ['B', 'A real conversation with no agreed step', 'The owner sends a short personal email', 'Within two business days'],
                ['C', 'Scan only', 'One relevant email, if permitted', 'Within the first week'],
                ['None', 'Not a prospect', 'Close with a reason', 'At import'],
              ],
            },
          ],
        },
        {
          heading: 'Step 6: send a first follow-up that a person stands behind',
          blocks: [
            {
              type: 'p',
              text: 'For A and B leads, the workflow creates the task, shows the booth note and prepares a draft. The owner corrects it and sends it from their own mailbox. If the task is overdue, the owner gets a reminder, and then the manager does. C leads can receive an approved marketing email without individual review, because it makes no personal claim.',
            },
          ],
        },
        {
          heading: 'Step 7: nurture, or close with a reason',
          blocks: [
            {
              type: 'p',
              text: 'People who are interested but not ready move to a short series tied to the need recorded at the booth. Three rules keep it useful. Any reply, booked meeting or new deal **stops the series**. Customers and open deals never enter it. And when it ends without a response, the lead is closed or joins your regular newsletter if they agreed to that.',
            },
          ],
        },
        {
          heading: 'Step 8: report outcomes, not scans',
          blocks: [
            {
              type: 'p',
              text: 'Two weeks after the show, no row should be without a status. At 30 and 90 days, or at points that fit your sales cycle, review meetings, deals and the reasons leads were closed. That is the evidence for booking, resizing or dropping the booth next year.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Worked example: where 412 badge scans really go',
      blocks: [
        {
          type: 'callout',
          title: 'This example is fictional',
          text: 'The company and its numbers are invented to show the method. They are not a Clickmasters customer, a result or a benchmark.',
        },
        {
          type: 'p',
          text: 'A maker of packaging equipment exhibits for three days and exports 412 rows. This is its show ledger:',
        },
        {
          type: 'table',
          caption: 'The show ledger: every row ends somewhere',
          head: ['Group', 'Rows', 'What happens'],
          rows: [
            ['Same person scanned twice', '31', 'Merged, with both notes kept'],
            ['Students, vendors, competitors and own staff', '42', 'Closed with a reason'],
            ['Missing or invalid email', '18', 'Held for a person to repair'],
            ['Existing customers', '54', 'Account managers notified'],
            ['Contacts on open deals', '23', 'Note added to the deal, owner alerted'],
            ['Priority A', '41', 'Owner keeps the promise made'],
            ['Priority B', '88', 'Owner sends a personal email'],
            ['Priority C', '115', 'Permitted email only'],
            ['**Total**', '**412**', '**Matches the export**'],
          ],
        },
        {
          type: 'p',
          text: 'Two things stand out. First, 412 "leads" became 129 personal follow-ups (A and B), a number a small sales team can finish. Second, 77 people were already customers or in a live deal. A mass email would have treated every one of them as a stranger.',
        },
      ],
      subsections: [
        {
          heading: 'How the same workflow changes by business',
          blocks: [
            {
              type: 'list',
              items: [
                '**Manufacturer with distributors.** Leads in a distributor’s territory go to that partner, with a check-back date so they do not vanish. Tell visitors that a partner will contact them.',
                '**Software company.** Demo requests become meetings. Current users who visit the booth go to customer success, because their question is often about support or renewal.',
                '**Professional services firm.** Volumes are low and relationships matter. Skip the email series, and create a task for the partner who had the conversation.',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Trade show follow-up email templates',
      blocks: [
        {
          type: 'p',
          text: 'The best trade show follow-up email is short and proves that someone listened. Use these as drafts for a rep to edit. If a bracket has no real detail behind it, delete the sentence.',
        },
      ],
      subsections: [
        {
          heading: 'Priority A: you promised something',
          blocks: [
            {
              type: 'callout',
              title: 'Subject: The [quote or document] you asked for at [show]',
              text: 'Hi [name], you asked [booth rep] for [item] to help with [need]. It is attached. The part that answers your question about [detail] is on page [number]. Would [day] or [day] suit you for a 20-minute call to go through it?',
            },
          ],
        },
        {
          heading: 'Priority B: a good conversation, no agreed step',
          blocks: [
            {
              type: 'callout',
              title: 'Subject: [Need], from our conversation at [show]',
              text: 'Hi [name], you mentioned that [problem in their words]. This short guide shows how others approach it: [link]. Is this something you plan to work on in the next few months? If not, tell me and I will leave it there. [Signature with company postal address]',
            },
            {
              type: 'p',
              text: 'Keep the address and the easy way out, even though a rep sends this one. A personal email that promotes your product can still count as commercial email under US law.',
            },
          ],
        },
        {
          heading: 'Priority C: scan only',
          blocks: [
            {
              type: 'callout',
              title: 'Subject: [Topic] resources from [show]',
              text: 'Hi [name], you stopped by our booth at [show]. We help [type of company] with [problem]. Here is the demonstration we showed there: [link]. If this is not relevant, you can unsubscribe below. [Company postal address and unsubscribe link]',
            },
          ],
        },
        {
          heading: 'If nobody replies: when to try again and when to stop',
          blocks: [
            {
              type: 'p',
              text: 'One unanswered email is not a no. People come home from a show to a full inbox too. Plan the next attempts in advance, so that a busy rep does not have to decide each time:',
            },
            {
              type: 'table',
              caption: 'A suggested sequence, counted in days from the first message',
              head: ['When', 'Priority A', 'Priority B', 'Priority C'],
              rows: [
                ['Day 3', 'The owner calls to check that the promised item arrived', 'No contact', 'No contact'],
                ['Day 5 to 7', 'A short reply in the same email thread, with one question', 'One useful answer or document about their need', 'No contact'],
                ['Day 14', 'A last personal note, then nurture if permitted or close', 'A last personal note, then nurture if permitted or close', 'Nurture if permitted, otherwise close'],
              ],
            },
            {
              type: 'callout',
              title: 'Last note, in the same email thread',
              text: 'Hi [name], I have not heard back about [need], so I will assume the timing is not right and leave it with you. If it comes up again, reply to this email and it will reach me directly. [Signature with company postal address]',
            },
            {
              type: 'p',
              text: 'The workflow creates each task, and cancels the rest when the person replies, books a meeting or opts out. Each message should add something new. "Just checking in" gives a buyer no reason to answer.',
            },
          ],
        },
        {
          heading: 'Customers and open deals: an internal note instead',
          blocks: [
            {
              type: 'callout',
              title: 'Alert to the account or deal owner',
              text: '[Name] from [company] visited the booth on [day] and spoke with [booth rep] about [topic]. Next step promised: [step and date]. No marketing email has been sent. Please reply to them personally, or mark this as not needed.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Rules, AI and people: who should do what',
      blocks: [
        {
          type: 'p',
          text: 'Most of this workflow needs fixed rules, not AI. A rule gives the same answer every time and can be explained to a rep who asks why they got a lead. AI earns its place where the input is messy, such as a hurried note or a photographed business card.',
        },
        {
          type: 'table',
          caption: 'A sensible division of work',
          head: ['Fixed rules', 'AI, checked by a person', 'People only'],
          rows: [
            ['Counting rows and flagging gaps', 'Reading business cards into fields', 'The conversation at the booth'],
            ['Matching on email and domain', 'Turning a voice note into a short summary', 'Approving uncertain matches'],
            ['Owners, deadlines and reminders', 'Suggesting the need or priority from a note', 'Prices, discounts and delivery dates'],
            ['Suppression and stopping a series', 'Drafting the first email', 'Sending A and B messages'],
          ],
        },
        {
          type: 'p',
          text: 'The usual AI failure here is a confident detail nobody said. If the note reads "maybe Q3", the draft must not say "your Q3 launch". Show the original note beside each draft, and tell the AI to leave gaps empty. For scanned cards, [measure extraction accuracy](/blog/document-extraction-accuracy) on a sample first, since one wrong letter in an email address loses the lead.',
        },
      ],
    },
    {
      heading: 'Consent, privacy and security for event leads',
      blocks: [
        {
          type: 'p',
          text: 'A badge scan is not a blanket permission to market to someone. The rules depend on where the person is and how you contact them. This is a summary, not legal advice:',
        },
        {
          type: 'list',
          items: [
            `**US email.** CAN-SPAM has no exception for business-to-business email. Marketing messages need honest headers and subject lines, a valid postal address and a working opt-out, and you must honor opt-outs within 10 business days ([FTC](${FTC})).`,
            `**Canada.** Under CASL, a business card can support implied consent if your message relates to the person’s role and they did not say they want no marketing ([CRTC](${CRTC})). That guidance is about cards, so do not assume a badge scan counts. Ask for permission at the booth, and record when and how you got it, because the sender has to prove consent.`,
            `**UK.** Marketing email to people at limited companies does not need prior consent under the electronic marketing rules, but sole traders and some partnerships are protected like consumers. UK GDPR still covers a named person’s data, and they can object ([ICO](${ICO})). EU countries have their own rules, so check each market.`,
            `**AI phone calls in the US.** The FCC treats AI-generated voices as artificial voices under the TCPA, so these calls generally need prior consent, and marketing calls need it in writing ([FCC](${FCC})). Do not point an AI caller at a badge list.`,
          ],
        },
        {
          type: 'p',
          text: 'Check every row against your **opt-out list before the first email**. Someone who unsubscribed last year has not opted back in by walking past your booth.',
        },
        {
          type: 'p',
          text: 'Protect the data as well. Give booth staff individual logins, and remove temporary staff after the show. Do not pass exports around as email attachments, and delete copies once the count is confirmed. Connect tools with accounts that have only the access they need. Before notes go to an AI service, check how the provider stores and uses them. Tell staff to keep health details and personal remarks out of the notes field.',
        },
      ],
    },
    {
      heading: 'Tools and integrations',
      blocks: [
        {
          type: 'p',
          text: 'You may not need new software. Start with what the show and your CRM already provide, and add a connection only where there is a gap.',
        },
        {
          type: 'table',
          caption: 'Typical parts of the setup',
          head: ['Part', 'Job', 'Check before the show'],
          rows: [
            ['Lead retrieval or card-scanning app', 'Capture badges, answers and notes', 'Export format, custom questions, offline use and data retention'],
            ['CRM, such as HubSpot or Salesforce', 'Records, owners, tasks and deals', 'Matching rules, required fields and import limits'],
            ['Email or marketing platform', 'Approved emails and nurture series', 'Shared opt-outs, and a stop rule that reads CRM status'],
            ['Connector, such as n8n, Make or Zapier', 'Move data and handle exceptions', 'Retries, alerts, and no duplicates when a run repeats'],
          ],
        },
        {
          type: 'p',
          text: 'If your scanner app has a direct CRM integration, test it before paying for a connector. A connector helps when several apps feed one CRM, or when you need the row count and exception queue. Our [n8n, Zapier and Make comparison](/blog/n8n-vs-zapier-vs-make) can help you choose, and HubSpot users can see what is possible on our [HubSpot automation](/platforms/hubspot-automation-services) page.',
        },
      ],
    },
    {
      heading: 'KPIs for trade show lead follow-up',
      blocks: [
        {
          type: 'p',
          text: 'Count people, not scans, and compare each show with your own previous ones.',
        },
        {
          type: 'table',
          caption: 'Measures that lead to a decision',
          head: ['KPI', 'How to calculate it', 'What it tells you'],
          rows: [
            ['Rows accounted for', 'Rows with a final status ÷ rows exported', 'Anything below 100% means lost leads'],
            ['Promises kept on time', 'Booth promises met by their date ÷ promises made', 'Whether the best leads were served'],
            ['Time to first personal contact', 'Median time from scan to the owner’s first message, A and B only', 'Real speed, without automatic emails'],
            ['Notes completed', 'Conversations with a need and next step ÷ all conversations', 'Booth discipline'],
            ['Wrongly emailed', 'Customers, open deals and opted-out people who got a marketing email', 'Should be zero'],
            ['Meetings and deals', 'Meetings held and deals opened, by priority', 'Whether your priorities predict anything'],
            ['Cost per qualified opportunity', 'Total show cost ÷ qualified opportunities', 'Whether to return'],
          ],
        },
        {
          type: 'p',
          text: 'Be careful with revenue. A deal that was open before the show may have been helped by it, but it was not created by it. Report "sourced" and "influenced" deals separately.',
        },
      ],
    },
    {
      heading: 'Common trade show follow-up mistakes',
      blocks: [
        {
          type: 'list',
          items: [
            '**Automating the thank-you email first.** It is the easiest step and the one most likely to reach the wrong people. Build matching first.',
            '**Scoring everyone as "hot".** If half the list is priority A, nobody is. Require a promised next step.',
            '**Overwriting CRM data.** Badge data can be old or typed in a hurry. Fill empty fields and flag conflicts.',
            '**Counting the automatic email as a response.** It hides leads that no person has contacted.',
            '**Reassigning leads without telling the visitor.** One sentence of introduction avoids a cold start.',
            '**Testing with perfect records.** Test the missing email, the duplicate and the owner on vacation.',
          ],
        },
      ],
    },
    {
      heading: 'Implementation roadmap: work back from the show date',
      blocks: [
        {
          type: 'table',
          caption: 'An example plan for one show. Complex CRMs need more time.',
          head: ['When', 'What to do', 'Ready when'],
          rows: [
            ['6 weeks before', 'Review the last show: where did its leads go? Agree on statuses, priorities and owners', 'Sales and marketing approve one page of rules'],
            ['4 weeks before', 'Set up fields, matching, routing, tasks and the opt-out check', 'A test record flows from start to finish'],
            ['2 weeks before', 'Write the emails, run the test import and fix exceptions', 'The awkward test cases end in the right place'],
            ['Show week', 'Brief booth staff. Import, count and review notes every evening', 'Each day’s rows are accounted for'],
            ['First 2 weeks after', 'Follow up, chase overdue tasks and start nurture', 'No row is without a status'],
            ['30 and 90 days after', 'Review outcomes and change the rules for next time', 'A decision on the next show'],
          ],
        },
        {
          type: 'p',
          text: 'If the show is next week, build only three things: the four booth fields, the match against customers and open deals, and a task with a deadline for every A lead. You can add nurture later. If leads from other channels go missing too, run an [inbound lead funnel audit](/blog/inbound-lead-funnel-audit) before you automate more.',
        },
      ],
    },
    {
      heading: 'Get your follow-up ready before the next show',
      blocks: [
        {
          type: 'p',
          text: 'The booth creates conversations. The value depends on what happens in the two weeks afterwards, and most of that is decided before the doors open. Match people first, keep the promises made, and account for every row.',
        },
        {
          type: 'p',
          text: 'Clickmasters can connect these pieces in the tools you already use. That usually starts with [capturing and routing leads from every source](/solutions/lead-generation-automation), continues with [CRM workflows for records, owners and tasks](/solutions/crm-automation), and ends with [nurture journeys that stop at the right moment](/solutions/marketing-automation).',
        },
        {
          type: 'callout',
          title: 'Bring your last show’s export',
          text: 'In a [free automation audit](/free-automation-audit), we can trace what happened after your last event and show you which gap to fix first. Please remove personal details before you share a file. A list of columns and row counts is enough to start.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'How do you follow up on trade show leads?',
      answer:
        'Import the scans each day, match them to your CRM, and take out customers and open deals. Give everyone else an owner and a priority. Start with what was promised at the booth, send a short personal message to real conversations, and use permitted email for people who were only scanned.',
    },
    {
      question: 'How soon should you follow up after a trade show?',
      answer:
        'Keep any date you promised. Otherwise, a reasonable starting target is the next business day when a next step was agreed, two business days after a real conversation, and the first week for scan-only contacts. Adjust these to your own sales cycle.',
    },
    {
      question: 'How many times should you follow up after a trade show?',
      answer:
        'As a starting point, plan up to four contacts over about two weeks when you promised something, three after a real conversation and one for a scan-only contact. Stop as soon as the person replies or opts out. After that, use nurture email only if it is permitted.',
    },
    {
      question: 'What should a trade show follow-up email say?',
      answer:
        'Mention the specific topic you discussed, deliver what you promised and ask for one clear next step. Keep it short enough to read on a phone. Marketing emails also need a valid postal address and a way to opt out.',
    },
    {
      question: 'How do you collect leads at a trade show?',
      answer:
        'Use the organizer’s lead retrieval app, a card-scanning app or a short form on a tablet. Whichever you choose, record the need, the next step promised and the marketing permission as well as the contact details. Test the export before the show.',
    },
    {
      question: 'What is trade show lead retrieval?',
      answer:
        'Lead retrieval is the system, usually supplied by the event organizer, that lets exhibitors scan attendee badges and download the contact details. It captures who visited. It does not decide who should follow up or whether the person is already your customer.',
    },
    {
      question: 'Can you email everyone who was scanned at your booth?',
      answer:
        'Not automatically. The rules differ by country, and anyone who has opted out must be excluded. Customers and people in open deals should hear from their own contact instead. Ask your legal adviser to confirm the rules for your markets.',
    },
    {
      question: 'Can AI write trade show follow-up emails?',
      answer:
        'AI can draft them from booth notes, and a person should check each personal message before it goes out. The main risk is an invented detail or promise. Keep the original note next to the draft, and leave prices and dates to people.',
    },
    {
      question: 'Who should own trade show leads, sales or marketing?',
      answer:
        'Each lead needs one named owner. Sales usually owns real conversations, and marketing owns scan-only contacts until they respond. One person should also own the whole batch, so that every row reaches a final status.',
    },
  ],
  related: [
    { href: '/solutions/lead-generation-automation', label: 'Lead generation automation' },
    { href: '/solutions/crm-automation', label: 'CRM automation' },
    { href: '/solutions/marketing-automation', label: 'Marketing automation' },
    { href: '/blog/b2b-lead-routing', label: 'B2B lead routing guide' },
    { href: '/blog/crm-data-quality-automation', label: 'CRM data quality guide' },
    { href: '/blog/inbound-lead-funnel-audit', label: 'Inbound lead funnel audit' },
  ],
  sources: [
    { label: 'FTC: CAN-SPAM Act, a compliance guide for business', url: FTC, checked: '2027-01-02' },
    { label: 'CRTC: Frequently asked questions about CASL', url: CRTC, checked: '2027-01-02' },
    { label: 'ICO: Business-to-business marketing', url: ICO, checked: '2027-01-02' },
    { label: 'FCC: TCPA applies to AI technologies that generate human voices', url: FCC, checked: '2027-01-02' },
    { label: 'HubSpot: Deduplicate records', url: HS_DEDUPE, checked: '2027-01-02' },
    { label: 'HubSpot: Review and troubleshoot record import errors', url: HS_ERRORS, checked: '2027-01-02' },
    { label: 'Salesforce Help: Things to know about duplicate rules', url: SF_DUPES, checked: '2027-01-02' },
    { label: 'Salesforce Help: Add values to the Member Status field on a campaign', url: SF_STATUS, checked: '2027-01-02' },
    { label: 'Harvard Business Review: The Short Life of Online Sales Leads (March 2011)', url: HBR, checked: '2027-01-02' },
  ],
};
