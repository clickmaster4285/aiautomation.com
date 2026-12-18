// content/products/ai-hr-recruitment/ai-interview-scheduling-software.ts
// Copy + SEO for /products/ai-hr-recruitment/ai-interview-scheduling-software.
// Rewritten 10 December 2026. Package: content/seo-content/products-ai-interview-scheduling-software-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Focus is interview LOGISTICS only: availability, self-scheduling, panels, time zones, video links, reminders,
//   rescheduling, adjustments, interviewer briefs and feedback chasing. Not screening, not onboarding.
// - People policy (same as the /products/ai-hr-recruitment parent): scheduling never decides who is interviewed or
//   who moves forward. A person moves the candidate to the interview stage; AI only reads replies, drafts messages
//   and summaries a person approves. No scoring, ranking or rejecting anyone.
// - Vendor facts are dated and sourced (Greenhouse, Ashby, Workable, Calendly, Microsoft Graph, Microsoft Bookings,
//   Outlook Scheduling Poll, Google Calendar API and appointment schedules, IANA tz). No vendor prices.
// - NOT verified, so NOT stated: TCPA or PECR rules on text messages, California recording-consent law, ICO
//   retention periods (sources blocked on 10 Dec 2026). The page only says text-message rules differ by country.
// - No statistics, percentages, no-show figures, time saved, testimonials, client names, certifications,
//   compliance claims or guarantees about Clickmasters. Not legal advice. The worked example is an illustration.
// - Third-party facts were opened on 10 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts. Re-verified 11 Dec 2026: findMeetingTimes already treats every person as required
//   and defaults to 50%, so the fix is minimumAttendeePercentage 100 (not "marking required"); WCAG 2.2.1 allows
//   turn off, adjust or extend; IANA says "updated periodically"; Ashby's add-on is included in Enterprise; Microsoft
//   getSchedule may share subject/location if the user allows it; Bookings SMS for virtual appointments is part of
//   Teams Premium; EU Annex III high-risk rules apply from 2 Dec 2027 (as amended).
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_INTERVIEW_SCHEDULING_SOFTWARE_PATH = '/products/ai-hr-recruitment/ai-interview-scheduling-software';

export const aiInterviewSchedulingSoftwareSeo: HubSeo = {
  name: 'AI Interview Scheduling Software',
  path: AI_INTERVIEW_SCHEDULING_SOFTWARE_PATH,
  title: 'AI Interview Scheduling Software Guide | Clickmasters',
  description:
    'AI interview scheduling software explained: self-scheduling, panels, time zones, reminders and adjustments, what your ATS already does, and what to build.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI HR & Recruitment', path: '/products/ai-hr-recruitment' },
    { name: 'AI Interview Scheduling Software', path: AI_INTERVIEW_SCHEDULING_SOFTWARE_PATH },
  ],
};

export const aiInterviewSchedulingSoftwareKeywords = [
  'AI interview scheduling software',
  'interview scheduling automation',
  'automated interview scheduling',
  'candidate self-scheduling',
  'panel interview scheduling',
  'interview scheduling across time zones',
  'interview rescheduling',
  'interview reminders',
  'reduce interview no-shows',
  'interview scheduling software vs ATS',
  'recruiting coordinator automation',
  'reasonable adjustments at interview',
  'interview feedback reminders',
  'can AI schedule interviews',
  'how to schedule interviews faster',
  'interview loop',
  'interviewer load balancing',
  'conversational scheduling',
  'time to schedule',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI HR and recruitment automation', href: '/products/ai-hr-recruitment', section: 'What Is AI Interview Scheduling Software?' },
  { anchor: 'AI resume screening software', href: '/products/ai-hr-recruitment/ai-resume-screening-software', section: 'What Is AI Interview Scheduling Software?' },
  { anchor: 'AI recruitment software', href: '/products/ai-hr-recruitment/ai-recruitment-software', section: 'Can AI Schedule Interviews?' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What We Build Around Your Calendars' },
  { anchor: 'appointment booking automation', href: '/solutions/appointment-booking-automation', section: 'What We Build Around Your Calendars' },
  { anchor: 'intelligent business automation', href: '/products/general-ai-automation/intelligent-business-automation', section: 'What the Workflow Does and What Recruiters Keep' },
  { anchor: 'AI process optimization', href: '/products/general-ai-automation/ai-process-optimization', section: 'Interview Scheduling Software vs ATS' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'Calendar Booking Tools and Their Limits' },
  { anchor: 'AI chatbots', href: '/services/ai-chatbots', section: 'Candidate Self-Scheduling' },
  { anchor: 'AI employee management software', href: '/products/ai-hr-recruitment/ai-employee-management-software', section: 'Privacy, Calendars and the Rules' },
  { anchor: 'recruitment agencies', href: '/industries/ai-automation-for-professional-services', section: 'Privacy, Calendars and the Rules' },
  { anchor: 'AI HR automation', href: '/products/ai-hr-recruitment/ai-hr-automation', section: 'After the Interview: Feedback and the Next Round' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'Example: An Engineering Consultancy Hiring Across Two Time Zones' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Where the Scheduling Workflow Runs' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Where the Scheduling Workflow Runs' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Where the Scheduling Workflow Runs' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Set Up Interview Scheduling' },
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'How We Set Up Interview Scheduling' },
] as const;

export const aiInterviewSchedulingSoftware: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 4 },

  hero: {
    badge: 'AI Interview Scheduling',
    heading: 'AI Interview Scheduling Software, Without Another App to Run',
    accentWords: 4,
    subheading:
      'Your hiring system and calendar probably already schedule simple interviews. This guide explains what they do, where they stop (panels, time zones, reschedules, adjustments, feedback), and the workflow we build around them so candidates get times quickly and recruiters stop trading emails. People still decide who is interviewed.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-interview-scheduling-software/og.webp',
    imageAlt:
      'AI interview scheduling software explained by Clickmasters: self-scheduling, panel interviews, time zones and reminders built around an existing hiring system and calendar',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Candidate self-scheduling', 'Panels that line up', 'Time zones handled', 'Reschedules in one step', 'Adjustments asked for', 'Feedback chased'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is AI Interview Scheduling Software?',
    paragraphs: [
      'AI interview scheduling software arranges interviews between candidates and interviewers. It reads when interviewers are free, offers the candidate suitable times, books the slot in everyone’s calendar with a video link, sends reminders, and starts again when someone needs to move. The goal is simple: no long email threads, and no candidate waiting days for a time after being told they are through.',
      'Most of that is not AI at all. It is calendar rules: who must attend, which hours count, how much notice is needed, how long between meetings. AI helps at the edges, mainly by reading free-text replies such as “any day but Tuesday, after three” and by drafting messages and interviewer briefs that a person approves. So interview scheduling automation is mostly about getting the rules right and connecting the right systems.',
      'Scheduling starts after a person has decided to interview someone. That decision belongs to your team, as set out in our wider [AI HR and recruitment automation](/products/ai-hr-recruitment) work, and the step before it is covered on our [AI resume screening software](/products/ai-hr-recruitment/ai-resume-screening-software) page. This page covers the logistics only.',
    ],
    problems: [
      'A panel interview takes a dozen emails to arrange.',
      'Candidates wait days for a time after being moved forward.',
      'One interviewer never replies, so nothing gets booked.',
      'Times go out in the wrong time zone.',
      'A reschedule leaves an old invitation in someone’s calendar.',
      'Interview feedback arrives late, or not at all.',
    ],
  },

  explainer: {
    eyebrow: 'How It Works',
    heading: 'Can AI Schedule Interviews?',
    paragraphs: [
      'Yes, for the parts that follow rules, and the documentation shows that most of what is sold as AI scheduling is automated scheduling. Greenhouse’s help centre, for example, describes automated scheduling that automatically searches the calendar for the best time slots based on the candidate’s availability, with suggestions inside a window that starts tomorrow and extends 30 days out, and says the calendar must first be connected before it can generate suggestions. That is a search over free and busy time, not judgment.',
      'There are three common ways automated interview scheduling works. The candidate gets a self-schedule link and picks a time from open slots. Or the candidate is sent an availability request and marks when they are free, and a coordinator or the system picks a time that suits the panel. Or the system suggests times to the coordinator, who sends them. Language models add a fourth route, often sold as conversational scheduling: reading a candidate’s reply in their own words and turning it into a time request, which is useful but should never book anything the rules would not.',
      'Scheduling is one stage of the hiring pipeline. The pipeline as a whole, from job posting to offer, is covered on our [AI recruitment software](/products/ai-hr-recruitment/ai-recruitment-software) page.',
    ],
    points: [
      { title: 'Self-Schedule Link', description: 'The candidate picks one time from open slots.' },
      { title: 'Availability Request', description: 'The candidate marks free time; a time is chosen to suit the panel.' },
      { title: 'Suggested Times', description: 'The system proposes slots to the coordinator, who sends them.' },
      { title: 'Conversational', description: 'AI reads a written reply and turns it into a request the rules check.' },
      { title: 'Rules Underneath', description: 'Working hours, notice, buffers and who must attend.' },
    ],
  },

  features: {
    eyebrow: 'What We Build',
    heading: 'What We Build Around Your Calendars',
    intro:
      'Our scheduling workflows are [AI workflow automation](/services/ai-workflow-automation) connected to your hiring system and calendars. They use the same patterns as our [appointment booking automation](/solutions/appointment-booking-automation) for customers, adapted to panels and hiring rules. Each part is scoped in the audit.',
    items: [
      { title: 'Stage Trigger', description: 'Scheduling starts only when a person moves the candidate to an interview stage.' },
      { title: 'Panel Rules', description: 'Who must attend each round, who is optional, and how interviews are shared out.' },
      { title: 'Time Options', description: 'Slots that fit working hours, notice, buffers and the candidate’s time zone.' },
      { title: 'One Booking, Every Record', description: 'Calendar invitations, video link and the candidate record updated together.' },
      { title: 'Adjustments Asked For', description: 'Every booking message asks whether the candidate needs anything, routed to a person.' },
      { title: 'Reminders', description: 'Email reminders by default; text messages only where the candidate opts in.' },
      { title: 'Reschedules and Cancellations', description: 'Old invitations removed, new times offered, everyone told.' },
      { title: 'Briefs and Feedback', description: 'Interviewers get a brief before and a feedback request after.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'How One Interview Gets Scheduled',
    intro: 'Eight steps from a decision to interview to feedback in the hiring system. Every message template is approved by your team.',
    steps: [
      { title: 'Candidate Moved', description: 'A recruiter or hiring manager moves the candidate to the interview stage.' },
      { title: 'Panel Looked Up', description: 'The workflow finds the interviewers needed for that role and round.' },
      { title: 'Availability Read', description: 'Free and busy time only, within working hours and the notice you set.' },
      { title: 'Times Offered', description: 'The candidate sees options in their own time zone, plus a question about adjustments.' },
      { title: 'Interview Booked', description: 'Invitations, video link and candidate record created together.' },
      { title: 'Reminders Sent', description: 'Candidate and interviewers reminded; replies asking to move start a reschedule.' },
      { title: 'Brief Delivered', description: 'Each interviewer receives the role, the round and their questions.' },
      { title: 'Feedback Chased', description: 'Interviewers are asked for notes after the interview, and the hiring manager is told when all are in.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'How to Schedule Interviews Faster Without Losing Control',
    intro:
      'The time saved comes from removing waiting and retyping. Nothing about who you interview, or how, changes.',
    items: [
      { title: 'Faster Time to Interview', description: 'Candidates get times soon after being moved forward, not when a coordinator finds a gap.' },
      { title: 'Fewer Email Threads', description: 'Availability, booking and changes run through one workflow.' },
      { title: 'Panels That Line Up', description: 'Times are offered only when every required interviewer is free.' },
      { title: 'Records That Agree', description: 'Calendars and the hiring system show the same time and the same people.' },
      { title: 'Prepared Interviewers', description: 'Everyone on the panel arrives with the same brief.' },
      { title: 'Feedback on Time', description: 'Notes reach the hiring manager while the interview is still fresh.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'What the Workflow Does and What Recruiters Keep',
    paragraphs: [
      'Recruiting coordinator automation works best when the rules are clear and the exceptions go to a person. Rules decide which times are offered and who must attend. AI reads candidate replies written in plain language, drafts messages and briefs, and summarises what changed when a schedule moves. A person handles anything sensitive or unclear: an adjustment request, a candidate who cannot make any offered time, an interviewer who keeps cancelling. The same split, rules first, AI where language is involved and people for judgment, is described on our [intelligent business automation](/products/general-ai-automation/intelligent-business-automation) page.',
      'The workflow never decides who is interviewed, who moves to the next round or who is turned down, and it does not score candidates on their replies. If a candidate is slow to respond, a coordinator is told; nobody is dropped automatically. Some vendors now describe scheduling as an AI agent that acts on its own. What we build is closer to an assistant: it books only within rules your team has set, and anything outside them goes to a person.',
    ],
    aiDoes: [
      'Reads replies asking for different times',
      'Turns them into requests the rules can check',
      'Drafts confirmations, reminders and briefs',
      'Summarises what changed in a reschedule',
      'Keeps calendars and candidate records in step',
      'Reminds interviewers to send feedback',
    ],
    peopleDo: [
      'Decide who is interviewed and by whom',
      'Approve every message template',
      'Handle every adjustment request',
      'Resolve times the workflow cannot fit',
      'Run the interviews',
      'Decide who moves forward',
    ],
  },

  spotlight: {
    eyebrow: 'Panels',
    heading: 'Panel Interview Scheduling That Actually Lines Up',
    paragraphs: [
      'Panel interview scheduling is where manual coordination breaks and where tools differ most. Workable’s help centre says that with several interviewers, if there is no common availability then the self-schedule link cannot be sent. Ashby documents direct booking links only when the interview has a single interview event, and offers automatic scheduling across several interviewers in its Advanced Scheduling Automation add-on, which is included in its Enterprise plan. Calendly’s Collective event type means invitees can only book when all selected hosts are available.',
      'If you build with Microsoft’s own calendar tools, one default matters. Microsoft Graph’s findMeetingTimes, which suggests meeting times from attendee availability, assumes a minimum attendee percentage of 50% unless told otherwise, and returns each suggestion with a confidence value based on attendees’ free and busy status. It also treats every person invited as required, so marking interviewers as required does not change this on its own: left at the default, it can suggest a time when half the panel is busy. Our workflows set that threshold to 100% for the required interviewers, so a time is offered only when every one of them is free.',
      'Panels also need fairness inside the team. If the same two people are always free, they end up running every interview. Interviewer load balancing, a simple rotation across a pool of trained interviewers with a limit per week, keeps the load even. When an interviewer drops out, the workflow can suggest a trained substitute from the same pool, but a coordinator approves the swap before the candidate is told. And when a required interviewer has no time in the window, the workflow tells the coordinator rather than quietly offering times without them.',
        'Some roles need an interview loop: several sessions with different interviewers on the same day, back to back. For the candidate, a loop should feel like one booking: one set of times to choose from, one confirmation listing every session and who runs it, and breaks between sessions that run long. Behind the scenes, each session is its own calendar event, so one interviewer’s change does not disturb the rest.',
    ],
    points: [
      { title: 'Required vs Optional', description: 'Optional interviewers never block a booking.' },
      { title: 'All Required Free', description: 'No time offered unless every required person is free.' },
      { title: 'Load Balancing', description: 'Interviews rotated across a trained pool, with weekly limits.' },
        { title: 'Substitutes Approved', description: 'A replacement interviewer is suggested; a coordinator confirms it.' },
        { title: 'Interview Loops', description: 'Back-to-back sessions offered and confirmed as one booking.' },
      { title: 'No Silent Gaps', description: 'If nobody fits, a coordinator is told.' },
      { title: 'Multi-Round', description: 'The next round is scheduled only after a person approves progression.' },
    ],
  },

  extras: [
    {
      eyebrow: 'What You Already Own',
      heading: 'Interview Scheduling Software vs ATS: What Your Hiring System Already Does',
      accentWords: 5,
      paragraphs: [
        'Before buying anything, check what your applicant tracking system already does. Greenhouse documents candidate self-scheduling in which a self-schedule request only allows a user to select a single date and time, interviews can be scheduled up to 30 days in the future, and candidates can only book interviews scheduled at least 24 hours in advance. Its availability requests let candidates click and drag to mark when they are free, and only once they have reached a stage with a scheduled interview. Workable documents self-scheduling that needs a Google or Microsoft 365 Outlook calendar integration, shows slots in 15-minute intervals that are not customisable, and lets the candidate view times in their own time zone or the interviewer’s.',
        'So the question is rarely whether to buy separate interview scheduling software. It is where the built-in feature stops. Common gaps are panels with no common availability, notice and booking windows that do not fit your roles, reminders that cannot be worded your way, adjustment requests with nowhere to go, and feedback that nobody chases. Those gaps are what we build around, using your hiring system’s own scheduling where it works. Working out which of them actually slow your hiring is a short piece of [AI process optimization](/products/general-ai-automation/ai-process-optimization) before anything is built.',
      ],
      points: [
        { title: 'Single Interviews', description: 'Usually handled well by the hiring system’s own self-scheduling.' },
        { title: 'Fixed Windows', description: 'Booking windows and notice periods may not suit every role.' },
        { title: 'Panels', description: 'Often limited, or sold as an add-on.' },
        { title: 'Adjustments', description: 'Rarely given their own path.' },
        { title: 'Feedback', description: 'Often left to manual chasing.' },
      ],
    },
    {
      eyebrow: 'Calendar Tools',
      heading: 'Calendar Booking Tools and Their Limits',
      accentWords: 3,
      paragraphs: [
        'Many smaller teams schedule interviews with a general booking tool instead of an ATS. Calendly’s Round Robin event type rotates one-on-one meetings across team members, buffers add extra time before or after meetings, and a minimum scheduling notice prevents last-minute bookings. Google Calendar’s appointment schedules generate a booking page for eligible Workspace accounts, with a 4-hour minimum lead time by default and up to five reminders, but they cannot be created on Workspace Frontline, Essentials or older editions no longer offered. Outlook’s scheduling poll has replaced the FindTime add-in, lets an organiser offer up to 15 time options, and creates holds on everyone’s calendar as soon as the poll is sent.',
        'These tools are good at booking. What they do not do is know your hiring stages: they will not start when a candidate moves to interview, will not update the candidate record, and will not chase feedback. That is where a workflow connecting the booking tool to the hiring system helps. Where your systems need custom connections, that work is part of our [AI integration services](/products/general-ai-automation/ai-integration-services).',
      ],
      points: [
        { title: 'Round Robin', description: 'Shares one-to-one interviews across a team.' },
        { title: 'Buffers and Notice', description: 'Space between interviews and no last-minute bookings.' },
        { title: 'Edition Limits', description: 'Some calendar features depend on the plan you hold.' },
        { title: 'No Hiring Stages', description: 'Booking tools do not know where a candidate is in your process.' },
      ],
    },
    {
      eyebrow: 'Self-Scheduling',
      heading: 'Candidate Self-Scheduling Done Well',
      accentWords: 3,
      paragraphs: [
        'Candidate self-scheduling gives control to the person with the least room in their diary, often someone working a full-time job. Done well, it offers enough slots across different days and times, shows them in the candidate’s own time zone, says how long the interview is and who will attend, and makes interview rescheduling as easy as booking. Greenhouse, for example, documents that candidates can reschedule through their interview reminder email if the setting is enabled.',
        'Done badly, it is a page full of times that suit nobody, or a slot that disappears while the candidate is reading. Two details matter for fairness. If a booking page holds a slot for a limited time, the WCAG 2.2 accessibility standard expects people to be able to turn off, adjust or extend the time limit, for example by being warned before time runs out and extending it with a simple action. And every self-schedule message should offer another way to arrange a time, by email or phone, for anyone who cannot use the link. Where candidates prefer to arrange a time in a chat window, the same rules can sit behind one of our [AI chatbots](/services/ai-chatbots).',
      ],
      points: [
        { title: 'Enough Real Options', description: 'Slots across different days and times of day.' },
        { title: 'Candidate’s Time Zone', description: 'Times shown where the candidate lives.' },
        { title: 'Clear Details', description: 'Length, format and who will attend.' },
        { title: 'Easy to Move', description: 'Rescheduling as simple as booking.' },
        { title: 'Another Route', description: 'Email or phone for anyone who cannot use the link.' },
      ],
    },
    {
      eyebrow: 'Time Zones',
      heading: 'Interview Scheduling Across Time Zones',
      accentWords: 4,
      paragraphs: [
        'Interview scheduling across time zones fails in predictable ways: a time sent in the interviewer’s zone and read in the candidate’s, a meeting that moves by an hour when one country changes its clocks, or a system that stores everything in UTC and displays it raw. Microsoft Graph returns meeting suggestions and free and busy times in UTC by default unless a time zone is requested. Google’s Calendar API expects time zones as IANA Time Zone Database names, such as Europe/Zurich, and the IANA database itself is updated periodically as governments change their clock rules.',
        'Our workflows store each interview with a named time zone rather than a fixed offset, show the candidate the time in their own zone with the zone written out, and include the interviewer’s time in internal messages. Reminders are generated from the calendar event itself, so a clock change does not leave a reminder pointing at the wrong hour.',
      ],
      points: [
        { title: 'Named Zones', description: 'Stored as a place, not a fixed offset.' },
        { title: 'Written Out', description: 'Every message states the time zone in words.' },
        { title: 'Both Sides', description: 'Candidate and interviewer each see their own time.' },
        { title: 'Clock Changes', description: 'Reminders follow the event, not a copied time.' },
      ],
    },
    {
      eyebrow: 'Reminders',
      heading: 'Interview Reminders and How to Reduce Interview No-Shows',
      accentWords: 3,
      paragraphs: [
        'Interview reminders help, but the bigger levers for how to reduce interview no-shows sit earlier: a short gap between being invited and the interview, a clear description of what the interview involves, and an easy way to move the time. A candidate who cannot find a way to reschedule often just does not appear. So our workflows put a reschedule option in every confirmation and reminder.',
        'Text messages need care. Calendly says invitees must choose to receive texts before it can send them automated messages, which is why its phone number field cannot be made required. Microsoft Bookings lets attendees opt in or out of text notifications on the booking page or by replying STOP, and supports only United States, Canada and United Kingdom numbers; for virtual appointments, Microsoft now includes text notifications in Teams Premium. The rules on automated text messages differ by country, so we send reminders by email by default, add text messages only where the candidate has opted in, and ask you to confirm the rules for your locations with your advisers.',
      ],
      points: [
        { title: 'Short Gap', description: 'Invite to interview as quickly as the panel allows.' },
        { title: 'Clear Expectations', description: 'Length, format, who attends and what to prepare.' },
        { title: 'Reschedule Link', description: 'In every confirmation and reminder.' },
        { title: 'Texts by Opt-In', description: 'Email by default; text only where the candidate agrees.' },
      ],
    },
    {
      eyebrow: 'Adjustments',
      heading: 'Reasonable Adjustments at Interview',
      accentWords: 3,
      paragraphs: [
        'The scheduling message is the natural place to ask whether a candidate needs anything to take part. In the UK, the Equality Act 2010 places a duty on employers to make reasonable adjustments, and Schedule 8 applies it to deciding to whom to offer employment, so it covers applicants. The duty does not apply where the employer does not know, and could not reasonably be expected to know, about the disability, which is one more reason to ask. Acas gives examples such as more time for written or reading tests that are part of an interview, and an interview room that is accessible to someone who uses a wheelchair.',
        'In the US, the EEOC’s guidance on reasonable accommodation says an employer may tell applicants what the hiring process involves and ask whether they will need a reasonable accommodation for it. Its own example describes an employer that cancelled an interview after a deaf applicant asked for a sign language interpreter, and says the employer violated the ADA. So every booking message we build asks the question in plain words, and every answer goes to a named person, never to an automated reply. This is not legal advice.',
      ],
      points: [
        { title: 'Asked Every Time', description: 'A plain question in every booking message.' },
        { title: 'Sent to a Person', description: 'Answers are handled by a named recruiter.' },
        { title: 'Time and Format', description: 'Extra time, breaks, a different format or an accessible room.' },
        { title: 'Kept Private', description: 'Shared only with those who need to act on it.' },
      ],
    },
    {
      eyebrow: 'Privacy and Rules',
      heading: 'Privacy, Calendars and the Rules',
      accentWords: 3,
      paragraphs: [
        'A scheduling workflow needs to know when interviewers are busy, not what they are doing. Google’s Calendar API free/busy query returns busy time ranges, not event details. Microsoft Graph’s getSchedule returns free and busy status, can look up to 20 people or rooms at once for periods under 62 days, and leaves the requested user in control of what event detail is shared. We use these narrower lookups wherever possible. That follows the UK GDPR principles that personal data should be limited to what is necessary and kept for no longer than is necessary. The same care applies to staff records generally, covered under [AI employee management software](/products/ai-hr-recruitment/ai-employee-management-software).',
        'Scheduling admin is not what the hiring rules mainly target. The EU AI Act lists as high-risk AI systems intended for recruitment or selection, in particular to place targeted job advertisements, to analyse and filter job applications and to evaluate candidates; following a 2026 amendment, those high-risk rules apply from 2 December 2027. New York City’s guidance describes automated employment decision tools as ones that substantially assist or replace discretionary decision-making. A tool that only arranges times sits outside those descriptions; a scheduling tool that also scores, filters or drops candidates may not. That is one more reason ours does neither. [Recruitment agencies](/industries/ai-automation-for-professional-services) arranging interviews for clients have the same considerations. This is not legal advice.',
      ],
      points: [
        { title: 'Busy, Not Details', description: 'Free and busy lookups instead of full calendar access.' },
        { title: 'Least Access', description: 'Only the calendars and permissions the workflow needs.' },
        { title: 'Retention Set', description: 'Scheduling data kept for as long as your policy says, then removed.' },
        { title: 'No Scoring', description: 'Logistics only, never decisions about people.' },
      ],
    },
    {
      eyebrow: 'After the Interview',
      heading: 'After the Interview: Feedback and the Next Round',
      accentWords: 3,
      paragraphs: [
        'Interview feedback reminders are some of the most useful messages a workflow sends. Each interviewer is asked for their notes shortly after the interview, in the structure your team uses, and reminded once if nothing arrives. The hiring manager is told when all feedback for a round is in, so the decision is not held up by one missing form. The workflow does not summarise feedback into a recommendation.',
        'If a person approves progression, the next round is scheduled the same way. Once an offer is accepted, the work moves from hiring to onboarding, which is covered by [AI HR automation](/products/ai-hr-recruitment/ai-hr-automation).',
      ],
      points: [
        { title: 'Asked Promptly', description: 'Feedback requested soon after the interview.' },
        { title: 'One Reminder', description: 'Then the coordinator is told.' },
        { title: 'Manager Notified', description: 'When every interviewer has replied.' },
        { title: 'Next Round', description: 'Scheduled only after a person approves.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: An Engineering Consultancy Hiring Across Two Time Zones',
      accentWords: 3,
      paragraphs: [
        'This is an illustration, not a client case. A 60-person engineering consultancy with offices in Manchester and Boston hires a steady flow of engineers. Each role has a first interview with one engineer and a second-round panel of three, often split across the two offices. The company uses Microsoft 365 and an applicant tracking system whose self-scheduling handles single interviews but not panels. One coordinator spends much of the week on email.',
        'The first round stays on the hiring system’s own self-scheduling, with the booking window adjusted. For the panel, the workflow starts when the hiring manager moves a candidate to round two. It reads free and busy time for the panel pool, offers the candidate times when all three required interviewers are free, shown in the candidate’s own time zone, and asks about adjustments. Bookings create a Teams meeting and update the candidate record. Reminders go by email, with a reschedule link. Interviewers get a brief the day before and a feedback request afterwards. Anything the workflow cannot fit goes to the coordinator. Before launch, the team writes a short note on what AI may and may not do in hiring, with help from our [AI strategy and advisory](/services/ai-strategy-advisory) work.',
      ],
      points: [
        { title: 'Built-In First', description: 'Single interviews stay on the hiring system’s own tool.' },
        { title: 'Panels Automated', description: 'All three required interviewers free, or the coordinator is told.' },
        { title: 'Two Time Zones', description: 'Each side sees its own time, written out.' },
        { title: 'Feedback Chased', description: 'The hiring manager knows when the round is complete.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who Interview Scheduling Automation Suits',
    items: [
      { title: 'In-House Recruiting Teams', description: 'Coordinators arranging many interviews across open roles.' },
      { title: 'Recruitment Agencies', description: 'Consultants booking interviews between candidates and client panels.' },
      { title: 'Volume Hiring', description: 'Many first-round interviews in a short period, booked by link, chat or text where candidates opt in.' },
      { title: 'Panel-Heavy Hiring', description: 'Technical and leadership roles with several interviewers per round.' },
      { title: 'Distributed Teams', description: 'Interviewers and candidates in different time zones.' },
      { title: 'Small Businesses', description: 'Managers who interview themselves and have no coordinator.' },
    ],
  },

  integrations: {
    eyebrow: 'Tools',
    heading: 'Where the Scheduling Workflow Runs',
    paragraphs: [
      'We connect your hiring system, calendars and messaging with [Make](/platforms/make-automation-services), [Zapier](/platforms/zapier-automation-services) or [n8n](/platforms/n8n-automation-services), and use an AI model from OpenAI, Anthropic or Google only for reading replies and drafting text. Calendar connections use Microsoft Graph or the Google Calendar API, with the narrowest permission that works. Video links can be created with the booking: Microsoft Graph creates a Teams meeting when an event is set as an online meeting, and Google’s Calendar API can attach a Meet conference to a new event.',
      'Each connection depends on your hiring system and calendar offering an API or integration, which is confirmed during discovery. If your hiring system already schedules some interviews well, we keep using it.',
    ],
    groups: [
      { label: 'Workflow Platforms', items: ['Make', 'Zapier', 'n8n', 'Power Automate'] },
      { label: 'Calendars', items: ['Microsoft 365 Outlook', 'Google Calendar'] },
      { label: 'Booking Tools', items: ['Calendly', 'Microsoft Bookings', 'Google appointment schedules'] },
      { label: 'Hiring Systems', items: ['Applicant tracking systems with an API', 'Airtable', 'Spreadsheets'] },
      { label: 'Video', items: ['Microsoft Teams', 'Google Meet', 'Zoom where supported'] },
      { label: 'Messages', items: ['Outlook', 'Gmail', 'Slack', 'Text messages by opt-in'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for Interview Scheduling',
    intro: 'We automate the logistics and leave every decision about a candidate to your team.',
    items: [
      { title: 'Built-In Tools First', description: 'We use what your hiring system already does well and build only around the gaps.' },
      { title: 'Panels That Work', description: 'Every required interviewer free, or a person is told.' },
      { title: 'Adjustments Routed', description: 'Every booking asks, and every answer goes to a person.' },
      { title: 'Yours to Keep', description: 'Built in your accounts; you own the workflows and documentation.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Set Up Interview Scheduling',
    intro:
      'It starts with a [free automation audit](/free-automation-audit) of how one interview gets arranged today, from the decision to interview to feedback in the hiring system. The project then follows the six steps of our [AI process automation services](/services/ai-automation), and you approve the design before anything is built.',
    steps: [
      { title: 'Discovery', description: 'Your hiring system, calendars, panel rules, booking tools and where time is lost.' },
      { title: 'Strategy and Mapping', description: 'Rounds, required interviewers, time rules, messages and escalation agreed in writing.' },
      { title: 'Development', description: 'The workflow built in your accounts with approved templates.' },
      { title: 'Testing', description: 'Bookings, panels, time zones, reschedules and no replies tested with sample candidates.' },
      { title: 'Deployment', description: 'Live on one role or team first, with the coordinator watching early runs.' },
      { title: 'Monitoring and Improvement', description: 'Time to schedule, unfilled requests and feedback delays reviewed against how things ran before. Scope and terms are agreed per project.' },
    ],
    note: 'Bring one recent panel interview, the emails it took to arrange, and your current booking settings to the audit.',
  },

  cta: {
    bandHeading: 'From decision to interview, faster',
    heading: 'Get Candidates From Shortlist to Interview Without the Email Chains',
    description:
      'Book a free automation audit. We will look at what your hiring system and calendar already do, show where interviews stall, and scope a workflow for the gaps.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Interview Scheduling Software: Common Questions',
  faqSideText: 'Not sure whether your hiring system can already do this? Bring your settings to a free audit and we will check.',
  faqs: [
    {
      question: 'What is AI interview scheduling software?',
      answer:
        'Software that arranges interviews: it reads interviewer availability, offers the candidate times, books the slot with a video link, sends reminders and handles changes. Most of it is calendar rules; AI mainly reads written replies and drafts messages.',
    },
    {
      question: 'Can AI schedule interviews on its own?',
      answer:
        'It can book interviews within rules you set, such as working hours, notice and who must attend. It should not decide who is interviewed or who moves forward. In our workflows a person makes those decisions and handles anything the rules cannot fit.',
    },
    {
      question: 'Do we need separate software if our ATS already schedules interviews?',
      answer:
        'Often not. Many applicant tracking systems handle self-scheduling for single interviews. Separate tools or a workflow help where the built-in feature stops: panels, booking windows, adjustments, custom reminders and feedback chasing.',
    },
    {
      question: 'How does candidate self-scheduling work?',
      answer:
        'The candidate receives a link and picks one of the open times, which are worked out from interviewer calendars, working hours and notice rules. Good self-scheduling shows times in the candidate’s own time zone and makes rescheduling as easy as booking.',
    },
    {
      question: 'How do you schedule a panel interview?',
      answer:
        'Mark which interviewers are required and which are optional, then offer only times when every required person is free. If nobody fits within the window, a coordinator should be told rather than the system booking without someone.',
    },
    {
      question: 'How do you handle different time zones?',
      answer:
        'Store each interview with a named time zone, show the candidate the time in their own zone with the zone written out, and generate reminders from the calendar event so clock changes do not shift them.',
    },
    {
      question: 'How can we reduce interview no-shows?',
      answer:
        'Keep the gap between invitation and interview short, explain what the interview involves, put a reschedule link in every message and send reminders. We send reminders by email and use text messages only where the candidate opts in.',
    },
    {
      question: 'Can we send interview reminders by text message?',
      answer:
        'Yes, where the candidate has opted in and your tools support it. Calendly requires invitees to opt in before sending texts, and Microsoft Bookings supports only some countries. The rules differ by country, so confirm them with your advisers.',
    },
    {
      question: 'How are adjustment requests handled?',
      answer:
        'Every booking message asks whether the candidate needs anything to take part. Each answer goes to a named person to arrange, such as extra time, a different format or an accessible room. Nothing about it is automated beyond the question.',
    },
    {
      question: 'Does the workflow read our interviewers’ calendars?',
      answer:
        'It reads free and busy time, using the narrowest calendar permission that works. Google’s free/busy lookup returns only busy periods, and Microsoft’s returns free and busy status, with each person controlling whether any meeting details are shared.',
    },
    {
      question: 'Is interview scheduling covered by AI hiring laws?',
      answer:
        'The main rules target tools that filter, evaluate or substantially assist decisions about candidates. A tool that only arranges times sits outside those descriptions, but one that also scores or drops candidates may not. This is not legal advice.',
    },
    {
      question: 'Which applicant tracking systems does this work with?',
      answer:
        'Any hiring system that offers an API, or an integration through Make, Zapier or n8n, which is checked during discovery. Where your system’s own scheduling already works well, such as self-scheduling for single interviews, we keep using it.',
    },
    {
      question: 'How much does interview scheduling automation cost?',
      answer:
        'It depends on the number of rounds, systems and rules involved, and is agreed per project after the free audit. The workflows run in your own accounts, so platform and AI usage costs are paid directly to those providers.',
    },
    {
      question: 'Does this replace our recruiting coordinator?',
      answer:
        'No. It removes the repetitive back-and-forth so coordinators spend their time on candidates, hiring managers, adjustments and the schedules that need judgment.',
    },
  ],
};
