// content/products/industry-specific-ai-automation/ai-healthcare-automation.ts
// Copy + SEO for /products/industry-specific-ai-automation/ai-healthcare-automation.
// Rewritten 10 December 2026. Package: content/seo-content/products-ai-healthcare-automation-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Primary keyword is now "AI healthcare automation" (it matches the URL); "medical practice automation" is a
//   secondary. Level: ONE practice's front office (calls, booking, reminders, waitlist, intake, eligibility checks,
//   the patient inbox, referral intake, recalls). The sector view, revenue cycle, prior authorisation, BAAs tool by
//   tool, tracking technologies, TCPA and state AI laws belong to /industries/ai-automation-for-healthcare; this page
//   keeps the BAA point to one short section and links there. Do NOT target "industry-specific AI solutions".
// - Administrative work only. The automation does not diagnose, advise or decide on care and does not answer
//   clinical questions; those go to staff and clinicians. Coverage decisions and claims stay with staff.
// - Compliance phrasing only: "we design with privacy in mind; formal compliance such as HIPAA is a shared
//   responsibility that depends on your setup, agreements and processes". Never "HIPAA-compliant" or any
//   certification claim.
// - Vendor facts are dated and sourced (Tebra, Jane, Accurx, Epic, HL7 FHIR, Zapier, Microsoft, OpenAI, Google
//   Cloud). CFR text comes from govinfo's 2024 annual edition. NOT stated (sources blocked or unverified on 10 Dec
//   2026): HHS FAQs on reminders and email, DCB0129/DCB0160, NHS ambient scribe guidance, the 1 Oct 2025 GP start
//   date, any state AI disclosure law, athenahealth or SimplePractice features. No vendor prices.
// - No statistics, percentages, no-show figures, time saved, testimonials, client names, guarantees. The worked
//   example is an illustration. Not legal or clinical advice.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_HEALTHCARE_AUTOMATION_PATH = '/products/industry-specific-ai-automation/ai-healthcare-automation';

export const aiHealthcareAutomationSeo: HubSeo = {
  name: 'AI Healthcare Automation',
  path: AI_HEALTHCARE_AUTOMATION_PATH,
  title: 'AI Healthcare Automation for Practices | Clickmasters',
  description:
    'AI healthcare automation for a medical practice front desk: calls, booking, reminders, intake, eligibility, the inbox and referrals, with staff deciding.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'Industry-Specific AI Automation', path: '/products/industry-specific-ai-automation' },
    { name: 'AI Healthcare Automation', path: AI_HEALTHCARE_AUTOMATION_PATH },
  ],
};

export const aiHealthcareAutomationKeywords = [
  'AI healthcare automation',
  'medical practice automation',
  'healthcare administrative automation',
  'clinic workflow automation',
  'patient intake automation',
  'appointment reminder automation',
  'medical front desk automation',
  'AI receptionist for medical practice',
  'patient message triage',
  'referral intake automation',
  'insurance eligibility checks',
  'waitlist automation',
  'online consultation tools for GP practices',
  'minimum necessary standard',
  'how to automate a medical practice front desk',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI solutions for specific industries', href: '/products/industry-specific-ai-automation', section: 'What Is AI Healthcare Automation?' },
  { anchor: 'healthcare sector overview', href: '/industries/ai-automation-for-healthcare', section: 'What Is AI Healthcare Automation?' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What We Automate at the Front Desk' },
  { anchor: 'intelligent business automation', href: '/products/general-ai-automation/intelligent-business-automation', section: 'Where Staff and Clinicians Decide' },
  { anchor: 'appointment booking automation', href: '/solutions/appointment-booking-automation', section: 'Booking, Reminders and the Waitlist' },
  { anchor: 'healthcare appointment no-show reduction', href: '/blog/healthcare-appointment-no-show-reduction', section: 'Booking, Reminders and the Waitlist' },
  { anchor: 'AI receptionist', href: '/products/ai-customer-support/ai-voice-agent', section: 'An AI Receptionist for a Medical Practice' },
  { anchor: 'AI voice agents', href: '/services/ai-voice-agents', section: 'An AI Receptionist for a Medical Practice' },
  { anchor: 'customer support automation', href: '/solutions/customer-support-automation', section: 'Patient Message Triage' },
  { anchor: 'AI chatbot software', href: '/products/ai-customer-support/ai-chatbot-software', section: 'Patient Message Triage' },
  { anchor: 'AI document processing software', href: '/products/ai-document-data-intelligence/ai-document-processing-software', section: 'Referral Intake Automation' },
  { anchor: 'patient referral tracking from receipt to closed loop', href: '/blog/patient-referral-management-automation', section: 'Referral Intake Automation' },
  { anchor: 'document automation', href: '/solutions/document-automation', section: 'Patient Intake Automation' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'Connecting to Your Practice Systems' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Patient Data, Vendors and the Minimum Necessary Standard' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'The Clinical Line' },
  { anchor: 'AI legal automation', href: '/products/industry-specific-ai-automation/ai-legal-automation', section: 'Example: A Four-Clinician Family Practice' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Automate Your First Front-Desk Task' },
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'How We Automate Your First Front-Desk Task' },
] as const;

export const aiHealthcareAutomation: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 4 },

  hero: {
    badge: 'AI Healthcare Automation',
    heading: 'AI Healthcare Automation for the Practice Front Desk',
    accentWords: 3,
    subheading:
      'Calls, booking, reminders, intake forms, eligibility checks, the patient inbox and referrals: the administrative work that fills a front desk’s day. This guide explains what your practice system already automates, where AI helps, where it must stop, and the workflows we build around it. Clinicians keep every clinical decision.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-healthcare-automation/og.webp',
    imageAlt:
      'AI healthcare automation explained by Clickmasters: booking, reminders, intake, the patient inbox and referrals automated at a medical practice front desk, with staff and clinicians deciding',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Calls answered', 'Booking and reminders', 'Waitlist filled', 'Intake complete', 'Inbox sorted', 'Referrals logged'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is AI Healthcare Automation?',
    paragraphs: [
      'AI healthcare automation, at the level of a single practice, means using workflows and AI to handle the front office: answering and routing calls, booking and reminding, filling cancelled slots, collecting intake forms, checking insurance eligibility, sorting the patient inbox and logging referrals. This is medical practice automation for administration, not for care. Clinicians make clinical decisions, and staff handle anything that needs judgment.',
      'Most practices already have more automation than they use. Practice management systems now include online booking, reminders, waitlists and some AI, and in the UK, GP practices have online consultation and self-booking tools. So healthcare administrative automation usually starts by switching on and tidying what the practice system already does, then building workflows only for the gaps between systems.',
      'This page is part of our [AI solutions for specific industries](/products/industry-specific-ai-automation) and covers one practice’s front office. Larger organisations, revenue cycle work, prior authorisation and the wider rules are covered in our [healthcare sector overview](/industries/ai-automation-for-healthcare).',
    ],
    problems: [
      'The phone rings while someone is checking a patient in.',
      'Cancelled slots stay empty because nobody had time to call the waitlist.',
      'Intake forms arrive incomplete on the morning of the visit.',
      'Eligibility is checked at the desk, with the patient waiting.',
      'The patient inbox mixes refill requests, admin questions and worrying symptoms.',
      'Referrals arrive by fax, email and portal, and get retyped.',
    ],
  },

  explainer: {
    eyebrow: 'Approvals',
    heading: 'How to Automate a Medical Practice Front Desk Safely',
    paragraphs: [
      'How to automate a medical practice front desk comes down to one rule: decide, task by task, what runs on its own, what is prepared for staff, and what only a person does. Vendors already build their products this way. Tebra’s documentation says online bookings are treated as requests until confirmed by office staff, and that its AI note feature lets the provider review and edit the draft. Its AI message tagging sorts incoming messages into tags, up to three per conversation, without replying to patients.',
      'We use the same split for every workflow we build. Routine, reversible actions, such as sending a reminder or a form, run automatically. Anything that changes the schedule, the record or the bill is prepared and then confirmed by staff, unless your rules say otherwise. Anything clinical goes to a clinician. The split is written down and approved by the practice manager before anything is built.',
    ],
    points: [
      { title: 'Runs on Its Own', description: 'Reminders, forms sent, acknowledgements, chasing missing items.' },
      { title: 'Prepared for Staff', description: 'Booking requests, eligibility results, referral details, draft replies.' },
      { title: 'Staff Decide', description: 'Schedule changes, record updates, anything unclear.' },
      { title: 'Clinicians Decide', description: 'Anything about symptoms, results, medication or care.' },
      { title: 'Written Down', description: 'The split approved by the practice before building.' },
    ],
  },

  features: {
    eyebrow: 'What We Automate',
    heading: 'What We Automate at the Front Desk',
    intro:
      'Our practice workflows are [AI workflow automation](/services/ai-workflow-automation) connected to your practice management system, phones and inbox. We use the system’s own features first. Most practices start with one or two of these.',
    items: [
      { title: 'Booking and Reminders', description: 'Online booking requests confirmed by staff, reminders with an easy way to reschedule.' },
      { title: 'Waitlist', description: 'Cancelled slots offered to waiting patients, with staff confirming.' },
      { title: 'Patient Intake', description: 'Forms sent ahead, missing items chased, completed forms filed.' },
      { title: 'Eligibility Checks', description: 'Run a few days ahead, with problems flagged to billing staff.' },
      { title: 'Calls and Overflow', description: 'Routine requests handled, urgent calls transferred at once.' },
      { title: 'Patient Inbox', description: 'Messages sorted by type, admin replies drafted, clinical ones routed.' },
      { title: 'Referral Intake', description: 'Referrals read, matched to the patient and queued for review.' },
      { title: 'Recalls', description: 'Patients due for follow-up contacted on the schedule clinicians set.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'A New Patient, From First Contact to First Visit',
    intro: 'One common path through the front office. Your own rules decide each step.',
    steps: [
      { title: 'Request Received', description: 'By phone, online booking or web form, logged in one place.' },
      { title: 'Slot Offered', description: 'From real availability in the practice system, for staff to confirm.' },
      { title: 'Booking Confirmed', description: 'Staff confirm; the patient gets a confirmation with a reschedule option.' },
      { title: 'Forms Sent', description: 'Intake and consent forms sent ahead, with reminders for missing items.' },
      { title: 'Eligibility Checked', description: 'A few days before the visit, with problems flagged to billing.' },
      { title: 'Reminder Sent', description: 'By the patient’s chosen channel; replies to move start a reschedule.' },
      { title: 'Chart Ready', description: 'Completed forms filed so the clinician sees them before the visit.' },
      { title: 'Follow-Up Set', description: 'Recall dates set by the clinician and tracked by the workflow.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'What Clinic Workflow Automation Gives the Practice',
    intro: 'The gain is time at the desk and fewer things slipping between systems, without changing how care is given.',
    items: [
      { title: 'Calls Answered', description: 'Routine requests handled, urgent ones transferred straight away.' },
      { title: 'Fewer Empty Slots', description: 'Cancellations offered to the waitlist quickly.' },
      { title: 'Complete Paperwork', description: 'Forms done before the visit, not in the waiting room.' },
      { title: 'Fewer Billing Surprises', description: 'Eligibility problems found days ahead.' },
      { title: 'A Sorted Inbox', description: 'Admin, refill and clinical messages separated for the right person.' },
      { title: 'Referrals Tracked', description: 'Every referral logged, matched and followed up.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'Where Staff and Clinicians Decide',
    paragraphs: [
      'Most front-office automation is rules: send this form, remind on this day, offer this slot. AI helps where language is involved: reading a patient’s message to sort it, drafting an administrative reply, reading a referral letter, or understanding a caller. Each of those outputs is either low-risk and reversible or reviewed by a person. The general method, rules first, AI for language and people for judgment, is set out on our [intelligent business automation](/products/general-ai-automation/intelligent-business-automation) page.',
      'Some things never go to automation in what we build: answering questions about symptoms, results or medication; deciding urgency beyond routing to a clinician; deciding coverage or billing disputes; or removing anyone from a list without a person checking.',
    ],
    aiDoes: [
      'Sorts patient messages by type',
      'Drafts administrative replies',
      'Reads referral letters into fields',
      'Understands routine phone requests',
      'Chases missing forms and documents',
      'Prepares eligibility results for staff',
    ],
    peopleDo: [
      'Confirm bookings and changes',
      'Answer anything clinical',
      'Decide urgency and priority',
      'Handle billing and coverage questions',
      'Check every referral match',
      'Approve message templates',
    ],
  },

  spotlight: {
    eyebrow: 'Phones',
    heading: 'An AI Receptionist for a Medical Practice',
    paragraphs: [
      'An AI receptionist for a medical practice answers calls when lines are busy or the practice is closed, and handles routine requests. Tebra’s documentation for its AI Voice Assistant is a useful reference for what such a tool should and should not do. It handles calls around the clock, when lines are busy or after hours, and can book, reschedule and cancel using real calendar availability. If a caller mentions an emergency or urgent situation, it immediately stops and transfers the call to the practice’s backup number, and its greeting directs medical emergencies to 911.',
      'The same page lists its limits. It cannot handle several requests on one call, such as a booking and a refill, cannot verify insurance coverage or benefits, cannot make outbound calls, and sends every escalation to a single backup line per location. And when a caller asks for a person, it first offers what it can help with, so a caller who wants a person immediately has to ask twice. Whether that suits your patients is a decision for the practice.',
      'Where your practice system has no voice assistant, or you need different rules, we build one with our [AI voice agents service](/services/ai-voice-agents), designed so that any mention of symptoms or urgency goes straight to a person. More on how voice agents work is on our [AI receptionist](/products/ai-customer-support/ai-voice-agent) page.',
    ],
    points: [
      { title: 'Routine Requests', description: 'Booking, rescheduling and cancelling from real availability.' },
      { title: 'Urgent Calls Transferred', description: 'Any mention of urgency goes to a person at once.' },
      { title: 'Asking for a Person', description: 'Decide whether callers should ask once or twice.' },
      { title: 'Known Limits', description: 'Insurance, billing and multiple requests go to staff.' },
      { title: 'After Hours', description: 'Messages taken and routine bookings made, urgent calls redirected.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Booking',
      heading: 'Booking, Reminders and the Waitlist',
      accentWords: 4,
      paragraphs: [
        'Appointment reminder automation is usually already in the practice system. Tebra, for example, sends reminders by email, text message and phone call, four days before the appointment by default, and asks patients to confirm; on some plans, patients can reschedule from the reminder up to 48 hours before by default. The work is in the settings: the right timing for each appointment type, wording staff are happy with, and a simple route to rebook rather than just cancel. Our guide to [healthcare appointment no-show reduction](/blog/healthcare-appointment-no-show-reduction) covers what happens after the reminder: capturing replies, confirming cancellations before a slot is released, and measuring attendance.',
        'Waitlist automation fills the gaps. Jane, for example, documents waitlist notifications that hold cancelled or moved appointment spots for matching waitlisted patients, give them a period of exclusive access, and leave staff a short buffer, 15 minutes when the appointment is less than 24 hours away, before notifications go out. Where your system lacks a waitlist, we build one around it: a cancellation triggers an offer to suitable patients in order, the first to accept is booked for staff to confirm, and the others are told the slot has gone. The same patterns are used in our [appointment booking automation](/solutions/appointment-booking-automation) work for other businesses.',
      ],
      points: [
        { title: 'Timing by Type', description: 'Reminders suited to each kind of appointment.' },
        { title: 'Rebook, Not Just Cancel', description: 'A reschedule link in every reminder.' },
        { title: 'Waitlist Offers', description: 'Cancelled slots offered in order, confirmed by staff.' },
        { title: 'Patient Preferences', description: 'Each patient contacted by the channel they chose.' },
      ],
    },
    {
      eyebrow: 'Intake',
      heading: 'Patient Intake Automation',
      accentWords: 3,
      paragraphs: [
        'Patient intake automation sends forms ahead of the visit, chases what is missing and files what comes back in the right place, so the clinician sees it before the patient arrives. The useful checks are simple: are required fields filled, is the insurance card image readable, is the consent form signed. Anything incomplete goes back to the patient with a specific request, and anything odd, such as a name that does not match the booking, goes to staff.',
        'Insurance eligibility checks belong here too. Tebra describes real-time eligibility checks that confirm a patient has valid coverage and recommends running them one to three days before the appointment. Run on a schedule, with problems flagged to billing staff, they turn a desk-side surprise into a phone call two days earlier. The checking itself stays with staff; automation only runs it and sorts the results. Reading and filing documents uses the same approach as our wider [document automation](/solutions/document-automation) work.',
      ],
      points: [
        { title: 'Forms Ahead', description: 'Sent when the booking is confirmed.' },
        { title: 'Specific Chasers', description: 'Patients told exactly what is missing.' },
        { title: 'Eligibility Days Ahead', description: 'Problems flagged to billing, not found at the desk.' },
        { title: 'Filed for the Clinician', description: 'Completed forms ready before the visit.' },
      ],
    },
    {
      eyebrow: 'The Inbox',
      heading: 'Patient Message Triage',
      accentWords: 3,
      paragraphs: [
        'Patient message triage here means sorting, not clinical triage. Messages are labelled as admin, appointment, refill, results or clinical, and sent to the right queue. Admin replies, such as opening hours or how to get a form, can be drafted by AI for staff to send. Anything that mentions symptoms, results or medication goes to a clinician’s queue, and certain words or phrases, agreed with your clinicians, raise it to the top. The workflow never answers a clinical question.',
        'In the UK, GP practices have a specific duty here. The standard GP contract requires practices to offer and promote an online consultation tool and to keep it available, along with the phone and the practice premises, throughout core hours, from 8.00am to 6.30pm on weekdays. Tools such as Accurx Patient Triage, which Accurx describes as its online consultation tool, ask patients to declare they have no red-flag symptoms before continuing, and some practices switch on AI-generated follow-up questions whose answers arrive in the practice inbox. Our work is usually what happens next: routing, admin replies and tracking. Online consultation tools for GP practices are clinical routes in themselves, so changes to them are agreed with the practice’s clinicians. The same inbox methods, without the clinical routes, are used in our [customer support automation](/solutions/customer-support-automation) work, and a web chat for admin questions can be built with [AI chatbot software](/products/ai-customer-support/ai-chatbot-software).',
      ],
      points: [
        { title: 'Sorted by Type', description: 'Admin, appointment, refill, results, clinical.' },
        { title: 'Admin Drafts', description: 'Written by AI, sent by staff.' },
        { title: 'Clinical to Clinicians', description: 'Never answered by automation.' },
        { title: 'Agreed Urgent Words', description: 'Raise a message to the top of the clinical queue.' },
      ],
    },
    {
      eyebrow: 'Referrals',
      heading: 'Referral Intake Automation',
      accentWords: 3,
      paragraphs: [
        'Referral intake automation is most useful for specialist practices receiving referrals by fax, email and portal. The workflow reads each referral into fields such as patient name, date of birth, referrer, reason and urgency marked by the referrer, matches it to an existing patient or prepares a new record, and puts it in a queue for staff to check. Nothing is matched or booked without a person confirming the patient is the right one.',
        'The workflow also tracks what happens next: whether the patient was contacted, booked and seen, and whether the referrer was told. Referrals that stall are flagged. The reading step uses the same methods as our [AI document processing software](/products/ai-document-data-intelligence/ai-document-processing-software), with unclear fields sent to a person. For the full lifecycle after intake, including statuses, owners, cancellations and updates to the referrer, see our guide to [patient referral tracking from receipt to closed loop](/blog/patient-referral-management-automation).',
      ],
      points: [
        { title: 'Every Format', description: 'Fax, email and portal referrals in one queue.' },
        { title: 'Read Into Fields', description: 'With the original document always attached.' },
        { title: 'Match Confirmed', description: 'A person checks the patient before anything is booked.' },
        { title: 'Stalls Flagged', description: 'Referrals not booked within your target are raised.' },
      ],
    },
    {
      eyebrow: 'Systems',
      heading: 'Connecting to Your Practice Systems',
      accentWords: 4,
      paragraphs: [
        'What can be automated depends on what your practice system lets other software do. Larger systems publish interfaces: Epic describes Epic on FHIR as a free resource for developers, and open.epic lists over 750 no-cost APIs and interfaces. Many systems for smaller practices offer fewer connections, and some none at all. In the UK, Accurx documents that its Self-Book feature books patients straight into EMIS, SystmOne or Vision.',
        'One technical detail matters for booking. The HL7 FHIR standard, which many health APIs use, warns that just because a time is indicated as available does not guarantee that an appointment can be made. So workflows that book through an API confirm the booking afterwards and tell staff if it failed. Every connection is confirmed during discovery, and complex ones are covered by our [AI integration services](/products/general-ai-automation/ai-integration-services).',
      ],
      points: [
        { title: 'Check the API First', description: 'What your system allows decides what can be built.' },
        { title: 'Built-In Features', description: 'Used before any custom connection.' },
        { title: 'Bookings Confirmed', description: 'An available slot is not a guaranteed booking.' },
        { title: 'No API?', description: 'Some steps stay manual, and we say so.' },
      ],
    },
    {
      eyebrow: 'Privacy',
      heading: 'Patient Data, Vendors and the Minimum Necessary Standard',
      accentWords: 6,
      paragraphs: [
        'Under HIPAA, a covered entity may share protected health information with a business associate that handles it on its behalf only with satisfactory assurance, usually a business associate agreement, that the information will be safeguarded. Not every automation tool will give one. Zapier says the use of protected health information under HIPAA is not supported on Zapier and that it cannot sign business associate agreements. Microsoft says its business associate agreement covers the Power Automate cloud service and is available by default to covered customers, while adding that using its services does not on its own achieve HIPAA compliance. OpenAI says the same of its API agreement. Our healthcare sector page goes through the position tool by tool. Where a hosted tool will not sign, [n8n](/platforms/n8n-automation-services) can run on servers the practice controls.',
        'The minimum necessary standard asks covered entities to make reasonable efforts to limit protected health information to the minimum needed for the purpose. In practice that means each workflow sees only the fields it needs, and internal alerts name a task rather than a condition. HIPAA also requires providers to accommodate reasonable requests to be contacted by other means or at other locations, so a patient’s channel preference is stored and respected. In the UK, health data is special category data under UK GDPR, processed for the provision of health or social care. We design with privacy in mind; formal compliance is a shared responsibility that depends on your setup, agreements and processes. This is not legal advice.',
      ],
      points: [
        { title: 'Agreements First', description: 'No patient data in a tool without the right agreement.' },
        { title: 'Fewest Fields', description: 'Each workflow sees only what it needs.' },
        { title: 'Channel Preferences', description: 'Stored and respected for every message.' },
        { title: 'Self-Hosting Option', description: 'Workflows run on servers the practice controls.' },
      ],
    },
    {
      eyebrow: 'Boundaries',
      heading: 'The Clinical Line',
      accentWords: 2,
      paragraphs: [
        'The line between admin and clinical software is also drawn in law. In the US, the Federal Food, Drug, and Cosmetic Act excludes from the definition of a medical device software intended for administrative support of a health care facility, naming examples such as appointment schedules, billing information and determination of health benefit eligibility. Software that triages symptoms or suggests clinical actions is assessed differently. And the HHS Section 1557 rule, as published in 2024, requires covered entities to make reasonable efforts to identify and reduce discrimination risks in patient care decision support tools, which it defines as tools used to support clinical decision-making.',
        'This is why every workflow we build stays on the administrative side. Sorting a message into a clinical queue is administration; deciding what the message means is not, and stays with a clinician. If your practice is considering clinical AI, such as an AI scribe or symptom checker, that is a different decision with its own vendors and rules, and a written AI policy is a good place to start. Our [AI strategy and advisory](/services/ai-strategy-advisory) work can help with that policy.',
      ],
      points: [
        { title: 'Admin Software', description: 'Scheduling, billing and eligibility tools sit outside the device definition.' },
        { title: 'Clinical Tools', description: 'Symptom triage and care suggestions are assessed differently.' },
        { title: 'We Stay Admin', description: 'Routing to a clinician, never deciding for one.' },
        { title: 'Policy First', description: 'A written AI policy before any clinical AI.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A Four-Clinician Family Practice',
      accentWords: 3,
      paragraphs: [
        'This is an illustration, not a client case. A family practice with four clinicians and three front-desk staff uses a practice management system with online booking, reminders and real-time eligibility checks, most of which are switched off or left at default settings. Calls pile up between eight and ten each morning, cancelled slots go unfilled, and the inbox mixes refill requests with admin questions.',
        'The first step is settings: reminders timed by appointment type with a reschedule link, online booking switched on for routine visits as requests staff confirm, and eligibility checks run two days ahead with problems listed for the billing lead. A workflow then offers cancelled slots to a waitlist, and the inbox is sorted into admin, refill and clinical queues, with admin replies drafted for staff. Patient data stays in tools covered by the right agreements. The practice reviews the call volume after two months before deciding whether to add an AI receptionist. A similar approach for professional offices is described on our [AI legal automation](/products/industry-specific-ai-automation/ai-legal-automation) page.',
      ],
      points: [
        { title: 'Settings First', description: 'Reminders, booking and eligibility configured.' },
        { title: 'Waitlist Built', description: 'Cancelled slots offered, confirmed by staff.' },
        { title: 'Inbox Sorted', description: 'Clinical messages routed to clinicians.' },
        { title: 'Phones Next', description: 'Decided after reviewing call volume.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who Medical Practice Automation Suits',
    items: [
      { title: 'Family and Primary Care', description: 'Busy front desks handling calls, booking and the inbox.' },
      { title: 'GP Practices', description: 'UK practices working with online consultation and self-booking tools.' },
      { title: 'Specialist Clinics', description: 'Practices that depend on referrals arriving in many formats.' },
      { title: 'Dental and Therapy Practices', description: 'Appointment-heavy practices with waitlists and recalls.' },
      { title: 'Multi-Site Groups', description: 'Several locations wanting one way of working.' },
      { title: 'Practice Managers', description: 'Leads who want fewer things slipping between systems.' },
    ],
  },

  integrations: {
    eyebrow: 'Tools',
    heading: 'Where the Practice Workflows Run',
    paragraphs: [
      'We connect your practice management system, phones, forms and inbox with workflow platforms that suit the data involved: self-hosted n8n or Power Automate where protected health information is handled, and other platforms only for workflows that carry none. AI models from OpenAI, Anthropic or Google are used only through accounts covered by the right agreements, for sorting and drafting that staff review.',
      'Each connection depends on your practice system offering an API or integration, confirmed during discovery. No specific EHR is promised as standard.',
    ],
    groups: [
      { label: 'Practice Systems', items: ['Practice management and EHR systems with an API', 'Patient portals', 'Online booking tools'] },
      { label: 'UK General Practice', items: ['Online consultation tools', 'Self-booking links', 'GP clinical systems via supported tools'] },
      { label: 'Workflow Platforms', items: ['n8n (self-hosted)', 'Power Automate', 'Make or Zapier for non-patient data'] },
      { label: 'AI Models', items: ['OpenAI', 'Anthropic Claude', 'Google Gemini'] },
      { label: 'Channels', items: ['Phone', 'Email', 'Text messages by preference', 'Web forms'] },
      { label: 'Documents', items: ['Fax-to-email', 'PDF referrals', 'Scanned forms'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for Practice Automation',
    intro: 'We automate front-office admin and keep every clinical and coverage decision with your people.',
    items: [
      { title: 'Practice System First', description: 'We switch on and tidy what your system already does before building.' },
      { title: 'Admin Only', description: 'Clinical messages are routed to clinicians, never answered.' },
      { title: 'Data in the Right Tools', description: 'Patient data only in tools covered by the right agreements.' },
      { title: 'Yours to Keep', description: 'Built in your accounts, with documentation you own.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Automate Your First Front-Desk Task',
    intro:
      'It starts with a [free automation audit](/free-automation-audit) of a typical day at your front desk and the settings in your practice system. The project then follows the six steps of our [AI process automation services](/services/ai-automation), and the practice manager approves the design before anything is built.',
    steps: [
      { title: 'Discovery', description: 'Your practice system, its settings, phones, inbox and vendor agreements.' },
      { title: 'Strategy and Mapping', description: 'What runs, what is prepared and what staff decide, agreed in writing.' },
      { title: 'Development', description: 'Built in your accounts, with patient data only in covered tools.' },
      { title: 'Testing', description: 'Test patients and past examples run through every path, including urgent ones.' },
      { title: 'Deployment', description: 'Live for one task or one site first, with staff watching early runs.' },
      { title: 'Monitoring and Improvement', description: 'Escalations and errors reviewed. Scope and terms are agreed per project.' },
    ],
    note: 'Bring a list of your practice system’s features you are not using and a week of anonymised inbox categories to the audit.',
  },

  cta: {
    bandHeading: 'A calmer front desk',
    heading: 'Give Your Front Desk Time Back',
    description:
      'Book a free automation audit. We will look at what your practice system already does, where the front office loses time, and which administrative tasks are safe to automate first.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Healthcare Automation: Common Questions',
  faqSideText: 'Not sure what your practice system can already do? Bring your settings to a free audit and we will go through them.',
  faqs: [
    {
      question: 'What is AI healthcare automation for a practice?',
      answer:
        'Workflows and AI that handle front-office administration: calls, booking, reminders, waitlists, intake forms, eligibility checks, the patient inbox and referrals. Clinicians keep every clinical decision and staff handle anything that needs judgment.',
    },
    {
      question: 'Does the automation give medical advice?',
      answer:
        'No. It sorts and routes. Any message about symptoms, results or medication goes to a clinician, and phone calls mentioning urgency are transferred to a person straight away.',
    },
    {
      question: 'Is it HIPAA-compliant?',
      answer:
        'We design with privacy in mind, but formal compliance is a shared responsibility that depends on your setup, agreements and processes. Patient data is kept only in tools covered by the right agreements, with each workflow seeing as little as possible.',
    },
    {
      question: 'Can you use Zapier for patient data?',
      answer:
        'No. Zapier says protected health information is not supported and that it cannot sign business associate agreements. We use self-hosted tools or services covered by an agreement for anything involving patient data.',
    },
    {
      question: 'What does an AI receptionist do?',
      answer:
        'It answers when lines are busy or the practice is closed, handles routine booking changes and takes messages. Anything urgent goes to a person at once. Insurance, billing and complex requests go to staff.',
    },
    {
      question: 'Do we need new practice software?',
      answer:
        'Usually not. Most practice systems already include booking, reminders and some AI. We start by configuring those and build only for the gaps between systems.',
    },
    {
      question: 'Which systems do you connect to?',
      answer:
        'Practice management and EHR systems that offer an API or integration, confirmed during discovery. Where a system has no way in, some steps stay manual and we say so.',
    },
    {
      question: 'How do you reduce no-shows?',
      answer:
        'Reminders timed for each appointment type with an easy reschedule link, and a waitlist that offers cancelled slots quickly. We do not promise figures; we help you measure your own before and after.',
    },
    {
      question: 'Can you automate insurance eligibility checks?',
      answer:
        'We can run them on a schedule through your system, a few days before visits, and flag problems to billing staff. Decisions about coverage stay with your team.',
    },
    {
      question: 'Do you work with UK GP practices?',
      answer:
        'Yes, around the online consultation and messaging tools practices already use, mainly on routing, admin replies and tracking. Clinical routes are agreed with the practice’s clinicians.',
    },
    {
      question: 'Can you automate referrals?',
      answer:
        'The intake, yes. Referrals are read into fields, matched to a patient for staff to confirm, and tracked until the patient is seen and the referrer told.',
    },
    {
      question: 'Where should a practice start?',
      answer:
        'Usually with settings: reminders, online booking requests and eligibility checks in the system you already have. Then one workflow, such as the waitlist or inbox sorting.',
    },
  ],
};
