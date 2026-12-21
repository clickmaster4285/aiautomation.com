// content/blog/inbound-lead-funnel-audit.ts
// Research, keyword ownership and sources: content/seo-content/blog-inbound-lead-funnel-audit-seo/README.md (12 Dec 2026).
// Primary keyword: "inbound lead funnel audit", with "lead funnel audit", "lead response time audit", "lead routing
// audit", "lead source tracking", "inbound lead qualification" (never with "AI" in headings) and "lead follow-up
// process". Supports /services/ai-lead-generation.
// Written as a measurement PROCEDURE (what to pull, how to compare, exact metric definitions, scorecard, what to
// automate). Do NOT repeat: the hub's "Where Leads Leak: six checks", field list, routing methods, ad-platform feedback
// section, HBR and Gartner evidence or packaging example (/solutions/lead-generation-automation); the service page's
// speed-to-lead argument, HBR quote, stat debunk, six parts, scoring build, HubSpot plan facts, compliance list or
// cleaning example; the sales-vs-marketing post's handoff rule. Do not target "speed to lead" (service page) or
// "CRM lead management" (product). No secondary-quoted response statistics (21x, 5 minutes, 78% and so on).
// HubSpot lead status values and all Salesforce help pages except Default Lead Owner were not openable: not stated.
// The events venue example and every number in it are illustrative, not a client case. No links inside FAQ answers.
import type { BlogArticle } from './types';

const IMG = '/images/blog/inbound-lead-funnel-audit';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const inboundLeadFunnelAudit: BlogArticle = {
  slug: 'inbound-lead-funnel-audit',
  title: 'Inbound Lead Funnel Audit: Find Lost Leads | Clickmasters',
  metaDescription:
    'How to run an inbound lead funnel audit: trace each source, time the first useful reply, find lost and duplicate leads, and check routing and follow-up.',
  keywords:
    'inbound lead funnel audit, lead funnel audit, lead response time audit, lead routing audit, lead source tracking, inbound lead qualification, lead follow-up process',
  h1: 'Inbound Lead Funnel Audit: Find Lost Leads, Slow Replies and Gaps',
  excerpt:
    'A step-by-step inbound lead funnel audit: compare each source’s own log with your CRM, time the first useful reply by channel and hour, find duplicates and ownerless leads, test routing and follow-up with test leads, and score the results.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Growth Automation',
  datePublished: '2026-12-12',
  dateModified: '2026-12-21',
  readMinutes: 14,
  intro: [
    'An inbound lead funnel audit answers one question with evidence: of the enquiries people sent you last quarter, how many reached your CRM, how quickly each got a useful reply, who owned it, and what happened next. Most teams can answer roughly. Few can show it, lead by lead, and the gaps are usually in places nobody looks: a directory inbox, an ad form connection that stopped working, a salesperson on leave still receiving new leads.',
    'Our [lead generation automation](/solutions/lead-generation-automation) page lists six places leads leak as a quick check. This guide is the full method behind it: what data to pull, what to compare it with, how to define each number so it means the same thing next quarter, and how to decide which fixes need automation at all.',
  ],
  keyTakeaways: [
    'Audit one **fixed window**, usually the last full quarter, and follow every lead **created in that window** to a stated cut-off date.',
    'Count what **each source’s own log** received and compare it with what reached the CRM. The difference is your missing leads.',
    'Measure the **first meaningful response**, not the automatic "we got your message", by channel, source and hour of arrival, using the median and the slow end.',
    'Send **test leads** through every channel and routing rule, in and out of hours, to see what really happens.',
    'Define every rate with its **numerator and denominator** before you count, so the numbers can be compared next time.',
    'Most findings are fixed **by hand or in your CRM**. Custom automation and AI earn their place on the reply itself, not on the plumbing.',
  ],
  sections: [
    {
      heading: 'Inbound lead funnel audit at a glance',
      blocks: [
        {
          type: 'p',
          text: 'The audit covers ten areas. Each has one question, a piece of evidence you can pull, and one main measure, defined precisely later in this guide.',
        },
        {
          type: 'table',
          caption: 'The ten areas of an inbound lead funnel audit',
          head: ['Area', 'Question', 'Evidence you pull', 'Main measure'],
          rows: [
            ['Sources', 'Where can an enquiry come in?', 'A list of every form, ad, inbox, number and directory', 'Sources with a named owner'],
            ['Arrival', 'Did every enquiry reach the CRM?', 'Each source’s own log against CRM records', 'Arrival rate per source'],
            ['Duplicates', 'Is each person one record?', 'CRM duplicate report and export', 'Duplicate rate'],
            ['Response', 'How fast did a useful reply go out?', 'Submission and first-reply timestamps, test leads', 'Time to first meaningful response'],
            ['Qualification', 'Do we ask what separates won from lost?', 'Closed leads with outcomes and reasons', 'Outcome coverage'],
            ['Scoring', 'Does a high score mean a likely deal?', 'Scores against outcomes, rep corrections', 'Win rate above and below the threshold'],
            ['Routing', 'Does every lead get an active owner?', 'Test leads through each rule, owner export', 'Ownership gap at one business hour'],
            ['Follow-up', 'Does follow-up continue, and stop when it should?', 'Sequence logs, test opt-outs', 'Follow-up depth, opt-out honour time'],
            ['Stages', 'Where does the cohort drop out?', 'Stage dates for the cohort', 'Contact, qualified, booked and win rates'],
            ['Consent', 'Is permission stored and respected?', 'A sample of records and timed opt-out tests', 'Records with consent stored'],
          ],
        },
      ],
    },
    {
      heading: 'What an inbound lead funnel audit examines, and what it does not',
      blocks: [
        {
          type: 'p',
          text: 'The audit starts when a person contacts you and ends when the enquiry is won, lost or clearly open. Website traffic, ad spend and landing-page conversion are a separate review, covered by [marketing automation](/solutions/marketing-automation). Mixing the two makes both harder to act on.',
        },
      ],
      subsections: [
        {
          heading: 'Pick one window and freeze it',
          blocks: [
            {
              type: 'p',
              text: 'Use the last full quarter, and work with a creation cohort: every lead created in that window, followed to a cut-off date you state up front, for example two months after the window ends. Every rate in this guide is measured on that cohort. Leads still open at the cut-off are reported as open, not left out quietly.',
            },
          ],
        },
        {
          heading: 'What you need before you start',
          blocks: [
            {
              type: 'list',
              items: [
                'Export rights in your CRM for leads or contacts, activities and deals.',
                'Access to the logs of each source: form submissions, ad lead form downloads, the phone system’s call log and any shared inboxes.',
                'One person from sales who knows how leads are really handled, not just how they are meant to be.',
                'A spreadsheet. No special software is needed to run the audit once.',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Map every lead source and count what each one sent',
      blocks: [
        {
          type: 'p',
          text: 'Most arrival problems are not in the CRM. They are in sources nobody connected to it.',
        },
      ],
      subsections: [
        {
          heading: 'List the entry points, including the ones nobody owns',
          blocks: [
            {
              type: 'p',
              text: 'Start with the obvious ones: website forms, ad lead forms, chat, the main phone number and the sales inbox. Then ask the team where else enquiries turn up: listing sites and directories that send emails, an old contact address still printed somewhere, a partner who forwards referrals by spreadsheet, a second phone number on a vehicle or brochure. Give each source a named owner.',
            },
          ],
        },
        {
          heading: 'Compare the source’s own log with the CRM',
          blocks: [
            {
              type: 'p',
              text: 'For each source, count the genuine enquiries in its own log for the window, after removing spam, and count the records from that source created in the CRM. The arrival rate is the second number divided by the first. Anything below 100% means a broken connection, a manual step that sometimes does not happen, or a source that was never connected.',
            },
          ],
        },
        {
          heading: 'Lead source tracking you can trust',
          blocks: [
            {
              type: 'p',
              text: 'Check that the source field on each record is filled and consistent. In HubSpot, [Original Traffic Source](https://knowledge.hubspot.com/properties/understand-traffic-source-properties) records "the first known web source through which a contact interacted with your business", and for seeing how a record was created HubSpot recommends the Record Source property, so use the right one for the question. For campaign tracking, Google says to always use utm_source, utm_medium and utm_campaign, warns that values are case sensitive, so "google" and "Google" count separately, and notes that missing parameters show up as "(not set)" in reports. For ad leads, check that the Google Click Identifier (GCLID) is stored on the record; without it, you cannot import that lead’s outcome against the ad click with a GCLID-based offline conversion import. Our [lead generation automation](/solutions/lead-generation-automation) page covers sending outcomes back.',
            },
          ],
        },
        {
          heading: 'Phone leads',
          blocks: [
            {
              type: 'p',
              text: 'Compare the phone system’s call log with the calls logged in the CRM. Then listen to, or read the notes on, a sample of calls from new numbers that were never logged. Some will be suppliers or spam; the rest are leads that exist nowhere else.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Measure response time: the lead response time audit',
      blocks: [
        {
          type: 'p',
          text: 'Response time is the measure teams most often think they know and least often measure correctly. Why it matters is covered on our [AI lead generation services](/services/ai-lead-generation) page; this section is about measuring it.',
        },
        {
          type: 'figure',
          src: `${IMG}/response-grid-1920.webp`,
          srcSet: srcSet('response-grid'),
          alt: 'Response time by day and time of arrival, from the illustrative events venue example: enquiries arriving in weekday office hours get a first useful reply in about two hours at the median, while evening, overnight and weekend enquiries wait from 12 hours to more than a day and a half. An automatic acknowledgement goes out within a minute either way, which is why it must not be counted as a response.',
          width: 1920,
          height: 2007,
        },
      ],
      subsections: [
        {
          heading: 'Define "first meaningful response"',
          blocks: [
            {
              type: 'p',
              text: 'A meaningful response answers what the person asked, or asks a question that moves the enquiry forward. An automated "thanks, we got your message" does not count, however quickly it goes out. Decide this definition before you look at the data, and write it down.',
            },
          ],
        },
        {
          heading: 'Measure by channel, source and hour of arrival',
          blocks: [
            {
              type: 'p',
              text: 'Measure from the moment the enquiry was submitted, not from when it reached the CRM or an owner. Split the results by channel and source, and by when the lead arrived: office hours, evenings and weekends. Report the median and the slow end, such as the 90th percentile. An average hides the leads that waited two days.',
            },
          ],
        },
        {
          heading: 'Where the timestamps come from',
          blocks: [
            {
              type: 'p',
              text: 'Check what your CRM’s built-in fields actually measure before you trust them. HubSpot’s Time to First Touch, on its lead object, is "the time between lead creation and first outreach activity", which starts at lead creation rather than at submission, and its definition does not say whether automated emails count, so test it in your own account. Its Date of First Engagement records when "the current contact owner" first engaged, so it reflects whoever owns the contact now, not necessarily the first person who replied, and it is cleared if the owner is removed. Where no field fits, stamp the time of the first qualifying reply with a workflow.',
            },
          ],
        },
        {
          heading: 'Send test leads',
          blocks: [
            {
              type: 'p',
              text: 'Send at least a few test enquiries through every channel, in office hours, in the evening and at the weekend, from internal addresses and numbers. Tag them clearly as tests, time what happens, and delete them afterwards. Test leads are the only way to see how the process behaves today, rather than how it behaved last quarter.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Find missing and duplicated leads',
      blocks: [
        {
          type: 'p',
          text: 'Missing leads come from the arrival comparison above, plus silent failures: a connection that stopped after a password change, a form field renamed so the integration no longer maps it, or an inbox rule that files directory emails away.',
        },
        {
          type: 'p',
          text: 'Duplicates come from how your CRM matches records. HubSpot, for example, matches contacts on the email address, so a form from a known email updates the existing contact. Leads without an email, such as missed calls and phone enquiries, are where duplicates usually come from. Imports without a unique identifier are added as new records, and HubSpot notes that companies created through the API are not deduplicated by domain. For how to set match keys between systems, see our guide to [CRM and ERP integration](/blog/crm-erp-integration).',
        },
        {
          type: 'p',
          text: 'Count the duplicate rate, and report phone-only duplicates separately. Duplicates do more than clutter the CRM: one person can end up with two owners, receive the same follow-up twice and be counted twice in your lead totals by source.',
        },
      ],
    },
    {
      heading: 'Check inbound lead qualification against won and lost history',
      blocks: [
        {
          type: 'p',
          text: 'A qualified lead should be defined by what your won and lost deals show, not by a framework. Pull the last twelve months of closed leads and deals, with their answers to your qualifying questions and their outcomes, and check three things:',
        },
        {
          type: 'list',
          items: [
            '**Outcome coverage:** what share of closed leads has a reason from a fixed list? Free-text reasons, or none, make this audit impossible to repeat. HubSpot’s lead object has a Disqualification Reason property for this.',
            '**What separates won from lost:** which answers or fields differ between the two groups, such as timing, location, size or the service asked for?',
            '**Whether you ask for it:** do your current forms and first replies ask for those things, early enough to act on them? If not, our guide to [lead qualification questions](/blog/lead-qualification-questions) covers what to ask and on which channel.',
          ],
        },
      ],
    },
    {
      heading: 'Audit the score: fit, intent, evidence, reasons, corrections and thresholds',
      blocks: [
        {
          type: 'p',
          text: 'If you score leads, the audit checks whether the score earns its place. How to build scoring is covered in our section on [AI lead qualification and scoring](/services/ai-lead-generation); here the question is whether yours works.',
        },
        {
          type: 'table',
          caption: 'How to audit a lead score',
          head: ['Part', 'What to check', 'Evidence', 'Red flag'],
          rows: [
            ['Fit', 'Do the fit criteria match what won deals have in common?', 'Fit criteria against won and lost deals', 'Criteria nobody can trace to a deal'],
            ['Intent', 'Are intent signals taken from what the lead said or did?', 'A sample of records with their signals', 'Intent inferred from nothing the lead wrote'],
            ['Evidence', 'Is the source of each scoring field stored?', 'Field history on a sample of records', 'Budget or company size with no source'],
            ['Reasons', 'Can a salesperson see why a lead scored as it did?', 'The record view a rep sees', 'A number with no explanation'],
            ['Corrections', 'How often do reps override the score, and why?', 'Override log or field history', 'Frequent overrides that never change the rules'],
            ['Threshold', 'Do leads above the threshold win more often than those below?', 'Win rate above and below, for the cohort', 'No difference, or more leads above than reps can handle'],
          ],
        },
      ],
    },
    {
      heading: 'Lead routing audit: does every lead get the right owner?',
      blocks: [
        {
          type: 'p',
          text: 'Routing rules usually look right on paper. The audit tests whether they fire.',
        },
      ],
      subsections: [
        {
          heading: 'Trace test leads through every rule',
          blocks: [
            {
              type: 'p',
              text: 'Write one test lead for each rule: each territory, each product or service, each size band, an existing customer, and a lead that matches no rule. Record who each one was assigned to and how long it took.',
            },
          ],
        },
        {
          heading: 'Default owners and queues',
          blocks: [
            {
              type: 'p',
              text: 'Leads that match no rule have to go somewhere. In Salesforce, an administrator specifies a Default Lead Owner in Lead Settings for web leads that no assignment rule catches. Count how many leads in the cohort sit with the default owner or an unworked queue. That number is often the largest single leak.',
            },
          ],
        },
        {
          heading: 'Away users, leavers and rotation resets',
          blocks: [
            {
              type: 'p',
              text: 'Check how your rotation treats people who are out. In HubSpot, rotating leads with workflows needs a Sales Hub Professional or Enterprise subscription; if you choose to assign to available users only, users set to Away are skipped; if there is no eligible user, no owner is assigned; and in contact and deal rotation, adding or removing owners after the workflow is turned on resets the assignment counts. A fixed list in a spreadsheet does none of this, so leads keep going to someone on leave. Our [AI lead management software](/products/ai-sales-crm/ai-lead-management-software) page covers routing tools in more depth.',
            },
          ],
        },
        {
          heading: 'Ownership at one business hour',
          blocks: [
            {
              type: 'p',
              text: 'For the cohort, count leads with no active owner one business hour after creation: unassigned, assigned to someone away or no longer with the company, or sitting in a default queue. This is the ownership gap.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Review the lead follow-up process, including the stop rules',
      blocks: [
        {
          type: 'p',
          text: 'Follow-up fails in two directions: it stops too early, or it does not stop when it should. Check both.',
        },
        {
          type: 'list',
          items: [
            '**Depth:** how many attempts each lead received before a reply or before follow-up stopped, and the share of leads with exactly one attempt and nothing after.',
            '**Stop on reply and booking:** pick leads who replied or booked and check that automated messages stopped on every tool, not only the one that saw the reply.',
            '**Stop on opt-out:** send a test opt-out by text and by email and time how long it takes for messages to stop across every tool. One shared suppression list makes this reliable.',
            '**Hand-over:** when a lead replies to an automated message, check that a person sees it and responds.',
          ],
        },
        {
          type: 'p',
          text: 'Where marketing passes leads to sales, our guide to [sales automation vs marketing automation](/blog/sales-automation-vs-marketing-automation) covers how to check that hand-off.',
        },
      ],
    },
    {
      heading: 'Conversion stages: exact metric definitions',
      blocks: [
        {
          type: 'p',
          text: 'The most common audit error is a rate with the wrong denominator, such as "qualified rate" calculated over all leads one quarter and over contacted leads the next. Fix the definitions first, measure everything on the same cohort, and keep the definitions for the next audit.',
        },
        {
          type: 'figure',
          src: `${IMG}/metrics-1920.webp`,
          srcSet: srcSet('metrics'),
          alt: 'Where each metric sits in the funnel: genuine enquiries in the source logs, then leads that reached the CRM (arrival rate), unique leads after duplicates, leads with a first meaningful response, leads with an active owner, leads with two-way contact (contact rate), qualified leads (qualified rate, over contacted leads), booked meetings or visits (booked rate, over qualified leads), and won or lost deals (win rate, over closed deals). Leaks are marked at each step: missing, duplicate, no reply, no owner and one attempt only.',
          width: 1920,
          height: 2762,
        },
        {
          type: 'table',
          caption: 'Inbound lead funnel metrics, with numerator and denominator',
          head: ['Metric', 'Count this', 'Divide by this', 'Note'],
          rows: [
            ['Arrival rate (per source)', 'Leads from the source created in the CRM in the window', 'Genuine enquiries in that source’s own log', 'Below 100% means a broken or manual step'],
            ['Duplicate rate', 'Submissions matched to an existing record', 'All submissions that reached the CRM', 'Report phone-only leads separately'],
            ['Time to first meaningful response', 'First useful reply time minus submission time', 'Per lead', 'Median and 90th percentile, by channel, source and hours band'],
            ['No-response rate', 'Leads with no meaningful response within N working days', 'Unique leads', 'Choose N before measuring'],
            ['Ownership gap', 'Leads with no active owner at one business hour', 'Unique leads', 'Includes away, departed and default owners'],
            ['Contact rate', 'Leads with a two-way exchange', 'Unique leads', ''],
            ['Qualified rate', 'Leads marked qualified', 'Contacted leads', 'State the denominator every time'],
            ['Booked rate', 'Leads with a booked meeting or visit', 'Qualified leads', ''],
            ['Win rate', 'Won', 'Won plus lost by the cut-off', 'Report open leads separately'],
            ['Follow-up depth', 'Attempts before reply or stop', 'Per lead', 'Plus the share with one attempt and no reply'],
            ['Outcome coverage', 'Closed leads with a reason from the fixed list', 'Closed leads', ''],
            ['Opt-out honour time', 'Time from opt-out to the last message sent', 'Per test', 'From timed test opt-outs'],
          ],
        },
      ],
    },
    {
      heading: 'Consent and data handling during the audit',
      blocks: [
        {
          type: 'p',
          text: 'The audit checks that permissions are stored and respected, and it handles personal data itself, so treat the exports with care. This is not legal advice; the rules that apply to lead follow-up are summarised on our page about [AI lead response and qualification](/services/ai-lead-generation).',
        },
        {
          type: 'list',
          items: [
            '**Consent stored per lead:** for a sample of records, check that you can see what the person agreed to, when, and on which form or call.',
            '**Opt-outs honoured in time:** under US FCC rules, a request to stop robocalls or robotexts must be honoured within a reasonable time of no more than ten business days, and a text reply such as "stop" or "unsubscribe" counts. Since 25 November 2026, a sender may limit opt-outs to methods from a short list in the rules, such as a STOP reply or a named website or phone number, but only if that method is stated clearly on each call or in each text. For commercial email, the FTC’s CAN-SPAM guide says opt-outs must be honoured within 10 business days and that the law "makes no exception for business-to-business email". Your timed test opt-outs show whether you meet these limits across every tool.',
            '**AI replies say they are AI:** if AI answers enquiries, check that it says so where the rules require it, such as under Article 50 of the EU AI Act.',
            '**Audit exports:** export only the fields you need, keep the files in company storage, restrict who can open them, and delete them, with the test leads, when the audit is done.',
          ],
        },
      ],
    },
    {
      heading: 'Inbound lead funnel audit scorecard',
      blocks: [
        {
          type: 'p',
          text: 'Turn the findings into a scorecard you can repeat each quarter. The pass rules below are examples to replace with your own, agreed before you count.',
        },
        {
          type: 'table',
          caption: 'Audit scorecard',
          head: ['Check', 'Evidence', 'Example pass rule', 'Owner'],
          rows: [
            ['Every source listed and owned', 'Source inventory against CRM source values', 'No source without an owner', 'Marketing operations'],
            ['Arrival rate per source', 'Source logs against CRM counts', '100% for connected sources', 'CRM administrator'],
            ['Source fields filled and consistent', 'Share of records with "(not set)" or unexplained offline sources; UTM spelling', 'Agreed share, falling each quarter', 'Marketing'],
            ['Click ID stored on ad leads', 'GCLID field on ad-sourced records', 'Filled on every ad lead', 'Marketing operations'],
            ['Duplicate rate', 'Duplicate report and export', 'Agreed limit, phone leads tracked', 'CRM administrator'],
            ['First meaningful response', 'Export plus test leads, by hours band', 'Median and 90th percentile within your targets', 'Sales lead'],
            ['No-response rate', 'Export', 'Zero leads without a reply after N days', 'Sales lead'],
            ['Ownership at one business hour', 'Export plus test leads', 'No lead without an active owner', 'Sales manager'],
            ['Routing rules fire as designed', 'Test-lead trace', 'Every test lead to the expected owner', 'CRM administrator'],
            ['Follow-up depth and stop rules', 'Sequence logs plus test opt-outs', 'Agreed attempts; all tools stop', 'Sales and marketing'],
            ['Outcome coverage', 'Closed leads export', 'Every closed lead has a listed reason', 'Sales manager'],
            ['Consent stored, opt-outs in time', 'Record sample plus timed tests', 'Every sampled record; within the legal limits', 'Compliance lead'],
          ],
        },
      ],
    },
    {
      heading: 'What to fix by hand, in your CRM or with custom AI',
      blocks: [
        {
          type: 'p',
          text: 'Not every finding needs automation, and few need AI. Fix the process first, use what your CRM already does, and build only what is left.',
        },
        {
          type: 'table',
          caption: 'Choosing the fix for each finding',
          head: ['Finding', 'Fix by hand', 'CRM-native workflow', 'Custom or AI build'],
          rows: [
            ['Directory emails sit in an inbox', 'Forward them to the CRM, owner checks daily', 'Parse the emails into leads', 'Only when formats vary widely'],
            ['Ad form connection fails silently', 'Weekly count check', 'Integration error alert', 'Daily source-against-CRM check in n8n, Make or Zapier'],
            ['Out-of-hours enquiries wait', 'An on-call rota', 'Acknowledgement plus a next-morning task', 'An AI first reply that answers from approved facts'],
            ['Leads go to an owner who is away', 'Set the away status', 'Rotation that skips away users, with a fallback owner', 'Not needed'],
            ['One attempt, then nothing', 'A task rule', 'A sequence with stop rules', 'AI drafts the follow-up; a person sends it'],
            ['Outcome reasons missing', 'Make the field required', 'Required when a lead is closed', 'Not needed'],
            ['Duplicates from phone leads', 'Merge weekly', 'Match on phone number before creating', 'Normalise phone numbers in the integration'],
          ],
        },
        {
          type: 'p',
          text: 'Custom automation earns its place where the reply itself matters: answering a question out of hours from approved facts, through [AI chatbots](/services/ai-chatbots) or [AI voice agent development](/services/ai-voice-agents). For fixes inside the CRM, see [CRM automation](/solutions/crm-automation).',
        },
      ],
    },
    {
      heading: 'Worked example: an events venue’s quarter of enquiries',
      blocks: [
        {
          type: 'callout',
          title: 'Illustrative example, not a client case',
          text: 'A venue with two event rooms, one coordinator and two event managers. Enquiries come from a website form, a Google Ads lead form, two venue-listing directories that email a shared inbox, and the phone. The window is 1 July to 30 September, with outcomes followed to 30 November. Every number below is invented to show the method.',
        },
        {
          type: 'table',
          caption: 'Arrival by source (illustrative)',
          head: ['Source', 'Source log', 'In CRM', 'Missing'],
          rows: [
            ['Website form', '220', '220', '0'],
            ['Google Ads lead form', '64', '52', '12: the connection failed after a password change'],
            ['Directories', '150', '119', '31: never copied from the inbox'],
            ['Phone', '87 (61 logged, 26 found in a review of unlogged calls)', '61', '26'],
            ['Total', '521', '452', '69 (13.2%)'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Duplicates:** 38 of 452 records (8.4%), mostly couples who enquired through both directories using different email addresses, leaving 414 unique leads.',
            '**Response:** the website form sends an automatic acknowledgement within a minute, which does not count. The median time to a first meaningful reply was 1 hour 50 minutes for enquiries arriving in office hours and 19 hours for evenings and weekends; the 90th percentile across all leads was 46 hours. 29 of 414 leads (7.0%) had no meaningful reply within three working days.',
            '**Routing:** 17 leads went to an event manager on two weeks’ leave, because rotation was a fixed list that did not skip people who were away.',
            '**Follow-up:** 96 of 414 leads (23.2%) had one attempt, no reply and nothing after.',
            '**Stages:** 288 of 414 had a two-way exchange (69.6%); 121 of those 288 booked a site visit (42.0%); 97 of the 121 received a proposal, and the other 24 dropped out after the visit; by the cut-off, 41 proposals were won, 33 lost and 23 still open, a win rate of 41 out of 74 closed (55.4%).',
            '**Qualification:** most lost enquiries had no reason recorded. Where one was, "date unavailable" was the most common, so the first reply should ask for the date and check the calendar before offering a visit.',
          ],
        },
        {
          type: 'p',
          text: 'Ranked by leads recovered for the effort, the fixes are: bring directory emails into the CRM; add a daily arrival check for the ad connection; make rotation skip people who are away, with a fallback owner; send a useful out-of-hours first reply that checks date availability; and add a second and third follow-up with stop rules. Only the fourth needs AI. Booking visits from that reply is covered in [appointment booking automation](/solutions/appointment-booking-automation).',
        },
      ],
    },
    {
      heading: 'Run the lead funnel audit again next quarter',
      blocks: [
        {
          type: 'p',
          text: 'The first audit gives you a baseline. Keep the definitions, re-run the same exports and test leads each quarter, and compare cohorts. The arrival check is worth automating so it runs daily, because a broken connection costs leads every day it goes unnoticed. To turn the baseline into a business case for any build, see our guide to [workflow automation ROI](/blog/workflow-automation-roi).',
        },
      ],
    },
    {
      heading: 'Where to go next',
      blocks: [
        {
          type: 'list',
          items: [
            'Want the fixes built, with replies, qualification and routing inside your own CRM? See our [AI lead generation services](/services/ai-lead-generation).',
            'Running HubSpot? Our [HubSpot automation services](/platforms/hubspot-automation-services) cover lead properties, routing and workflows.',
            'Want a documented example of phone answering, missed-call text-back and booking? Read the [AI receptionist case study](/case-studies/ai-receptionist-lead-response-automation), which sets out the architecture and test method.',
            'Would rather someone ran the audit with you? A [free automation audit](/free-automation-audit) maps your lead sources, measures how long leads wait and shows where they are lost.',
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is an inbound lead funnel audit?',
      answer:
        'A measured review of every enquiry from one period. It traces whether each enquiry reached your CRM, how quickly it got a useful reply, who owned it, how it was followed up and what happened in the end, using exports, source logs and test leads rather than impressions.',
    },
    {
      question: 'How often should you audit your lead funnel?',
      answer:
        'Run the full audit once, then repeat it quarterly with the same definitions so the results can be compared. The check that every source’s enquiries reached the CRM is worth running much more often, ideally daily and automatically, because a broken connection loses leads every day.',
    },
    {
      question: 'How do you measure lead response time accurately?',
      answer:
        'Measure from the submission time to the first meaningful reply, excluding automatic acknowledgements. Report the median and the 90th percentile, split by channel, source and whether the lead arrived in office hours, evenings or weekends. Check what your CRM’s built-in response fields actually count before relying on them.',
    },
    {
      question: 'What counts as a lost lead?',
      answer:
        'A lead that never reached the CRM, got no meaningful reply within the window you set, had no active owner, or had one attempt and no further follow-up. Leads that were contacted and decided not to buy are not lost; they are closed, and should have a reason recorded.',
    },
    {
      question: 'What is a lead routing audit?',
      answer:
        'A test of whether your assignment rules work as designed. Send test leads that match each rule, and one that matches none, and record who receives them. Then count real leads sitting with default owners or queues, with people who are away, or with people who have left.',
    },
    {
      question: 'How do you check lead source tracking?',
      answer:
        'Compare each source’s own log with the number of CRM records from that source. Then check how many records have no source or an unexplained one, whether campaign parameters are spelled consistently, and whether ad leads have their click identifier stored.',
    },
    {
      question: 'Can I run the audit myself without special software?',
      answer:
        'Yes. CRM exports, the logs from each source, a spreadsheet and a handful of test leads are enough to run it once. Automation helps you repeat parts of it, especially the daily arrival check.',
    },
    {
      question: 'Should test leads be deleted after the audit?',
      answer:
        'Yes. Use internal email addresses and numbers, tag the records clearly as tests, keep them out of reports, and delete them together with the audit exports when the audit is finished.',
    },
  ],
  related: [
    { href: '/services/ai-lead-generation', label: 'AI lead generation services' },
    { href: '/solutions/lead-generation-automation', label: 'Lead generation automation' },
    { href: '/products/ai-sales-crm/ai-lead-management-software', label: 'AI lead management software' },
    { href: '/solutions/crm-automation', label: 'CRM automation' },
    { href: '/blog/sales-automation-vs-marketing-automation', label: 'Sales automation vs marketing automation' },
    { href: '/free-automation-audit', label: 'Free automation audit' },
  ],
  sources: [
    { label: 'HubSpot: Understand traffic source properties', url: 'https://knowledge.hubspot.com/properties/understand-traffic-source-properties', checked: '2026-12-12' },
    { label: 'HubSpot: Default contact properties', url: 'https://knowledge.hubspot.com/articles/kcs_article/contacts/hubspots-default-contact-properties', checked: '2026-12-12' },
    { label: 'HubSpot: Default lead properties', url: 'https://knowledge.hubspot.com/properties/hubspots-default-lead-properties', checked: '2026-12-12' },
    { label: 'HubSpot: Assign and rotate record owners using workflows', url: 'https://knowledge.hubspot.com/workflows/assign-and-rotate-record-owners-using-workflows', checked: '2026-12-12' },
    { label: 'HubSpot: Deduplication of records', url: 'https://knowledge.hubspot.com/records/deduplication-of-records', checked: '2026-12-12' },
    { label: 'Salesforce: Who owns new leads from my website?', url: 'https://help.salesforce.com/s/articleView?id=faq_leads_who_owns_new.htm&language=en_US&type=0', checked: '2026-12-12' },
    { label: 'Google Ads: About auto-tagging', url: 'https://support.google.com/google-ads/answer/1752125?hl=en', checked: '2026-12-12' },
    { label: 'Google Ads: Offline conversions using GCLID', url: 'https://support.google.com/google-ads/answer/7012522?hl=en', checked: '2026-12-12' },
    { label: 'Google Analytics: URL builders', url: 'https://support.google.com/analytics/answer/10917952?hl=en', checked: '2026-12-12' },
    { label: 'FCC 26-67: Revocation of consent rules (Federal Register, effective 25 Nov 2026)', url: 'https://www.govinfo.gov/content/pkg/FR-2026-10-26/pdf/2026-21821.pdf', checked: '2026-12-12' },
    { label: 'FCC 24-24: Revocation of consent (rule text)', url: 'https://docs.fcc.gov/public/attachments/FCC-24-24A1.pdf', checked: '2026-12-12' },
    { label: 'FTC: CAN-SPAM Act compliance guide for business', url: 'https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business', checked: '2026-12-12' },
    { label: 'European Commission AI Act Service Desk: Article 50', url: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50', checked: '2026-12-12' },
  ],
};
