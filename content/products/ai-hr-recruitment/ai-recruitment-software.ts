// content/products/ai-hr-recruitment/ai-recruitment-software.ts
// Copy + SEO for /products/ai-hr-recruitment/ai-recruitment-software.
// Rewritten 11 December 2026. Package: seo-content/products-ai-recruitment-software-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Focus is the hiring pipeline OUTSIDE screening and scheduling: the ATS and its built-in AI, job posts and
//   distribution (Indeed, LinkedIn, Google for Jobs), pay ranges in job ads, intake and duplicates, pipeline
//   stages, candidate communication and texting consent, application fraud, offers, right to work, candidate
//   records and retention. Owned elsewhere: the parent owns "AI HR and recruitment automation" and the
//   AI-in-hiring discrimination rules (NYC LL144, Illinois, California ADS, Colorado, EU AI Act Annex III);
//   ai-resume-screening-software owns screening; ai-interview-scheduling-software owns scheduling;
//   ai-employee-management-software owns everything after the signed offer.
// - Same policy as the parent: AI never scores, ranks, shortlists or rejects people. Built-in scoring features
//   are described neutrally and recommended off. People decide; AI drafts and does admin.
// - Vendor facts are dated and sourced. NOT stated (unverified on 11 Dec 2026): EU Pay Transparency Directive
//   article numbers and transposition date, Colorado and Massachusetts posting rules, TCPA, a Lever off switch,
//   the Gartner fake-applicant forecast. No prices, no statistics beyond the DOJ figures quoted.
// - No testimonials, client names or guarantees. Not legal advice. The worked example is an illustration.
// - Third-party facts were opened on 11 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_RECRUITMENT_SOFTWARE_PATH = '/products/ai-hr-recruitment/ai-recruitment-software';

export const aiRecruitmentSoftwareSeo: HubSeo = {
  name: 'AI Recruitment Software',
  path: AI_RECRUITMENT_SOFTWARE_PATH,
  title: 'AI Recruitment Software for the Full Pipeline | Clickmasters',
  description:
    'AI recruitment software explained: built-in ATS AI and its off switches, job posts and pay ranges, candidate messages, fraud checks, offers and records.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI HR & Recruitment', path: '/products/ai-hr-recruitment' },
    { name: 'AI Recruitment Software', path: AI_RECRUITMENT_SOFTWARE_PATH },
  ],
};

export const aiRecruitmentSoftwareKeywords = [
  'AI recruitment software',
  'AI recruiting software',
  'applicant tracking system with AI',
  'recruitment workflow automation',
  'hiring pipeline automation',
  'job posting distribution',
  'pay transparency in job ads',
  'candidate communication automation',
  'candidate rejection emails',
  'texting candidates',
  'application fraud',
  'offer letter automation',
  'right to work checks',
  'candidate data retention',
  'how to automate a hiring process',
];

// Contextual internal links used in the copy below (all indexable; checked 11 Dec 2026).
export const internalLinks = [
  { anchor: 'AI HR and recruitment automation', href: '/products/ai-hr-recruitment', section: 'What Is AI Recruitment Software?' },
  { anchor: 'AI resume screening software', href: '/products/ai-hr-recruitment/ai-resume-screening-software', section: 'What Is AI Recruitment Software?' },
  { anchor: 'AI interview scheduling software', href: '/products/ai-hr-recruitment/ai-interview-scheduling-software', section: 'What Is AI Recruitment Software?' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What We Set Up' },
  { anchor: 'intelligent business automation', href: '/products/general-ai-automation/intelligent-business-automation', section: 'What AI Does in Hiring and What People Decide' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'Job Posting Distribution in 2026' },
  { anchor: 'AI chatbot software', href: '/products/ai-customer-support/ai-chatbot-software', section: 'Candidate Communication Automation' },
  { anchor: 'AI data extraction software', href: '/products/ai-document-data-intelligence/ai-data-extraction-software', section: 'Application Intake and Duplicates' },
  { anchor: 'document automation', href: '/solutions/document-automation', section: 'Offer Letter Automation, With Approvals' },
  { anchor: 'AI employee management software', href: '/products/ai-hr-recruitment/ai-employee-management-software', section: 'Right to Work Checks Before Day One' },
  { anchor: 'AI HR automation', href: '/products/ai-hr-recruitment/ai-hr-automation', section: 'Candidate Data Retention and Requests' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'Candidate Data Retention and Requests' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Recruitment Reporting Without Ranking People' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Where the Hiring Workflow Runs' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Where the Hiring Workflow Runs' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Where the Hiring Workflow Runs' },
  { anchor: 'Airtable', href: '/platforms/airtable-automation-services', section: 'Where the Hiring Workflow Runs' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Set It Up' },
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'How We Set It Up' },
] as const;

export const aiRecruitmentSoftware: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 4 },

  hero: {
    badge: 'AI Recruitment Software',
    heading: 'AI Recruitment Software for Every Step Between the Job Ad and the Offer',
    accentWords: 3,
    subheading:
      'Your applicant tracking system now has AI built in: job ad drafts, email drafts, interview notes and, increasingly, candidate scores. Some of it saves recruiters hours; some of it makes judgements about people that we recommend switching off. This guide covers the whole hiring pipeline and the rules that shape each step.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-recruitment-software/og.webp',
    imageAlt:
      'AI recruitment software explained by Clickmasters: built-in ATS AI, job posting and pay ranges, candidate communication, fraud checks, offers and candidate records',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Job ads with pay ranges', 'One record per candidate', 'Messages people approve', 'Scoring kept off', 'Offers approved', 'Records deleted on time'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is AI Recruitment Software?',
    paragraphs: [
      'AI recruitment software is the set of tools that runs a hiring pipeline, with AI helping along the way. At its centre is an applicant tracking system, or ATS, such as Greenhouse, Workable, Lever, Ashby or Teamtailor. Around it sit job boards, the careers page, calendars, email and text messaging, identity checks, offer documents and the HR system that takes over once someone is hired. Every major ATS now includes AI. Some of it drafts and summarises; some of it scores and ranks candidates.',
      'So the useful question about AI recruiting software is not which tool has the most AI, but which AI to switch on. We use the parts that save recruiters time on writing and admin, and keep off anything that scores, ranks, shortlists or rejects people, for the reasons set out on our [AI HR and recruitment automation](/products/ai-hr-recruitment) page. Then we connect the steps the ATS does not cover and make sure job posts, messages and records follow the rules.',
      'This page covers the whole pipeline. Two steps have their own guides: reading applications on our [AI resume screening software](/products/ai-hr-recruitment/ai-resume-screening-software) page and booking interviews on our [AI interview scheduling software](/products/ai-hr-recruitment/ai-interview-scheduling-software) page.',
    ],
    problems: [
      'Job ads go out without the pay details the law requires.',
      'The same candidate exists three times in the ATS.',
      'Candidates hear nothing for weeks, then get a form rejection.',
      'AI scoring was switched on and nobody reviewed it.',
      'Fake applicants reach the interview stage.',
      'Candidate data is kept long after anyone needs it.',
    ],
  },

  explainer: {
    eyebrow: 'The Pipeline',
    heading: 'The Hiring Pipeline, Step by Step',
    paragraphs: [
      'Every hiring pipeline has the same stages, whatever the tool calls them: a job is approved and posted, applications arrive, people are reviewed, interviewed and decided on, an offer is made and accepted, checks are completed and the new hire passes to HR. Between each stage there is admin: moving records, sending updates, collecting feedback, chasing approvals. That admin is where recruitment workflow automation helps most, and where most hiring teams lose time.',
      'Indeed’s list of standard statuses that an ATS reports back to it gives a sense of the detail involved, from new and contacted through interview and offer made to hired, withdrawn, dropped as a duplicate and dropped as fraud or spam. We map your stages to a short, consistent list, decide what happens automatically at each move, and decide which moves only a person can make. Hiring pipeline automation then handles the admin between the decisions, not the decisions themselves.',
    ],
    points: [
      { title: 'Post', description: 'Approved job, pay range, distribution.' },
      { title: 'Receive', description: 'Applications into one record each.' },
      { title: 'Review', description: 'People decide, with admin done for them.' },
      { title: 'Interview', description: 'Scheduled and summarised.' },
      { title: 'Offer and Check', description: 'Approved offer, right to work, handover.' },
    ],
  },

  features: {
    eyebrow: 'What We Set Up',
    heading: 'What We Set Up',
    intro:
      'We configure the ATS you already use, decide which built-in AI to turn on and off, and connect the missing steps with [AI workflow automation](/services/ai-workflow-automation). Every message drafted by AI is approved by a person, and every decision about a candidate is made by one.',
    items: [
      { title: 'AI Settings Review', description: 'Drafting on, scoring off, documented.' },
      { title: 'Job Ad Checks', description: 'Pay range and wording before posting.' },
      { title: 'Distribution', description: 'Indeed, LinkedIn and Google for Jobs set up properly.' },
      { title: 'Intake Rules', description: 'One record per person, duplicates merged.' },
      { title: 'Stage Messages', description: 'Templates, delays and opt-outs.' },
      { title: 'Fraud Checks', description: 'Identity steps for remote roles.' },
      { title: 'Offer Workflow', description: 'Approvals, letters and signatures.' },
      { title: 'Retention Rules', description: 'Candidate data deleted on schedule.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Vacancy, From Approval to Hire',
    intro: 'A hiring manager needs a new customer service lead. This is the path the vacancy follows in a typical set-up.',
    steps: [
      { title: 'Vacancy Approved', description: 'Budget holder signs off the role and pay range.' },
      { title: 'Ad Drafted', description: 'AI drafts; recruiter edits and checks pay details.' },
      { title: 'Job Posted', description: 'Careers page, Indeed, LinkedIn and Google.' },
      { title: 'Applications Logged', description: 'One record per person, duplicates flagged.' },
      { title: 'People Review', description: 'Recruiter and manager decide who moves on.' },
      { title: 'Messages Sent', description: 'Approved templates at each stage.' },
      { title: 'Offer Approved', description: 'Letter generated, signed and filed.' },
      { title: 'Handed to HR', description: 'Checks done; record passes to the HR system.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'What Hiring Pipeline Automation Gives You',
    intro: 'Done carefully, recruitment automation gives recruiters their time back and candidates a better experience, without handing judgement to software.',
    items: [
      { title: 'Faster Admin', description: 'Drafts, updates and records done for recruiters.' },
      { title: 'Lawful Job Ads', description: 'Pay ranges and wording checked.' },
      { title: 'Clean Records', description: 'One record per candidate.' },
      { title: 'Candidates Kept Informed', description: 'Updates at every stage.' },
      { title: 'Fewer Fake Hires', description: 'Identity checks where they matter.' },
      { title: 'Data Kept Only as Needed', description: 'Deletion on a schedule.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'What AI Does in Hiring and What People Decide',
    paragraphs: [
      'Built-in ATS AI falls into two groups. The first drafts and summarises: Greenhouse drafts job descriptions from a few key details and summarises interview scorecards into agreements, disagreements and key quotes; Ashby drafts job descriptions and emails and tells users to review generated content fully; Teamtailor drafts job descriptions and rejection emails and summarises resumes. The second group evaluates people. Workable’s agent assigns a score out of 100, ranks candidates by it by default and can disqualify candidates automatically when that setting is on. Lever’s Talent Fit gives a percentage score. Greenhouse’s Talent Matching compares resumes against weighted criteria, though Greenhouse states it does not advance or reject anyone and that people decide on each candidate.',
      'We switch on the first group and recommend keeping the second off. The off switches exist: Workable has one account-wide setting, Ashby has a toggle per feature and a setting that controls whether new AI features switch on by default, Teamtailor’s Co-pilot is opt-in, and Greenhouse lists its AI tools under its configuration settings. How we decide which steps run alone and which need a person is set out on our [intelligent business automation](/products/general-ai-automation/intelligent-business-automation) page.',
    ],
    aiDoes: [
      'Drafts job ads from approved details',
      'Drafts emails and rejection messages',
      'Transcribes and summarises interviews',
      'Summarises scorecards and notes',
      'Flags possible duplicate records',
      'Fills offer letters from approved terms',
    ],
    peopleDo: [
      'Approve the vacancy and pay range',
      'Decide who moves on and who does not',
      'Approve every candidate message',
      'Run interviews and score them',
      'Approve offers and their terms',
      'Handle fraud concerns and complaints',
    ],
  },

  spotlight: {
    eyebrow: 'Built-In AI',
    heading: 'The AI Already Inside Your Applicant Tracking System',
    paragraphs: [
      'An applicant tracking system with AI is now the norm rather than the exception. Before connecting anything new, we review every AI setting in your ATS with you. For each feature we record what it does, what data it uses, whether it evaluates people, and whether it is on. Data terms differ. Greenhouse states it does not train on customer data for Talent Matching. Teamtailor says it will not use one customer’s data to train its own models and that its AI provider has committed to using the data only to provide the service. BambooHR states it does not use customer-provided data to train third-party models.',
      'Two settings deserve particular attention. Ashby’s option to switch on new AI features automatically means a feature can appear without anyone deciding to use it, so we turn it off and review new features as they arrive. And interview notetakers record candidates, so candidates are told before an interview is recorded. The review becomes a short document your team keeps up to date, which also helps when a candidate asks how AI was used in their application.',
    ],
    points: [
      { title: 'Every Setting Listed', description: 'What each AI feature does.' },
      { title: 'Evaluation Flagged', description: 'Anything that scores people.' },
      { title: 'Data Terms Recorded', description: 'Training and storage per vendor.' },
      { title: 'Auto-Enable Off', description: 'New features reviewed first.' },
      { title: 'Candidates Told', description: 'Before recording interviews.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Job Ads',
      heading: 'Pay Transparency in Job Ads',
      accentWords: 3,
      paragraphs: [
        'AI drafts job ads quickly, and pay transparency rules decide what they must contain. New York City has required a good faith salary range, with a minimum and a maximum, in job ads since November 2022 for employers with four or more employees, including remote roles performed in the city. California requires employers with 15 or more employees to include the pay scale in the posting itself, and the Labor Commissioner applies this to any position that may be filled in California, in person or remotely. Newer laws cover employers with 15 or more employees in Illinois from January 2025, 30 or more in Minnesota, 10 or more in New Jersey from June 2025, and five or more in Vermont from July 2025, several of them also requiring a description of benefits.',
        'In the EU, the Pay Transparency Directive now requires employers to give job seekers the starting salary or pay range in the vacancy notice or before the interview, and bans questions about pay history, as each country brings it into national law. So a job ad template includes a pay field the AI cannot leave blank, a check of which rules apply to the role’s location, and a recruiter who confirms the range before posting. This is not legal advice.',
      ],
      points: [
        { title: 'Pay Field Required', description: 'Ads cannot post without it.' },
        { title: 'Location Checked', description: 'Including remote roles.' },
        { title: 'Benefits Described', description: 'Where the law asks.' },
        { title: 'No Pay History Questions', description: 'Removed from forms.' },
      ],
    },
    {
      eyebrow: 'Distribution',
      heading: 'Job Posting Distribution in 2026',
      accentWords: 3,
      paragraphs: [
        'Job posting distribution changed in 2026. From 31 March 2026, Indeed stopped showing jobs from single-source XML feeds for free and requires employers whose ATS has an Indeed integration to post through it. Indeed’s partner documentation says jobs posted through the integration do not expire automatically and must be expired through the API, and that status updates back to Indeed are mandatory for its apply integration. LinkedIn’s Apply Connect lets candidates apply on LinkedIn while the application goes straight into your ATS, and can pass on LinkedIn’s verification of a candidate’s identity or workplace.',
        'Google’s rules for job listings in search are strict about closed roles: it does not allow expired job postings, asks you to remove a posting once the job is filled, and warns that failing to act on expired jobs may result in a manual action. We check that each channel is connected the way the provider now expects, that closing a job in the ATS closes it everywhere, and that the job details match across channels. Where a connection needs custom work, it is covered by our [AI integration services](/products/general-ai-automation/ai-integration-services).',
      ],
      points: [
        { title: 'Indeed Integration', description: 'Feeds replaced where required.' },
        { title: 'LinkedIn Apply Connect', description: 'Applications straight to the ATS.' },
        { title: 'Google for Jobs', description: 'Closed jobs removed promptly.' },
        { title: 'One Close, Everywhere', description: 'No stale ads left live.' },
      ],
    },
    {
      eyebrow: 'Intake',
      heading: 'Application Intake and Duplicates',
      accentWords: 3,
      paragraphs: [
        'Applications arrive from job boards, the careers page, referrals, agencies and email. Each route can create a new record, so the same person applying twice, or applying and being referred, ends up as two or three candidates with different histories. We set intake rules so every route lands in the ATS, duplicates are flagged by email and phone number, and a recruiter merges them. Applications that arrive by email are attached to the right job, and details are copied from documents only where the ATS cannot parse them, as covered on our [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software) page.',
        'Agency submissions need their own rule: the date and agency that first submitted a candidate are recorded, so fee disputes can be settled from the record. Referrals are tagged with the referring employee. None of this involves judging the candidate; it keeps the record accurate so people can.',
      ],
      points: [
        { title: 'Every Route Logged', description: 'Boards, site, email and referrals.' },
        { title: 'Duplicates Flagged', description: 'Merged by a recruiter.' },
        { title: 'Agency Dates Kept', description: 'Who submitted first.' },
        { title: 'Referrals Tagged', description: 'Credit where it is due.' },
      ],
    },
    {
      eyebrow: 'Messages',
      heading: 'Candidate Communication Automation',
      accentWords: 3,
      paragraphs: [
        'Candidate communication automation sends the right message when a candidate moves stage, so nobody waits weeks to hear back. Most ATSs trigger templates on stage changes. Workable recommends sending rejection emails with a delay rather than immediately, Greenhouse lets teams delay a rejection or choose not to send one, and from November 2026 Greenhouse lets stage-change emails be delayed by up to 14 days. Delays matter: an instant rejection minutes after applying tells a candidate nobody read the application.',
        'Candidate rejection emails are sent only after a person has made the decision. AI can draft a kinder, more specific message, and the recruiter approves it. For candidate questions about the process, such as where an application stands or what the interview involves, a carefully limited assistant can help; how to choose one is covered on our [AI chatbot software](/products/ai-customer-support/ai-chatbot-software) page.',
      ],
      points: [
        { title: 'Stage Templates', description: 'Sent when a person moves the candidate.' },
        { title: 'Sensible Delays', description: 'No instant rejections.' },
        { title: 'Decisions First', description: 'Messages follow people’s decisions.' },
        { title: 'Drafted, Then Approved', description: 'AI drafts, recruiters send.' },
      ],
    },
    {
      eyebrow: 'Texts',
      heading: 'Texting Candidates: Consent and Opt-Outs',
      accentWords: 2,
      paragraphs: [
        'Texting candidates gets faster replies, and it comes with consent rules set by both the law and the messaging providers. Greenhouse’s texting feature says US carrier rules for business texting require candidates to opt in expressly when applying, and blocks messages to candidates who opt out. Teamtailor says its SMS provider requires consent before texting and that bulk texts must include an opt-out. Workable treats a phone number given on an application as consent, but says you remain responsible for the applicable laws when texting candidates without consent.',
        'We add an explicit opt-in question to the application, record the answer on the candidate record, include an opt-out in every bulk message and stop texting anyone who opts out. Sourced candidates, who never applied, are not texted until they agree.',
      ],
      points: [
        { title: 'Opt-In Asked', description: 'On the application form.' },
        { title: 'Answer Recorded', description: 'On the candidate record.' },
        { title: 'Opt-Out Included', description: 'In every bulk message.' },
        { title: 'Sourced Candidates', description: 'Not texted without agreement.' },
      ],
    },
    {
      eyebrow: 'Fraud',
      heading: 'Application Fraud and Fake Candidates',
      accentWords: 3,
      paragraphs: [
        'Application fraud is now a real hiring risk, particularly for remote roles. In January 2025, the FBI warned that North Korean IT workers had used AI and face-swapping technology during video interviews, and advised employers to verify identity during interviewing and onboarding, cross-check applications for repeated resumes and contact details, and complete as much of the process in person as possible. In June 2025, the US Department of Justice said such workers had obtained employment with more than 100 US companies using stolen and fake identities.',
        'ATSs are adding defences. Greenhouse offers identity verification through CLEAR, with government ID checks and selfie liveness detection, on its Plus and Pro tiers. Workable can detect and filter AI-assisted applications from their metadata, and LinkedIn’s Apply Connect can pass on identity verification. We add identity steps proportionate to the role, a cross-check for repeated details, and a rule that laptops and system access wait until checks are complete. A flag is reviewed by a person, never acted on automatically.',
      ],
      points: [
        { title: 'Identity Checks', description: 'Proportionate to the role.' },
        { title: 'Repeated Details', description: 'Resumes and contacts cross-checked.' },
        { title: 'Access Waits', description: 'Until checks are complete.' },
        { title: 'People Review Flags', description: 'No automatic rejections.' },
      ],
    },
    {
      eyebrow: 'Offers',
      heading: 'Offer Letter Automation, With Approvals',
      accentWords: 3,
      paragraphs: [
        'Offer letter automation turns approved terms into a letter, sends it for signature and files the signed copy, without anyone retyping salary figures. The approval is the important part. The offer’s salary, start date and conditions are approved by the right people, in the right order, before any letter is generated, and anything outside the approved range for the role goes back for approval. Greenhouse’s AI can also forecast when an offer might be accepted and a new hire might start, which helps planning but is no substitute for asking the candidate.',
        'Letters come from templates your HR team controls, with fields filled from the approved offer, so the AI does not invent terms. Templates, generation and signature steps are covered by our [document automation](/solutions/document-automation) work.',
      ],
      points: [
        { title: 'Terms Approved First', description: 'Before any letter exists.' },
        { title: 'Range Checked', description: 'Exceptions go back for approval.' },
        { title: 'Template Letters', description: 'Fields from the approved offer.' },
        { title: 'Signed and Filed', description: 'On the candidate record.' },
      ],
    },
    {
      eyebrow: 'Checks',
      heading: 'Right to Work Checks Before Day One',
      accentWords: 4,
      paragraphs: [
        'Right to work checks must be done before someone starts. The UK Home Office guide in force from 1 October 2026 lists three routes: a manual document check, the Home Office online check, or a check through a right to work digital verification service provider registered with the Office for Digital Identities and Attributes. The employer, not the provider, remains responsible for the check, and people with an eVisa can prove their right to work only through the Home Office online service. From the same date, penalties can also apply to people engaged under a worker’s contract and to individual sub-contractors. In the US, employers in good standing with E-Verify may examine Form I-9 documents remotely over a live video call.',
        'We add the check as a required step between accepted offer and start date, with the result and date recorded, and hold system access until it is complete. Everything after the start date, from accounts to onboarding, is covered on our [AI employee management software](/products/ai-hr-recruitment/ai-employee-management-software) page.',
      ],
      points: [
        { title: 'Before Start', description: 'A required step, not optional.' },
        { title: 'Right Route', description: 'Manual, online or registered provider.' },
        { title: 'Employer Responsible', description: 'Even when a provider checks.' },
        { title: 'Recorded', description: 'Result and date kept.' },
      ],
    },
    {
      eyebrow: 'Records',
      heading: 'Candidate Data Retention and Requests',
      accentWords: 3,
      paragraphs: [
        'Candidate data retention is where many hiring set-ups quietly fail. The UK GDPR says personal data must be kept no longer than necessary and that candidates must be told, when their data is collected, how long it will be kept. In the US, federal rules require application forms and related records to be kept for one year from the record or the hiring decision, whichever is later, and longer if a discrimination charge is filed. California’s privacy law has covered job applicants since its employment exemption expired at the end of 2022. In the UK, rules on significant decisions made solely by automated means have been fully in force since 5 February 2026.',
        'ATSs can automate the schedule. Workable can delete candidate data after a set period, starting from when the profile was created, and warns that enabling it can delete older candidates at once. Teamtailor deletes flagged candidates after a one-week grace period, and Greenhouse queues for deletion candidates who refuse a consent request or do not answer it within 30 days. We set retention to your policy, warn before the first run, and route data requests through HR, as covered on our [AI HR automation](/products/ai-hr-recruitment/ai-hr-automation) page. Writing the retention policy is part of our [AI strategy and advisory](/services/ai-strategy-advisory) work. This is not legal advice.',
      ],
      points: [
        { title: 'Policy Set', description: 'How long each record is kept.' },
        { title: 'Candidates Told', description: 'At the point of application.' },
        { title: 'Deletion Automated', description: 'With a warning before the first run.' },
        { title: 'Requests Routed', description: 'Through HR, on deadline.' },
      ],
    },
    {
      eyebrow: 'Reporting',
      heading: 'Recruitment Reporting Without Ranking People',
      accentWords: 3,
      paragraphs: [
        'Good recruitment reporting looks at the process, not at scores for individuals: time from application to first response, time in each stage, where candidates withdraw, which sources lead to hires, and how often offers are declined. These numbers show where the pipeline is slow or leaking, and none of them requires judging anyone by algorithm.',
        'We build reports from the ATS data and, where needed, combine them with HR or finance data through our [data and integration](/services/data-and-integration) work. Reports are reviewed for patterns by stage and source. Where sample sizes allow, the hiring team looks for differences between groups of candidates at each stage, which is the kind of check that catches problems early.',
      ],
      points: [
        { title: 'Response Times', description: 'From application to first reply.' },
        { title: 'Stage Times', description: 'Where candidates wait.' },
        { title: 'Withdrawals', description: 'Where candidates leave.' },
        { title: 'Sources', description: 'Which channels lead to hires.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A Hotel Group Hiring Year-Round',
      accentWords: 4,
      paragraphs: [
        'This is an illustration, not a client case. A hotel group with five hotels and about 300 staff hires all year for front desk, kitchen and housekeeping roles, using Workable. Job ads go out without pay ranges, Indeed jobs come from an old feed, candidates who apply twice appear twice, and rejections go out minutes after applications arrive. Workable’s agent was switched on during a trial and is ranking candidates by default.',
        'The AI settings are reviewed and the agent is turned off; job ad drafting and email drafting stay on. Every job ad template gets a required pay range field, and posting moves to Workable’s Indeed integration, with closed roles expiring everywhere. Duplicate candidates are flagged for the recruiter to merge, stage-change emails are delayed and approved, and texting asks for consent on the application. Offers are approved by the general manager before letters are generated, right to work checks are recorded before the first shift, and candidate data is deleted after the period in the group’s policy.',
      ],
      points: [
        { title: 'Ranking Off', description: 'Drafting kept on.' },
        { title: 'Pay in Every Ad', description: 'Required field.' },
        { title: 'Indeed Integrated', description: 'Old feed retired.' },
        { title: 'Retention Set', description: 'Data deleted on schedule.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who AI Recruiting Software Suits',
    items: [
      { title: 'In-House Recruiters', description: 'Too many vacancies for the team size.' },
      { title: 'High-Volume Employers', description: 'Hospitality, retail, care and logistics.' },
      { title: 'Remote-First Companies', description: 'Fraud checks and time zones.' },
      { title: 'Multi-State Employers', description: 'Pay rules that differ by location.' },
      { title: 'HR Teams Without Recruiters', description: 'Hiring alongside everything else.' },
      { title: 'Recruitment Agencies', description: 'Clean records and client reporting.' },
    ],
  },

  integrations: {
    eyebrow: 'Tools',
    heading: 'Where the Hiring Workflow Runs',
    paragraphs: [
      'We work inside the ATS you already use, including Greenhouse, Workable, Lever, Ashby, Teamtailor, SmartRecruiters and BambooHR’s hiring module, and connect it to job boards, calendars, e-signature tools and your HR system. Gaps are connected with [Make](/platforms/make-automation-services), [Zapier](/platforms/zapier-automation-services) or [n8n](/platforms/n8n-automation-services), and smaller teams sometimes run a simple pipeline in [Airtable](/platforms/airtable-automation-services).',
      'Each connection depends on the systems involved offering an API or integration, which is confirmed during discovery, along with your data protection terms.',
    ],
    groups: [
      { label: 'Applicant Tracking', items: ['Greenhouse', 'Workable', 'Lever', 'Ashby', 'Teamtailor', 'SmartRecruiters'] },
      { label: 'Job Channels', items: ['Indeed', 'LinkedIn', 'Google for Jobs', 'Careers page'] },
      { label: 'Messaging', items: ['Email', 'Text messaging', 'Calendars'] },
      { label: 'Checks and Offers', items: ['Identity checks', 'Right to work services', 'E-signature'] },
      { label: 'HR Systems', items: ['BambooHR', 'HiBob', 'Personio', 'Workday'] },
      { label: 'Workflow Platforms', items: ['Make', 'Zapier', 'n8n', 'Airtable'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for Recruitment Automation',
    intro: 'We help recruiters hire faster and fairly, with people deciding about people.',
    items: [
      { title: 'No Ranking by AI', description: 'Scoring features reviewed and kept off.' },
      { title: 'Rules Built In', description: 'Pay, consent, checks and retention.' },
      { title: 'Your ATS First', description: 'Built-in features before new tools.' },
      { title: 'Yours to Keep', description: 'Settings and workflows in your accounts.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Set It Up',
    intro:
      'It starts with a [free automation audit](/free-automation-audit) of your ATS, its AI settings, your job ads and one recent vacancy traced from approval to hire. The project then follows the six steps of our [AI process automation services](/services/ai-automation), and you approve every template, setting and workflow before it is used.',
    steps: [
      { title: 'Discovery', description: 'ATS, AI settings, channels and one vacancy traced.' },
      { title: 'Strategy and Mapping', description: 'Stages, messages and rules agreed.' },
      { title: 'Development', description: 'Settings, templates and connections built.' },
      { title: 'Testing', description: 'Test candidates through every stage.' },
      { title: 'Deployment', description: 'One vacancy first, then all.' },
      { title: 'Monitoring and Improvement', description: 'Stage times and settings reviewed. Scope and terms are agreed per project.' },
    ],
    note: 'Bring admin access to your ATS for a read-only review and one recent vacancy from approval to hire.',
  },

  cta: {
    bandHeading: 'Hiring, with people deciding',
    heading: 'Run a Hiring Pipeline That Is Fast, Fair and Lawful',
    description:
      'Book a free automation audit. We will review your ATS and its AI settings, trace one vacancy end to end, and show which steps to automate and which AI to switch off.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Recruitment Software: Common Questions',
  faqSideText: 'Not sure which AI features in your ATS are switched on? Bring admin access to a free audit.',
  faqs: [
    {
      question: 'What is AI recruitment software?',
      answer:
        'The applicant tracking system and connected tools that run hiring, with AI drafting job ads and emails, summarising interviews and, in some tools, scoring candidates.',
    },
    {
      question: 'Do you set up AI that ranks candidates?',
      answer:
        'No. We switch on drafting and summarising features and recommend keeping scoring, ranking and automatic rejection off. People decide about people.',
    },
    {
      question: 'Can we turn off AI features in our ATS?',
      answer:
        'Usually. Workable has an account-wide setting, Ashby a toggle per feature, Teamtailor’s Co-pilot is opt-in and Greenhouse lists its AI tools in its settings.',
    },
    {
      question: 'How do we automate a hiring process?',
      answer:
        'Map your stages, decide which moves a person makes, then automate the admin between them: records, messages, reminders, offers and checks.',
    },
    {
      question: 'Do our job ads need pay ranges?',
      answer:
        'In many places, yes, including New York City, California, Illinois, Minnesota, New Jersey and Vermont, and across the EU as countries apply the new directive.',
    },
    {
      question: 'What changed with Indeed in 2026?',
      answer:
        'From 31 March 2026, Indeed stopped showing single-source XML feed jobs for free, and employers with an integrated ATS must post through the integration.',
    },
    {
      question: 'Should rejection emails be automatic?',
      answer:
        'The sending can be, after a person decides. Use a delay, approve the wording and never let software decide who is rejected.',
    },
    {
      question: 'Can we text candidates?',
      answer:
        'Yes, with consent. Ask for an opt-in on the application, record it, include an opt-out in bulk messages and stop when someone opts out.',
    },
    {
      question: 'How do we spot fake applicants?',
      answer:
        'Use identity checks proportionate to the role, cross-check repeated resumes and contact details, and hold laptops and access until checks are done.',
    },
    {
      question: 'How long should we keep candidate data?',
      answer:
        'No longer than necessary, with candidates told the period when they apply. US federal rules require at least one year for application records.',
    },
    {
      question: 'Does AI write our offer letters?',
      answer:
        'Letters come from your templates, filled with terms people have approved. AI does not invent terms, and offers outside the approved range go back for approval.',
    },
    {
      question: 'Do we need new recruitment software?',
      answer:
        'Often not. Most teams get further by configuring the ATS they have, switching the right AI on and off, and connecting the missing steps.',
    },
  ],
};
