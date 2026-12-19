// content/products/industry-specific-ai-automation/ai-education-automation.ts
// Copy + SEO for /products/industry-specific-ai-automation/ai-education-automation.
// Rewritten 9 December 2026. Package: content/seo-content/products-ai-education-automation-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Angle: the ADMINISTRATIVE side of schools, colleges, universities and training providers: the student record
//   (SIS/MIS), the admissions CRM, the messages and forms around them, and the connections we build between them,
//   traced through one applicant from first enquiry to first day. There is no /industries education page, so this
//   page carries the sector rules (FERPA, COPPA, ADA Title II, FCC school calls, UK DfE guidance, EU AI Act,
//   student visa admin).
// - Do NOT target or claim teaching, grading, proctoring, assessment, tutoring or learning-content tools.
// - Automation does NOT make admissions decisions, rank or score applicants, decide scholarships or aid, confirm
//   registrations, issue Form I-20s or assign CAS, decide anything about a specific child, or judge the content of
//   documents (completeness only). Staff decide.
// - Privacy phrasing (do not change): "We design with privacy in mind; formal compliance with FERPA and similar
//   student-privacy rules is a shared responsibility that depends on your specific setup and is confirmed for
//   your project." No "FERPA-compliant" or other certification claims.
// - SIS, MIS, LMS, CRMs and admissions portals connect only "where the system offers an API or integration,
//   confirmed during discovery". Vendors are named only with facts from their own pages; none is a partner.
// - Vendor facts (Infinite Campus, Ellucian Ethos and the Anthology SIS acquisition, Workday Student, Arbor,
//   Bromcom, Wonde, Slate web services and AI policy, Salesforce Agentforce Education, Common App platform tiers,
//   OneRoster 1.2, Ed-Fi, Google Workspace for Education Gemini, Microsoft Copilot Chat for students, PowerSchool's
//   January 2025 notice to the Idaho Attorney General) and rules (34 CFR 99.31, 99.33, 99.37; COPPA amended rule
//   of 22 April 2025 and FTC FAQ; 28 CFR 35.200 and the April 2026 interim final rule; FCC 16-88; DfE generative AI
//   guidance and edtech procurement guidance; EU AI Act Annex III, Art. 6, 50 and timeline; 8 CFR 214.3; Home Office
//   sponsorship duties; Page & Gehlbach 2017; Bird et al. 2021) were opened on 9 December 2026 and are listed in the
//   package's 06 file and in content/products/sources.ts. CFR text is the govinfo annual edition (ecfr.gov could not
//   be opened). Not used because the primary page could not be opened: PowerSchool APIs and PowerBuddy, California
//   SOPIPA, ICO Children's code, ED July 2025 AI letter, SPPO online services guidance, Castleman & Page 2015
//   effect sizes. Re-check vendor rows and the ADA Title II dates before 1 March 2027.
// - No statistics, prices, testimonials, client names or guarantees about Clickmasters. The worked example is
//   labelled as an illustration. Monitoring after launch: "scope and terms are agreed per project". The client
//   owns automations, accounts and documentation and pays platform and AI usage costs directly.
//
// Keyword ownership: this page owns "AI education automation" and the admin terms in
// `aiEducationAutomationKeywords`. Chatbot and CRM product terms belong to their own product pages.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. howItWorks/benefits/whyUs intros and every point or item description are plain text.
// Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_EDUCATION_AUTOMATION_PATH = '/products/industry-specific-ai-automation/ai-education-automation';

export const aiEducationAutomationSeo: HubSeo = {
  name: 'AI Education Automation',
  path: AI_EDUCATION_AUTOMATION_PATH,
  title: 'AI Education Automation for Admin Teams | Clickmasters',
  description:
    'AI education automation for schools, colleges and training providers: enquiries, admissions admin, document chasing, parent messages, staff deciding.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'Industry-Specific AI Automation', path: '/products/industry-specific-ai-automation' },
    { name: 'AI Education Automation', path: AI_EDUCATION_AUTOMATION_PATH },
  ],
};

export const aiEducationAutomationKeywords = [
  'AI education automation',
  'AI admissions automation',
  'admissions automation',
  'enrollment automation',
  'school administration automation',
  'school admin automation',
  'AI in education administration',
  'student enquiry chatbot',
  'admissions chatbot',
  'education CRM automation',
  'parent communication automation',
  'open day booking automation',
  'application document collection',
  'SIS integration',
  'training provider automation',
];

// Contextual internal links used in the copy below (all indexable; checked 9 Dec 2026).
export const internalLinks = [
  { anchor: 'industry-specific automation', href: '/products/industry-specific-ai-automation', section: 'What Is AI Education Automation?' },
  { anchor: 'AI workflow automation software', href: '/products/ai-workflow-business-process-automation/ai-workflow-automation-software', section: 'Three Layers of Education Office Software' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Three Layers of Education Office Software' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Three Layers of Education Office Software' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Three Layers of Education Office Software' },
  { anchor: 'how n8n, Zapier and Make compare', href: '/blog/n8n-vs-zapier-vs-make', section: 'Three Layers of Education Office Software' },
  { anchor: 'CRM automation', href: '/solutions/crm-automation', section: 'What We Automate in the Education Office' },
  { anchor: 'appointment booking automation', href: '/solutions/appointment-booking-automation', section: 'What We Automate in the Education Office' },
  { anchor: 'reporting automation', href: '/solutions/reporting-automation', section: 'What We Automate in the Education Office' },
  { anchor: 'AI knowledge assistants', href: '/services/ai-knowledge-assistants', section: 'Where AI Helps and Where Staff Decide' },
  { anchor: 'AI HR automation', href: '/products/ai-hr-recruitment/ai-hr-automation', section: 'Where AI Helps and Where Staff Decide' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'SIS Integration: What Each System Opens Up' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'SIS Integration: What Each System Opens Up' },
  { anchor: 'AI CRM software', href: '/products/ai-sales-crm/ai-crm-software', section: 'SIS Integration: What Each System Opens Up' },
  { anchor: 'AI chatbots', href: '/services/ai-chatbots', section: 'Admissions Chatbots That Answer Only From What You Publish' },
  { anchor: 'AI chatbot software', href: '/products/ai-customer-support/ai-chatbot-software', section: 'Admissions Chatbots That Answer Only From What You Publish' },
  { anchor: 'AI voice agents', href: '/services/ai-voice-agents', section: 'Admissions Chatbots That Answer Only From What You Publish' },
  { anchor: 'AI document processing software', href: '/products/ai-document-data-intelligence/ai-document-processing-software', section: 'Enrollment Follow-Up, Documents and Summer Melt' },
  { anchor: 'AI-powered business software', href: '/products/general-ai-automation/ai-powered-business-software', section: 'Student Data Rules That Shape the Build' },
  { anchor: 'AI process optimization', href: '/products/general-ai-automation/ai-process-optimization', section: 'How an Education Automation Project Runs' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How an Education Automation Project Runs' },
] as const;

export const aiEducationAutomation: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 4 },

  hero: {
    badge: 'AI Education Automation',
    heading: 'AI Education Automation for Admissions and School Offices',
    accentWords: 2,
    subheading:
      'Admissions teams, registrars and school offices answer the same questions, chase the same forms and retype the same details every week. Clickmasters builds AI education automation inside the systems you already run, so every enquiry is logged and answered, missing documents are chased, visits are booked and families hear back on time. Staff make every decision about a student.',
    primaryCta: { text: 'Book a Free Education Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-education-automation/og.webp',
    imageAlt:
      'AI education automation by Clickmasters: one applicant moving from enquiry to visit, application, document check, decision and enrollment, with staff deciding at each step',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Enquiries', 'Visit and open day booking', 'Application documents', 'Enrollment follow-up', 'Parent messages', 'Course registration admin', 'Reports'],
  },

  intro: {
    eyebrow: 'What It Is',
    heading: 'What Is AI Education Automation?',
    paragraphs: [
      'AI education automation is the set of rules, workflows and AI assistants that run the office side of a school, college or training provider. It logs and answers enquiries, books visits, chases missing documents, sends reminders, updates records and builds reports. Rules handle the predictable steps. AI reads, sorts and drafts. Staff decide anything about a student.',
      'This page covers the software side for schools, colleges, universities and private training providers: what your student record system and admissions tools already do, how they connect, what we build between them, and one applicant traced from first enquiry to first day. It is one of our pages on [industry-specific automation](/products/industry-specific-ai-automation), and it also covers the student data rules that change how school and college automation is built.',
      'A note on words. We write enquiry and enrollment. In the US the first is usually inquiry, and in the UK the second is enrolment. A US school calls its record system an SIS; a UK school calls it an MIS. The work is the same. AI in education administration, done this way, takes the retyping and chasing off staff. It never takes decisions about admission, aid or a child’s welfare away from them.',
    ],
    problems: [
      'Questions about fees, deadlines and entry requirements arrive in the evening and at weekends, when nobody is in the office.',
      'Enquiries sit in a shared inbox, and some families never hear back.',
      'Applications stall on a missing transcript, reference or ID document, tracked in a spreadsheet.',
      'The admissions CRM, the record system and email each hold part of the picture, so staff retype details.',
      'Admitted students go quiet over the summer, and some never arrive.',
      'Enrollment numbers are pulled together by hand before every meeting.',
    ],
  },

  explainer: {
    eyebrow: 'Your Stack',
    heading: 'Three Layers of Education Office Software, and Where the Gaps Are',
    paragraphs: [
      'Most schools and colleges run on three layers. The first is the record: a student information system such as Infinite Campus, Ellucian Banner or Colleague, or Workday Student, or in UK schools an MIS such as Arbor or Bromcom. It holds students, courses, enrollments and contacts. The second layer is the tools that face families: an admissions CRM such as Slate, Salesforce or HubSpot, the website and its forms, application platforms such as the Common App, email, text messages and the phone.',
      'Standards help these layers talk. 1EdTech’s OneRoster exchanges roster information, course materials and grades between systems, and covers users, courses, enrollments, organizations and grades; version 1.2 is the most recent. The Ed-Fi Data Standard, now at version 6.1, aims to give systems a common language for moving data. Many school and college systems support one or both, which can make a connection simpler than a custom build.',
      'The third layer is the connections between the first two. That is where most of the admin lives. A website enquiry does not create a CRM record. A completed application does not start the document checklist. An offer accepted in the CRM does not start enrollment in the record system. People carry the details across by hand. This connecting layer is what we build, with [AI workflow automation software](/products/ai-workflow-business-process-automation/ai-workflow-automation-software) and platforms such as [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services). If you are choosing between them, here is [how n8n, Zapier and Make compare](/blog/n8n-vs-zapier-vs-make). n8n can be self-hosted, which some institutions prefer for student data.',
    ],
    points: [
      { title: 'Layer 1: The Record', description: 'SIS or MIS: students, courses, enrollments and contacts.' },
      { title: 'Layer 2: The Front Door', description: 'Admissions CRM, website forms, application platforms, email, text and phone.' },
      { title: 'Layer 3: The Connections', description: 'Workflows that carry details between the front door and the record.' },
      { title: 'Use What You Pay For', description: 'Built-in CRM workflows and AI features are set up first; we build only what they cannot do.' },
      { title: 'You Own the Result', description: 'Automations, accounts and documentation belong to your institution.' },
    ],
  },

  features: {
    eyebrow: 'What We Automate',
    heading: 'What We Automate in the Education Office',
    intro:
      'Each area is a building block, scoped per institution. Most offices start with enquiries, because that is where good [CRM automation](/solutions/crm-automation) and [appointment booking automation](/solutions/appointment-booking-automation) help first. The rest follows the applicant: documents, follow-up, enrollment, messages and the numbers leadership asks for, built with our [reporting automation](/solutions/reporting-automation) work. This is school administration automation. Teaching and learning stay with teachers.',
    items: [
      { title: 'Admissions Automation', description: 'Every enquiry is logged once in the CRM, with the source, program and questions recorded, and routed to the right person.' },
      { title: 'Student Enquiry Chatbot', description: 'Answers on your website from published, approved content only, with a clear hand-off to staff.' },
      { title: 'Open Day Booking Automation', description: 'Visits, open days, tours and advising calls offered, booked, confirmed and reminded, with no-shows followed up.' },
      { title: 'Application Document Collection', description: 'Required documents tracked per applicant, with polite reminders until the file is complete. Content is checked by staff.' },
      { title: 'Enrollment Automation', description: 'Deposit, forms, ID checks and orientation steps tracked after an offer, with reminders and alerts when a student goes quiet.' },
      { title: 'Parent Communication Automation', description: 'Term dates, events, forms and reminders sent from approved templates, with replies routed to the office.' },
      { title: 'Education CRM Automation', description: 'Records, stages and tasks kept current, so the CRM matches what has really happened.' },
      { title: 'Reports on Schedule', description: 'Enquiry, application and enrollment numbers built on a schedule, checked by a person before they are shared.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Applicant, From First Enquiry to First Day',
    intro:
      'This is how a single applicant moves through connected AI education automation. The triggers, rules and approval points are mapped with your team and approved before anything is built.',
    steps: [
      { title: 'Enquiry', description: 'A question arrives by website chat, form, email or phone. A CRM record is created or matched, the source is recorded, and a reply goes out from approved content.' },
      { title: 'Visit', description: 'The family or student is invited to an open day, tour or advising call. Booking, confirmation, reminders and no-show follow-up run on their own.' },
      { title: 'Application', description: 'When an application arrives from your form or an application platform, the checklist starts. Missing documents are chased with polite reminders.' },
      { title: 'Review and Decision', description: 'Complete files go to a review queue. Staff read them and record every decision. The automation never scores or ranks anyone.' },
      { title: 'Offer and Acceptance', description: 'Once staff record a decision, the approved letter template is sent. Acceptance starts the enrollment checklist.' },
      { title: 'Enrollment', description: 'Forms, deposits, ID checks and orientation steps are tracked, with reminders. A student who goes quiet is flagged to a person.' },
      { title: 'First Day', description: 'The student record is created or updated in your SIS or MIS, where it offers an API, and welcome messages go out from approved templates.' },
    ],
  },

  benefits: {
    eyebrow: 'Benefits',
    heading: 'What Changes for Admissions, Registrars and School Offices',
    intro: 'Routine admin moves into the background, so staff spend their time on the students and families who need a person.',
    items: [
      { title: 'No Enquiry Lost', description: 'Every enquiry is logged and answered, whoever is busy when it arrives.' },
      { title: 'Complete Files', description: 'Application files reach reviewers complete, with less chasing by hand.' },
      { title: 'Fewer Quiet Admits', description: 'Admitted students get timely reminders, and those who go quiet are flagged.' },
      { title: 'Typed Once', description: 'Details entered at enquiry flow into the CRM and the record system.' },
      { title: 'Numbers on Time', description: 'Leadership sees enquiry and enrollment numbers without a manual report.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and Staff',
    heading: 'Where AI Helps and Where Staff Decide',
    paragraphs: [
      'AI is useful in an education office where it reads, sorts and drafts. It can answer a fees question from your published pages, sort an email by program and stage, summarise a long message for the admissions officer, draft a reply for a person to check, or tell staff which documents are still missing from a file. [AI knowledge assistants](/services/ai-knowledge-assistants) can answer staff questions such as “what is our late enrollment process?” from your own policies, with the source shown. Staff admin, such as onboarding new teachers, is covered on our page on [AI HR automation](/products/ai-hr-recruitment/ai-hr-automation).',
      'AI does not decide who is admitted, who gets a scholarship or aid, which course a student is placed on, or anything about a specific child. We do not build tools that score, rank or shortlist applicants. Even the vendors agree on the line: Slate’s published AI policy says “AI assists; it does not make institutional decisions.” In the EU, the AI Act treats AI systems used to determine access or admission to education as high-risk, from 2 December 2027. It also says a system that only performs a narrow procedural or preparatory task, without materially influencing the decision, is not high-risk. Our workflows stay on that side of the line: they log, remind, check completeness and draft, and people decide.',
    ],
    aiDoes: [
      'Answers enquiries from published, approved content',
      'Logs enquiries and routes them to the right person',
      'Books visits and follows up no-shows',
      'Tracks missing documents and sends reminders',
      'Drafts replies and messages for staff to check',
      'Builds enquiry and enrollment reports',
    ],
    peopleDo: [
      'Make every admissions decision',
      'Decide scholarships, aid and placement',
      'Handle anything about a specific child',
      'Issue visa documents such as Form I-20 or CAS',
      'Approve templates and sensitive messages',
    ],
  },

  spotlight: {
    eyebrow: 'SIS Integration',
    heading: 'SIS Integration: What Each System Opens Up',
    paragraphs: [
      'SIS integration is where most education automation succeeds or fails, so we read the vendor’s own documentation before we plan anything. Systems open up in very different ways. Infinite Campus offers built-in API setup, ad hoc reporting and a data extract utility, and says its OneRoster API lets a third-party system pull data if it has been given the correct credentials; integrations beyond its built-in tools are quoted as fee-for-service work. Ellucian’s Ethos platform, included with Banner, Colleague and Ellucian CRM, provides APIs and integration tools, and Ellucian says a Banner or Colleague system not yet connected to Ethos needs implementation services first. Ellucian also completed its purchase of Anthology’s SIS and ERP business at the end of 2025. Workday Student points to its connectors catalog and its REST and SOAP service directories.',
      'UK school systems put the school in control. Arbor says schools must contact an app’s company before any integration can take place, then approve the app themselves, and rejecting it immediately stops it accessing the school’s data. Bromcom runs REST APIs through a partner portal where the school grants or revokes access, and says no APIs are enabled by default for a new third-party account. Wonde connects many school systems to apps, and contacts each school to approve access first. On the admissions side, Slate lets institutions build their own integrations using scheduled web services, batched file transfers or its API, with a limit of 300 web service requests per database in any five minutes. The Common App delivers application data by automated SFTP to members on its Standard tier, while members on its Essential tier process applications manually.',
      'So every connection is confirmed during discovery, against your system, your licence and your permissions. Where a system offers an API or integration, confirmed during discovery, we connect to it. Where it does not, the fallbacks are scheduled exports, a sync service you already use, or a clear task for a person. Our [data and integration](/services/data-and-integration) work and [AI integration services](/products/general-ai-automation/ai-integration-services) cover the custom connections in between. If your admissions CRM itself needs work, our page on [AI CRM software](/products/ai-sales-crm/ai-crm-software) covers adding AI to the CRM you use.',
    ],
    points: [
      { title: 'Read the Docs First', description: 'Each connection is planned from the vendor’s own documentation and your licence.' },
      { title: 'School-Approved Access', description: 'Apps and keys are approved by your institution and documented at handover.' },
      { title: 'Limits Respected', description: 'Request limits and sync schedules are built into every workflow.' },
      { title: 'Honest About Gaps', description: 'If a connection is not practical, the step stays with a person.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Enquiries',
      heading: 'Admissions Chatbots That Answer Only From What You Publish',
      accentWords: 4,
      paragraphs: [
        'An admissions chatbot is only as good as the content behind it. A wrong deadline or an old fee is worse than no answer. So a student enquiry chatbot we build answers only from content your team has published and approved: program pages, entry requirements, key dates and fees. When that content changes, the source changes, and the chatbot changes with it. When a question is about a personal situation, such as a visa, a disability, a family circumstance or a complaint, it collects contact details and hands the conversation to staff with the history attached. Our pages on [AI chatbot development](/services/ai-chatbots) and [AI chatbot software](/products/ai-customer-support/ai-chatbot-software) explain the build, and [AI voice agents](/services/ai-voice-agents) can do the same for phone calls.',
        'Two rules shape the design. First, the chatbot says it is automated. Under Article 50 of the EU AI Act, people must be told they are interacting with an AI system, at the latest at the time of the first interaction, and that has applied since 2 August 2026. We build the notice in everywhere. Second, it must be accessible. In the US, the Department of Justice’s rule for state and local governments requires web content and mobile apps, including those provided through contracts with vendors, to meet WCAG 2.1 Level AA. Public schools, community colleges and public universities are covered. An interim rule in April 2026 moved the compliance dates to 26 April 2027 for larger public entities and 26 April 2028 for smaller ones. So chat windows, forms and booking pages are built and tested to that standard.',
      ],
      points: [
        { title: 'Published Content Only', description: 'Answers come from pages your team has approved, never from guesswork.' },
        { title: 'Personal Questions to Staff', description: 'Visas, disabilities, family matters and complaints go to a person.' },
        { title: 'Disclosed as AI', description: 'The chatbot says it is automated from the first message.' },
        { title: 'Accessible by Design', description: 'Chat, forms and booking pages built to WCAG 2.1 AA.' },
      ],
    },
    {
      eyebrow: 'Enrollment',
      heading: 'Enrollment Follow-Up, Documents and Summer Melt',
      accentWords: 2,
      paragraphs: [
        'Application document collection is where admissions automation saves the most chasing. Each applicant gets a checklist built from the rules for their program. As documents arrive, they are filed to the right record and ticked off, and polite reminders go out for what is missing. The workflow checks that a document is there and readable. It does not judge what it says. That is for staff. Our page on [AI document processing software](/products/ai-document-data-intelligence/ai-document-processing-software) covers reading and filing incoming documents in more depth.',
        'The gap between offer and first day is the other weak point. Researchers call it summer melt: college-intending students who do not arrive. Research gives a careful picture of what reminders can do. A 2017 study in AERA Open found that admitted students at Georgia State University who received messages from an AI virtual assistant were 3.3 percentage points more likely to enroll on time, with much less burden on staff. But a 2021 study of large text campaigns about student aid forms, reaching over 800,000 students, found no impact on aid receipt or college enrollment, and its authors warn that nudges that work locally may be hard to scale. So we build enrollment automation as support for your team, not a replacement: timely reminders for each open step, and a flag to a person when a student goes quiet.',
        'Some steps never move to a workflow. In the US, only a designated school official of an SEVP-certified school may issue a Form I-20, and that designation cannot be delegated. In the UK, a Confirmation of Acceptance for Studies is assigned in the sponsor’s own system by its authorised users, and the Home Office says the sponsor is fully responsible for anyone who assigns a CAS on its behalf. Automation can gather and check the information for these steps. Authorised staff issue them.',
      ],
      points: [
        { title: 'Checklist per Applicant', description: 'Documents tracked against the rules for each program.' },
        { title: 'Completeness, Not Judgment', description: 'The workflow checks a document is there; staff assess it.' },
        { title: 'Quiet Students Flagged', description: 'Missed steps after an offer go to a person, not just another reminder.' },
        { title: 'No Visa Documents', description: 'Form I-20 and CAS stay with authorised staff.' },
      ],
    },
    {
      eyebrow: 'School Office',
      heading: 'School Admin Automation and Parent Communication',
      accentWords: 3,
      paragraphs: [
        'School admin automation takes the routine work off the school office: answering parent questions about term dates, uniforms and transport, chasing trip forms and permission slips, booking parents’ evenings and open days, and sending reminders. Every template is approved by the office, and anything about a specific child goes to a person. Most schools start with the task the office repeats most in a typical week.',
        'Parent communication automation has its own rules in the US. In 2016 the FCC ruled that schools may send automated calls and texts to parents’ mobile numbers without consent for emergencies, including weather closures, fire, health risks, threats and unexcused absences. Other messages need prior consent, and a parent who gives the school their number is treated as consenting to messages closely related to the school’s educational mission or official school activities. The FCC also encouraged schools to tell parents the full range of messages they might receive. So workflows keep emergency, school and other messages apart, and marketing to prospective families follows its own consent rules.',
      ],
      points: [
        { title: 'Approved Templates', description: 'The office signs off every routine message before it is used.' },
        { title: 'Child Matters to People', description: 'Anything about a specific child goes straight to staff.' },
        { title: 'Message Types Kept Apart', description: 'Emergency, school and other messages follow their own rules.' },
        { title: 'Bookings Handled', description: 'Parents’ evenings, open days and tours booked and reminded.' },
      ],
    },
    {
      eyebrow: 'Student Data',
      heading: 'Student Data Rules That Shape the Build',
      accentWords: 3,
      paragraphs: [
        'In the US, FERPA governs education records. A school may share them with a contractor as a “school official” only if the contractor performs a service the school would otherwise use employees for, is under the school’s direct control for the use and maintenance of the records, and uses them only for the purpose they were shared for. So each workflow receives only the fields it needs, runs under accounts the institution controls, and logs what it does. Directory information has its own rules: a school must give public notice and an opt-out before releasing it. For children under 13, the FTC’s amended COPPA Rule took effect on 23 June 2025, with compliance due by 22 April 2026, and the FTC’s guidance says a school can consent for a child only in the educational context and for the school’s benefit, not for any other commercial purpose.',
        'In the UK, the Department for Education recommends that personal data is not used in generative AI tools, and says schools and colleges must not let students’ original work be used to train generative AI models without permission. Its guidance on buying edtech, updated in November 2026, says schools are usually data controllers, that responsibilities should be set out in a contract or data processing agreement, that a data protection impact assessment is needed for likely high-risk processing, and that AI tools must allow monitoring and supervision by authorised staff. We work to those points: processing terms checked, AI kept away from personal data where it is not needed, and staff able to see what each workflow did.',
        'Many institutions already pay for AI inside their suite. Google says Workspace does not use customer data to train models without the customer’s permission, and Microsoft says Copilot Chat is available to students aged 13 and older. Vendor access matters too: in a January 2025 notice filed with Idaho’s Attorney General, PowerSchool said an incident between 19 and 28 December 2024 involved student and teacher data. Every new connection is another account with access, so we keep them few, narrow and documented. If you would rather add AI to systems staff already know, see our page on [AI-powered business software](/products/general-ai-automation/ai-powered-business-software). We design with privacy in mind; formal compliance with FERPA and similar student-privacy rules is a shared responsibility that depends on your specific setup and is confirmed for your project.',
      ],
      points: [
        { title: 'Only the Fields Needed', description: 'Each workflow sees the minimum data for its job.' },
        { title: 'Institution-Controlled Accounts', description: 'Workflows run under accounts you own, with logging.' },
        { title: 'Processing Terms Checked', description: 'Data terms reviewed for every platform and AI provider.' },
        { title: 'Few, Narrow Connections', description: 'Every connection is documented and can be switched off.' },
      ],
    },
    {
      eyebrow: 'Illustration',
      heading: 'Example: A 900-Pupil Independent School',
      accentWords: 3,
      paragraphs: [
        'This is an illustration of a typical project, not a client result. A 900-pupil independent day school uses an MIS for pupil records, a CRM for admissions, Microsoft 365 for email and a booking page for open mornings. Enquiries come by web form, email and phone. Each is logged by hand, some days later. Open morning bookings are confirmed manually, and no-shows are not followed up. Registration forms, reports from previous schools and deposits are chased one family at a time, and the head asks for admissions numbers every Monday.',
        'The project would run in three stages. First, every enquiry creates a CRM record with its source, gets an approved reply within minutes, and is offered an open morning or a tour, with reminders and no-show follow-up. Second, after registration, a checklist tracks each family’s forms, reports and deposit, with reminders and a flag to the registrar when a family goes quiet. The admissions decisions stay with the head and registrar. Third, once a place is accepted, the pupil record is created in the MIS through its partner API, after the school approves the app, and a Monday report goes to the head, checked by the registrar first.',
      ],
      points: [
        { title: 'Stage 1: Enquiries and Visits', description: 'Every enquiry logged, answered and offered a visit.' },
        { title: 'Stage 2: Registration Checklist', description: 'Forms, reports and deposits tracked, with quiet families flagged.' },
        { title: 'Stage 3: Records and Reports', description: 'Accepted places flow into the MIS, and a checked weekly report.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When AI Education Automation Is Not the Right Fit',
      accentWords: 3,
      paragraphs: [
        'Some requests we turn down, and it is better to say so up front. We do not build teaching tools, grading, proctoring, tutoring or learning content. We do not build systems that score, rank or shortlist applicants, decide aid or scholarships, or make any decision about a specific child. We do not issue visa documents or replace your SIS, MIS or admissions CRM.',
        'If your CRM already has enquiry workflows, booking or AI features that nobody has switched on, the better first step is to set those up, and the audit will tell you so. If you receive a handful of enquiries a week, a shared inbox and a good template may be enough. And if the office has not yet agreed how an enquiry should be handled from first contact to first day, automating it only makes the confusion faster.',
      ],
      points: [
        { title: 'No Teaching Tools', description: 'Grading, proctoring, tutoring and content stay outside this work.' },
        { title: 'No Decisions About Students', description: 'Admission, aid, placement and welfare stay with staff.' },
        { title: 'No Replacement Systems', description: 'Your SIS, MIS and CRM stay in place.' },
        { title: 'Built-In First', description: 'If your CRM can already do it, we set that up instead.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who AI Education Automation Is For',
    items: [
      { title: 'Admissions Teams', description: 'Offices answering the same questions and chasing the same documents every cycle.' },
      { title: 'Registrars', description: 'Teams handling enrollment checklists and course registration paperwork.' },
      { title: 'School Offices', description: 'Staff answering parent questions and chasing forms, bookings and permission slips.' },
      { title: 'Colleges and Universities', description: 'Institutions where enquiries, applications and enrollment cross several departments.' },
      { title: 'Private Training Providers', description: 'Training provider automation for course questions, bookings, joining instructions and reminders.' },
      { title: 'Independent Schools', description: 'Schools running their own admissions, registration and deposits.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Technologies and Integrations',
    paragraphs: [
      'We build on your existing stack. Your SIS or MIS, admissions CRM, application platform and learning systems are connected where each offers an API or integration, confirmed during discovery. Standards such as OneRoster and Ed-Fi are used where your systems support them, and UK school data can also flow through sync services such as Wonde, where the school has approved it. Where a system has no usable connection, the workflow hands that step to a person.',
      'AI models answer enquiries from approved content, sort messages and draft replies. Messages run through Outlook or Gmail for email, Twilio for SMS and calls, and Microsoft Teams or Slack for internal alerts. Salesforce’s education product, now called Agentforce Education, includes its own recruitment agent, and Slate has its own AI features under a published policy; where those do the job, we set them up rather than build around them.',
    ],
    groups: [
      { label: 'Student Records (Where an API Exists)', items: ['Infinite Campus', 'Ellucian Banner and Colleague', 'Workday Student', 'Arbor', 'Bromcom'] },
      { label: 'Admissions and CRM', items: ['Slate', 'Salesforce Agentforce Education', 'HubSpot', 'Common App data delivery'] },
      { label: 'Standards and Sync', items: ['OneRoster 1.2', 'Ed-Fi', 'Wonde', 'Scheduled exports'] },
      { label: 'Automation Platforms', items: ['Zapier', 'Make', 'n8n', 'Power Automate'] },
      { label: 'Communication', items: ['Outlook', 'Gmail', 'Twilio', 'Microsoft Teams', 'Slack'] },
      { label: 'AI Models', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini', 'Open-source models'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Schools and Colleges Work With Clickmasters',
    intro: 'We automate the systems your office already uses, with staff kept in charge of every decision about a student.',
    items: [
      { title: 'Built Around Your Record', description: 'Your SIS or MIS stays the record; we build the connections it lacks.' },
      { title: 'Staff Stay in Charge', description: 'Admission, aid, placement and child matters are always decided by a person.' },
      { title: 'Privacy in the Design', description: 'Minimum data, institution-held accounts and logging in every workflow.' },
      { title: 'You Own the Result', description: 'You own the automations, accounts and documentation, and pay platform and AI costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How an Education Automation Project Runs',
    intro:
      'Every project follows our six published steps, timed around your admissions cycle, and you approve the plan before we build. It starts with a [free automation audit](/free-automation-audit) of how enquiries, applications and enrollment move through your office today. Where a process has steps that add nothing, we suggest simplifying it first, which is the idea behind [AI process optimization](/products/general-ai-automation/ai-process-optimization).',
    steps: [
      { title: 'Discovery', description: 'We follow an applicant from enquiry to first day with your team, and confirm which systems offer an API on your licence.' },
      { title: 'Strategy and Mapping', description: 'We map triggers, hand-off rules, approval points and the record of truth for each detail.' },
      { title: 'Development', description: 'We build in your accounts, starting with one workflow, usually enquiries and visit booking.' },
      { title: 'Testing', description: 'We test with realistic cases: unusual questions, missing documents, changed dates and failed connections.' },
      { title: 'Deployment', description: 'The workflows go live in your environment, ideally outside your busiest weeks, with documentation and access handed over.' },
      { title: 'Monitoring and Improvement', description: 'Monitoring and improvement after launch is part of our process; scope and terms are agreed per project.' },
    ],
    note: 'The free audit looks at your current process and tools, with no obligation to proceed.',
  },

  cta: {
    bandHeading: 'Not sure which office task to automate first?',
    heading: 'Book a Free Education Automation Audit',
    description:
      'We look at how enquiries, visits, applications and enrollment move through your office today, show you where work waits or gets retyped, and tell you what to automate first and what your systems already do.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Education Automation: Common Questions',
  faqSideText: 'Not sure whether your SIS or CRM can connect, or already does what you need? Book a free audit and we will check with you.',
  faqs: [
    {
      question: 'What is AI education automation?',
      answer:
        'It is the set of rules, workflows and AI assistants that run the office side of a school, college or training provider: logging and answering enquiries, booking visits, chasing documents, sending reminders, updating records and building reports. Staff decide anything about a student.',
    },
    {
      question: 'How can schools use AI for admin work?',
      answer:
        'To answer routine parent and applicant questions from approved content, log and route enquiries, book open days and tours, chase forms and documents, send reminders and build reports. Most schools start with the task the office repeats most each week.',
    },
    {
      question: 'Should AI make admissions decisions?',
      answer:
        'No. We do not build tools that score, rank or shortlist applicants. AI logs, reminds, checks that documents are present and drafts messages. Staff read every file and make every decision, including aid, scholarships and placement.',
    },
    {
      question: 'Can a chatbot answer admissions questions?',
      answer:
        'Yes, from content your team has published and approved, such as program pages, entry requirements, dates and fees. It says it is automated, and hands personal questions, such as visas, disabilities or complaints, to staff with the conversation attached.',
    },
    {
      question: 'How do you stop a chatbot giving wrong deadlines or fees?',
      answer:
        'It answers only from your published pages, not from general knowledge. When a page changes, the source changes. If it cannot find an answer in approved content, it says so and passes the question to staff.',
    },
    {
      question: 'Can it chase missing application documents?',
      answer:
        'Yes. Each applicant gets a checklist built from the rules for their program, and polite reminders go out until the file is complete. The workflow checks that a document is there and readable; staff assess what it says.',
    },
    {
      question: 'Does it work with our SIS, MIS or admissions CRM?',
      answer:
        'Where your system offers an API or integration, confirmed during discovery. Systems differ: some need the school to approve each app, some need implementation services first, and some offer data exports only. If a connection is not practical, we tell you.',
    },
    {
      question: 'Is student data safe with AI automation?',
      answer:
        'Each workflow sees only the fields it needs, runs under accounts your institution controls and logs what it does, and AI provider data terms are checked in discovery. We design with privacy in mind; formal compliance with FERPA and similar student-privacy rules is a shared responsibility that depends on your specific setup and is confirmed for your project.',
    },
    {
      question: 'Can automation reduce summer melt?',
      answer:
        'It can help, with care. One study found that AI-assisted messages made admitted students more likely to enroll on time, but a much larger text campaign found no effect. So reminders support your team, and students who go quiet are flagged to a person.',
    },
    {
      question: 'Can we text parents automatically?',
      answer:
        'In the US, the FCC allows automated emergency messages to parents without consent. Other messages need consent, which usually covers messages closely related to the school’s mission when a parent has given their number. We keep message types apart so each follows its own rules.',
    },
    {
      question: 'Does AI education automation grade work or teach students?',
      answer:
        'No. It covers administration only: enquiries, admissions, enrollment, scheduling, parent messages and reports. We do not build grading, teaching, proctoring, tutoring or learning-content tools.',
    },
    {
      question: 'Does it work for private training providers?',
      answer:
        'Yes. Training providers often need course questions answered, bookings taken, joining instructions sent, payment confirmations recorded and attendance reminders issued. The same building blocks apply, scoped to the size of the business.',
    },
  ],
};
