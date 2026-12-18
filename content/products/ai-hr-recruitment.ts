// content/products/ai-hr-recruitment.ts
// Copy + SEO for /products/ai-hr-recruitment (parent of the AI HR & Recruitment cluster).
//
// Accuracy rules for this page (keep them when editing):
// - Broad overview of AI in HR and recruitment: hiring admin + HR admin. Introduces the five children
//   and links to them, but does not target their primary keywords in headings.
// - People policy (same as /industries/ai-automation-for-professional-services): AI never scores,
//   ranks, shortlists or rejects candidates and never makes a decision about a person. AI handles
//   admin, reads documents into fields, and drafts messages that a person approves.
// - Verified on the site: recruitment admin on Make / Zapier pages; RPA new-hire account creation
//   (no outcome numbers); knowledge assistants answering from documented sources with citations and
//   permissions; document data extraction; onboarding and joiner-mover-leaver on the BPA hub.
// - No payroll, attendance, time-off tracking, performance reviews or employee monitoring.
// - No statistics, prices, testimonials, certifications or guarantees about Clickmasters. Third-party
//   facts (laws, court rulings, vendor AI billing) must be dated and sourced in
//   content/seo-content/products-ai-hr-recruitment-seo/06. Vendor billing is stated as basis only, no prices.
// - Clickmasters builds inside the client's existing tools: not a standalone SaaS app, not an ATS.
// - Nothing on this page is legal advice; the client confirms obligations with its own advisers.
//
// Keyword ownership (content/seo-content/products-ai-hr-recruitment-seo/05): this page owns "AI HR and
// recruitment automation", "AI for HR and recruitment", "AI in HR and recruitment", "HR and recruitment
// automation", "AI recruitment automation" and "recruitment process automation". The children own:
// AI recruitment software, AI resume screening software, AI HR automation, AI interview scheduling
// software, AI employee management software (and their sub-terms). The professional services industry
// page owns recruitment agency automation as an industry term.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. howItWorks/benefits/whyUs intros and every point or item description are plain
// text. Every link used is listed in `internalLinks` and was checked against a production build.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_HR_RECRUITMENT_PATH = '/products/ai-hr-recruitment';

export const aiHrRecruitmentSeo: HubSeo = {
  name: 'AI HR & Recruitment',
  path: AI_HR_RECRUITMENT_PATH,
  title: 'AI HR and Recruitment Automation | Clickmasters',
  description:
    'AI HR and recruitment automation in your existing tools: applications logged, interviews arranged and onboarding run, while people make every decision.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI HR & Recruitment', path: AI_HR_RECRUITMENT_PATH },
  ],
};

export const aiHrRecruitmentKeywords = [
  'AI HR and recruitment automation',
  'AI for HR and recruitment',
  'AI in HR and recruitment',
  'HR and recruitment automation',
  'AI recruitment automation',
  'recruitment process automation',
  'AI in hiring',
  'automating HR processes with AI',
];

// Contextual internal links used in the copy below (all verified to resolve, 8 Dec 2026).
export const internalLinks = [
  { anchor: 'AI recruitment software', href: '/products/ai-hr-recruitment/ai-recruitment-software', section: 'What Is AI HR and Recruitment Automation?' },
  { anchor: 'AI HR automation', href: '/products/ai-hr-recruitment/ai-hr-automation', section: 'What Is AI HR and Recruitment Automation?' },
  { anchor: 'business process automation', href: '/solutions/business-process-automation', section: 'What Is AI HR and Recruitment Automation?' },
  { anchor: 'AI workflow automation', href: '/solutions/ai-workflow-automation', section: 'Where AI Fits in HR' },
  { anchor: 'AI interview scheduling software', href: '/products/ai-hr-recruitment/ai-interview-scheduling-software', section: 'What We Automate' },
  { anchor: 'AI employee management software', href: '/products/ai-hr-recruitment/ai-employee-management-software', section: 'What We Automate' },
  { anchor: 'AI resume screening software', href: '/products/ai-hr-recruitment/ai-resume-screening-software', section: 'The Line We Hold' },
  { anchor: 'appointment booking automation', href: '/solutions/appointment-booking-automation', section: 'Recruitment Admin From Application to Offer' },
  { anchor: 'chatbot', href: '/solutions/ai-chatbots', section: 'Recruitment Admin From Application to Offer' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'Why We Do Not Build AI That Ranks Candidates' },
  { anchor: 'recruitment agencies', href: '/industries/ai-automation-for-professional-services', section: 'The Rules on AI in Hiring' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'HR Admin and Onboarding' },
  { anchor: 'AI knowledge assistant', href: '/services/ai-knowledge-assistants', section: 'HR Admin and Onboarding' },
  { anchor: 'document automation', href: '/solutions/document-automation', section: 'HR Admin and Onboarding' },
  { anchor: 'reporting automation', href: '/solutions/reporting-automation', section: 'Worked Example' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Integrations' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Integrations' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Integrations' },
  { anchor: 'Airtable', href: '/platforms/airtable-automation-services', section: 'Integrations' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Integrations' },
] as const;

export const aiHrRecruitment: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 4 },

  hero: {
    badge: 'AI HR & Recruitment',
    heading: 'AI HR and Recruitment Automation, With People Deciding',
    accentWords: 3,
    subheading:
      'Clickmasters builds AI HR and recruitment workflows inside the tools your team already uses. Applications are logged, candidates hear back, interviews are arranged and new starters are set up on time. AI handles the admin and drafts; a person makes every decision about every candidate and employee.',
    primaryCta: { text: 'Book a Free HR Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-hr-recruitment/og.webp',
    imageAlt: 'AI HR and recruitment automation by Clickmasters: hiring and HR admin automated, with people making every decision',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Applications logged', 'Candidates kept informed', 'Interviews arranged', 'Offer letters drafted', 'New starters set up', 'Policy questions answered'],
  },

  intro: {
    eyebrow: 'What It Is',
    heading: 'What Is AI HR and Recruitment Automation?',
    paragraphs: [
      'AI HR and recruitment automation means using workflows and AI to run the repeatable parts of hiring and people administration. Workflows move information between your careers page, inboxes, applicant tracking system, HR system, calendars and chat. AI reads and drafts where a task involves text: pulling the facts out of a CV into the right fields, drafting a status update, preparing an interview brief or answering a policy question from your handbook. People keep every judgment about people: who to interview, who to hire, what to offer and how to handle anything sensitive.',
      'Most HR and hiring teams are not short of effort. They are short of joined-up process. A candidate applies in one place, feedback sits in another, and onboarding depends on one person remembering every step. We treat hiring and HR admin as business processes, the same way we approach [business process automation](/solutions/business-process-automation) in finance or operations, and connect the steps so nothing depends on memory. The hiring side is covered in more depth on the [AI recruitment software](/products/ai-hr-recruitment/ai-recruitment-software) page, and the HR admin side on the [AI HR automation](/products/ai-hr-recruitment/ai-hr-automation) page.',
      'We are an AI automation agency, not a software vendor. There is no new HR platform to buy. We map how your team hires and administers people today, build the workflows in the tools you already pay for, and hand them over with documentation.',
    ],
    problems: [
      'Applications arrive through several channels and are logged by hand, if at all.',
      'Candidates wait days to hear anything, and some never hear back.',
      'Interview times are agreed through long email threads.',
      'New-hire setup depends on one person remembering every step.',
      'HR answers the same policy questions every week.',
    ],
  },

  explainer: {
    eyebrow: 'Where AI Fits in HR',
    heading: 'What AI Should Do in HR and Hiring, and What It Should Not',
    paragraphs: [
      'Most AI recruiting tools on the market are sold on matching and ranking: the software reads every application and tells you who looks best. That is the part of hiring where AI carries the most legal and ethical risk, and it is the part we do not build. The work that slows hiring down is usually somewhere else: logging, chasing, scheduling, messaging, paperwork and setting up accounts.',
      'So we split the work into four kinds. Admin is fully automated with fixed rules. Reading documents into fields is automated, with anything unclear flagged for a person. Drafting is done by AI and approved by a person before it is sent. Decisions about people are never automated. This is the same split we use in all [AI workflow automation](/solutions/ai-workflow-automation): rules for the exact work, AI for reading and drafting, people for judgment.',
    ],
    points: [
      { title: 'Admin: Automated', description: 'Logging applications, stage updates, reminders, task lists and account requests run on fixed rules you approve.' },
      { title: 'Reading: Automated With Checks', description: 'Facts are pulled from CVs, forms and documents into fields, and anything unclear is flagged for a person.' },
      { title: 'Drafting: AI, Then a Person', description: 'Status updates, interview briefs, offer letters and policy answers are drafted by AI and approved before sending.' },
      { title: 'Decisions: People Only', description: 'Who is interviewed, hired, offered what, moved or let go is always decided and recorded by a person.' },
    ],
  },

  features: {
    eyebrow: 'What We Automate',
    heading: 'HR and Recruitment Workflows We Build',
    intro:
      'Each workflow is scoped around your hiring process, your HR policies and the systems you already use. Nothing here is a fixed product feature; it is the work we map and build in your stack. Interview logistics have their own page on [AI interview scheduling software](/products/ai-hr-recruitment/ai-interview-scheduling-software), and keeping employee records consistent has its own page on [AI employee management software](/products/ai-hr-recruitment/ai-employee-management-software).',
    items: [
      { title: 'Application Intake', description: 'Applications from your careers page, job boards and inboxes become one candidate record each, tagged by role and source, with duplicates flagged.' },
      { title: 'Candidate Updates', description: 'Every applicant hears back at each stage, from templates your team approves, so nobody is left waiting without a reply.' },
      { title: 'Hiring Team Notifications', description: 'Recruiters and hiring managers are told what needs their attention, with the candidate record linked, not forwarded email chains.' },
      { title: 'Interview Logistics', description: 'Availability is collected, the panel is briefed, confirmations go out and changes are handled without a thread of replies.' },
      { title: 'Feedback Collection', description: 'Interviewers are asked for feedback in one format against the role’s written criteria, and chased if it is late.' },
      { title: 'Offer Paperwork', description: 'Offer letters and contracts are drafted from approved templates and the agreed terms, then checked and sent by a person.' },
      { title: 'Onboarding Steps', description: 'A signed offer starts the checklist: right to work check, documents, accounts, equipment and first-week plan, each with an owner.' },
      { title: 'HR Questions', description: 'Employees ask in Slack or Teams and get answers drawn from your HR policies, with the source shown and a person for anything else.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'How AI HR and Recruitment Automation Works Day to Day',
    intro:
      'Behind every workflow is the same chain: something happens, the data is captured, rules and AI prepare what is needed, and a person decides. Here is how that looks across a typical hire.',
    steps: [
      { title: 'Capture', description: 'An application, request or form arrives and becomes a structured record in the system your team already uses.' },
      { title: 'Check', description: 'Required fields, duplicates and missing documents are checked by fixed rules, and gaps are flagged.' },
      { title: 'Prepare', description: 'AI pulls facts from documents into fields and drafts the next message or brief, with no score or ranking attached.' },
      { title: 'Notify', description: 'The right recruiter, hiring manager or HR owner is told what needs their attention, with the record linked.' },
      { title: 'Decide', description: 'A person reviews and decides, and the decision is recorded with who made it and when. The workflow never decides.' },
      { title: 'Follow Through', description: 'Once a decision is logged, the next steps run: candidate messages, interview logistics, offer paperwork or onboarding.' },
    ],
  },

  benefits: {
    eyebrow: 'Business Benefits',
    heading: 'What AI HR and Recruitment Automation Changes for Your Team',
    intro:
      'The goal is not fewer HR people. It is HR and hiring teams spending less time moving data and more time with candidates, managers and employees.',
    items: [
      { title: 'Every Applicant Hears Back', description: 'Status updates go out when something changes, so no candidate is left in silence because someone was busy.' },
      { title: 'One Record per Person', description: 'Candidate and employee data lives in one agreed system instead of inboxes, spreadsheets and chat threads.' },
      { title: 'The Same Process Every Time', description: 'Every hire and every new starter follows the same steps, whichever manager or site is involved.' },
      { title: 'Less Admin', description: 'Logging, chasing, scheduling and paperwork run in the background, with a person approving what goes out.' },
      { title: 'Decisions on Record', description: 'Each decision is recorded with who made it, which makes reviews, complaints and audits easier to answer.' },
      { title: 'Ready to Grow', description: 'More roles, more sites and more employees can be handled without the admin growing at the same rate.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'The Line We Hold',
    heading: 'AI Prepares the Work. People Decide About People.',
    paragraphs: [
      'In the workflows we build, AI never scores, ranks, shortlists or rejects a candidate, and it never decides anything about an employee. It reads documents into fields, drafts messages and briefs for a person to approve, and answers routine questions from approved sources. A recruiter reads every application that matters to the decision, and the decision is recorded under their name.',
      'This is a deliberate choice, not a technical limit. Ranking tools can carry bias from the data and from how criteria are worded, the legal rules on them are tightening, and a rejection made by software is hard to explain to a candidate. If your hiring tool already includes AI matching, whether to switch it on is your decision, made with your advisers. The [AI resume screening software](/products/ai-hr-recruitment/ai-resume-screening-software) page covers how we support the screening step with written criteria and human review.',
    ],
    aiDoes: [
      'Pulls facts from CVs and forms into the right fields',
      'Flags missing documents, duplicates and unclear answers',
      'Drafts candidate updates and interview briefs for approval',
      'Drafts offer letters from approved templates and terms',
      'Answers routine HR questions from approved policies, with sources',
    ],
    peopleDo: [
      'Write the criteria for each role before it opens',
      'Read applications and decide who moves forward',
      'Interview, decide and agree the offer',
      'Approve every message that speaks for the company',
      'Handle every sensitive conversation personally',
    ],
  },

  spotlight: {
    eyebrow: 'Recruitment Process Automation',
    heading: 'Recruitment Admin From Application to Offer',
    paragraphs: [
      'A single hire touches a surprising number of steps. A candidate applies, a record is created, the hiring manager is told, the application is read, interviews are arranged, feedback is collected, a decision is made, the candidate hears back and an offer is drafted. When each step waits on someone to copy data or write a message, a good applicant can sit untouched for a week and accept another job.',
      'Recruitment process automation connects those steps so every stage change starts the next action. Interview logistics follow the same patterns as our [appointment booking automation](/solutions/appointment-booking-automation) for customers: availability, confirmations, reminders and rescheduling. Candidate questions about the process, such as when they will hear back or where the interview is, can be answered by a [chatbot](/solutions/ai-chatbots) that draws only on approved information and hands anything else to a recruiter.',
    ],
    points: [
      { title: 'Application Logged', description: 'Each application creates one candidate record with role, source and documents, and the applicant gets an acknowledgement.' },
      { title: 'Stage Changes Drive Actions', description: 'Moving a candidate to interview, offer or decline updates the record and starts the right message or task.' },
      { title: 'Feedback on Time', description: 'Interviewers are asked for feedback against the written criteria and reminded until it is in.' },
      { title: 'Declines Handled Kindly', description: 'Candidates who are not progressing get a clear, approved message, sent by a person’s decision, not by a score.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Why No Ranking',
      heading: 'Why We Do Not Build AI That Ranks Candidates',
      accentWords: 3,
      paragraphs: [
        'Ranking and matching tools are where legal risk in AI hiring has concentrated. On 16 May 2025, a federal court in California allowed a nationwide age discrimination claim against Workday, about its AI recommendation features, to go forward as a collective action for applicants aged 40 and over (Mobley v. Workday). It was a preliminary ruling, not a finding of discrimination, but it shows that the companies behind hiring software, and the employers using it, can be asked to answer for how candidates were sorted.',
        'Federal guidance has moved, but the law underneath has not. In January 2025 the US Equal Employment Opportunity Commission removed its technical assistance on AI in hiring from its website. That guidance was never binding; Title VII, the Americans with Disabilities Act and the Age Discrimination in Employment Act still apply to hiring decisions made with software. Meanwhile, states and cities are adding their own rules, covered in the next section.',
        'Keeping ranking out of the workflow keeps your process explainable: every decision has a named person and written criteria behind it. If you are weighing AI tools for hiring more broadly, our [AI strategy and advisory](/services/ai-strategy-advisory) work can help you write an AI use policy before anything is bought.',
      ],
      points: [
        { title: 'Explainable', description: 'Every decision has a named person and written criteria behind it, not a score nobody can unpack.' },
        { title: 'Lower Exposure', description: 'No automated sorting of candidates means fewer of the tools the newest hiring rules target.' },
        { title: 'Faster Where It Counts', description: 'The time is saved on logging, chasing and scheduling, which is where most hiring delay comes from.' },
        { title: 'Your Choice on Vendor AI', description: 'If your hiring tool offers AI matching, switching it on is your decision, made with your advisers.' },
      ],
    },
    {
      eyebrow: 'The Rules',
      heading: 'The Rules on AI in Hiring and HR, as of December 2026',
      accentWords: 4,
      paragraphs: [
        'In the US, rules are local and growing. New York City’s Local Law 144 has been enforced since 5 July 2023: an automated employment decision tool used to substantially assist hiring or promotion decisions needs a bias audit within the past year, a published summary of the results, and at least 10 business days’ notice to candidates. Since 1 January 2026, amendments to the Illinois Human Rights Act (HB 3773) make it a civil rights violation to use AI that has the effect of discriminating against applicants or employees, or to use zip codes as a stand-in for protected characteristics, and require notice when AI is used for covered decisions. Illinois has also required consent, an explanation and deletion on request within 30 days for AI analysis of video interviews since 2020.',
        'California’s Civil Rights Council regulations on automated-decision systems took effect on 1 October 2025. They apply existing anti-discrimination law to tools that make or help make employment decisions, including resume screening, and require employment records, including the data those tools use and produce, to be kept for at least four years. Colorado replaced its 2024 AI Act with a narrower law on automated decision-making technology, signed on 14 May 2026, which covers employment decisions and sets duties from 2027; a federal court has paused enforcement while rules are written and a challenge is decided.',
        'In Europe, the EU AI Act lists AI used to recruit or select candidates, and to make decisions about promotion, termination or task allocation, or to monitor and evaluate workers, as high-risk (Annex III, point 4). After the 2026 simplification package, those obligations apply from 2 December 2027. Under the GDPR, people have the right not to be subject to a decision based solely on automated processing that significantly affects them, with narrow exceptions; in the UK, the Data (Use and Access) Act 2025 replaced that rule from 5 February 2026 with safeguards that still include the right to contest and to get human review. In November 2024 the UK Information Commissioner’s Office published its audits of AI recruitment tool providers, with nearly 300 recommendations, including collecting only the data needed and explaining the processing to candidates. The same rules matter to [recruitment agencies](/industries/ai-automation-for-professional-services) acting for clients. None of this is legal advice: confirm your obligations with your own advisers.',
      ],
      points: [
        { title: 'New York City', description: 'Local Law 144 since 5 July 2023: yearly bias audit, published summary and 10 business days’ notice for automated hiring tools.' },
        { title: 'Illinois', description: 'Human Rights Act amendments from 1 January 2026; consent and deletion rules for AI video interviews since 2020.' },
        { title: 'California and Colorado', description: 'California ADS rules from 1 October 2025 with four-year records; Colorado’s replacement law signed 14 May 2026.' },
        { title: 'EU and UK', description: 'EU AI Act high-risk duties for hiring AI from 2 December 2027; GDPR Article 22; UK rules changed 5 February 2026.' },
      ],
    },
    {
      eyebrow: 'Built-In Vendor AI',
      heading: 'The AI Already Inside Your Hiring and HR Tools',
      accentWords: 4,
      paragraphs: [
        'Before anything is built, it is worth knowing what you already pay for. Most hiring and HR systems now include AI, and each sells it differently. As of December 2026: Greenhouse offers its AI tools on its Core, Plus and Pro plans, and says its Talent Matching, launched in February 2026, uses criteria recruiters set and weight and never advances or rejects candidates automatically. Workable includes a job brief writing agent on all its recruiting plans and describes its screening and sourcing agents as charged in credits per action. BambooHR includes its Ask BambooHR assistant in its Core, Pro and Elite packages, with what it can answer growing at each level.',
        'The billing basis matters more than the headline. A credit-per-action model rewards narrow, well-defined uses; an included assistant may only answer from the data your plan holds. During the free audit we list the AI features your plans already include, what they would cost to use, and which of them cross the line from admin into ranking. Often the right answer is to use the built-in drafting features, leave matching off, and connect the systems with workflows.',
      ],
      points: [
        { title: 'Greenhouse', description: 'AI tools on Core, Plus and Pro; Talent Matching uses recruiter-set criteria and does not advance or reject anyone automatically.' },
        { title: 'Workable', description: 'Job brief agent on all recruiting plans; screening and sourcing agents described as charged in credits per action.' },
        { title: 'BambooHR', description: 'Ask BambooHR included in Core, Pro and Elite; higher packages add policy and handbook questions.' },
        { title: 'Our Part', description: 'An audit of what your plans include, which features rank people, and workflows that connect your systems.' },
      ],
    },
    {
      eyebrow: 'HR Admin and Onboarding',
      heading: 'HR Admin and Onboarding, From Signed Offer to First Week',
      accentWords: 4,
      paragraphs: [
        'Once an offer is signed, the work shifts to administration: right to work checks, contracts, accounts, equipment, introductions and a stream of first-week questions. In the US, employers enrolled in E-Verify and in good standing have been able to examine Form I-9 documents remotely over a live video call since 1 August 2023; other employers examine original documents in person. In the UK, employers can check British and Irish passport holders digitally through a certified provider listed on the government’s register, but must still confirm the photo matches the person and keep the check’s output. A workflow makes sure the right check is scheduled before the start date and the evidence is filed; the check itself stays with your team or your provider.',
        'The rest is repeatable. In one [robotic process automation](/services/robotic-process-automation) project, a bot took over new-hire account creation and system updates that an HR team had been doing by hand. Contracts and offer letters can be generated from approved templates with [document automation](/solutions/document-automation), and an [AI knowledge assistant](/services/ai-knowledge-assistants) in Slack or Teams can answer routine HR questions from your documented policies, show its source, respect access permissions and say plainly when it does not know.',
      ],
      points: [
        { title: 'Right to Work Scheduled', description: 'The check is booked before the start date and the evidence filed; the check itself is done by your team or provider.' },
        { title: 'Contracts From Templates', description: 'Offer letters and contracts drafted from approved templates and agreed terms, checked by a person before sending.' },
        { title: 'Accounts and Equipment', description: 'IT, facilities and the manager each get their tasks with a due date, and HR sees what is still open.' },
        { title: 'Policy Answers', description: 'Routine HR questions answered from approved documents, with the source shown and a person for anything else.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Worked Example: Hiring Across Three Warehouses',
      accentWords: 3,
      paragraphs: [
        'This is an illustration, not a client case. A 150-person distribution company hires warehouse operatives at three sites and a handful of office roles at head office, with one HR manager and an HR assistant. Applications come from two job boards, the careers page and walk-ins. Site managers interview when they can, offers are written by hand, and new starters sometimes arrive before their right to work check is done or their login exists.',
        'The first project connects intake and onboarding. Every application becomes one record in the company’s hiring tool, tagged by site and role, with an acknowledgement sent the same day. When a site manager moves a candidate to interview, the workflow collects availability and sends confirmations and reminders; when they record a decision, an approved message goes to the candidate. A signed offer starts the onboarding checklist: right to work check booked before day one, contract drafted from the template for HR to check, and tasks for IT and the site lead. Nothing is scored or ranked; site managers still read applications and make every hire.',
        'After launch, a weekly report built with [reporting automation](/solutions/reporting-automation) shows open roles, candidates waiting at each stage and onboarding tasks still open, by site. It shows the process, not people’s performance.',
      ],
      points: [
        { title: 'Starting Point', description: 'Four application channels, interviews arranged by phone and email, offers written by hand, onboarding from memory.' },
        { title: 'First Project', description: 'One record per applicant, same-day acknowledgements, interview logistics and an onboarding checklist from the signed offer.' },
        { title: 'What Stays Human', description: 'Reading applications, interviewing, every hiring decision, offer terms and the right to work check itself.' },
        { title: 'What Is Measured', description: 'Candidates waiting per stage and open onboarding tasks by site, reviewed weekly by the HR manager.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When AI HR and Recruitment Automation Is Not the Right Project',
      accentWords: 4,
      paragraphs: [
        'Some requests are better answered with a no. If the goal is to have software decide who gets an interview, score candidates or rank employees, we are not the right partner. If hiring volume is a few roles a year, a shared checklist and good templates usually beat automation. If the real problem is choosing or replacing an applicant tracking or HR system, that decision should come first, and we do not sell or implement those systems.',
        'We also do not build payroll, time and attendance, performance reviews or employee monitoring, and we do not run sourcing or cold outreach to candidates. Where any of these come up in the audit, we say so and point you to the right kind of specialist.',
      ],
      points: [
        { title: 'Automated Decisions About People', description: 'Scoring, ranking, shortlisting or rejecting candidates, or rating employees, is not something we build.' },
        { title: 'Very Low Volume', description: 'A few hires a year rarely justify automation; templates and a checklist usually do the job.' },
        { title: 'System Selection', description: 'Choosing, migrating or implementing an applicant tracking or HR system comes first, and is not our work.' },
        { title: 'Outside Our Scope', description: 'Payroll, time and attendance, performance reviews, employee monitoring and candidate sourcing.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Helps',
    heading: 'Where AI HR and Recruitment Automation Fits',
    items: [
      { title: 'Growing Companies', description: 'Businesses opening several roles at once, where hiring has outgrown one person’s inbox.' },
      { title: 'Multi-Site Employers', description: 'Organisations that need the same hiring and onboarding steps followed at every site.' },
      { title: 'High-Volume Hiring', description: 'Roles with many applicants, where logging, replies and interview logistics take most of the time.' },
      { title: 'Lean HR Teams', description: 'One or two HR people supporting a whole company, who need the admin to run without them.' },
      { title: 'Recruitment Agencies', description: 'Agencies handling candidate data and client updates across many roles, with recruiters making every call.' },
      { title: 'Remote and Hybrid Teams', description: 'Companies where onboarding and policy questions happen in chat rather than in person.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Built Around the Tools Your HR Team Already Uses',
    paragraphs: [
      'Hiring and HR data usually lives in a mix of systems: an applicant tracking system or spreadsheet, an HR system of record, shared inboxes, calendars, document storage and team chat. We connect them with automation platforms such as [n8n](/platforms/n8n-automation-services), [Make](/platforms/make-automation-services), [Zapier](/platforms/zapier-automation-services) and [Airtable](/platforms/airtable-automation-services), and through each system’s API where it offers one. Candidate and employee data is personal data, so self-hosted n8n is an option where data needs to stay on your own servers.',
      'We do not promise integrations in advance. During the audit we check which of your tools can be connected, how, and with what access, and the written quote states exactly what will be built. Where hiring data needs to flow into an HR system or a data warehouse at volume, our [data and integration](/services/data-and-integration) work covers it.',
    ],
    groups: [
      { label: 'Automation Layer', items: ['n8n', 'Make', 'Zapier', 'Airtable'] },
      { label: 'Hiring and HR Systems', items: ['Your applicant tracking system', 'Your HR system of record', 'Careers page and job boards', 'APIs'] },
      { label: 'Team Chat and Calendars', items: ['Slack', 'Microsoft Teams', 'Google Calendar', 'Outlook'] },
      { label: 'Documents and Knowledge', items: ['Google Drive', 'SharePoint', 'Confluence', 'Notion'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Work With Clickmasters on HR and Recruitment',
    intro:
      'HR data is personal, and hiring decisions affect people’s lives. We build with that in mind, and we are clear about what automation should and should not do.',
    items: [
      { title: 'Process First', description: 'We map how your team actually hires and onboards before suggesting any automation.' },
      { title: 'People Decide', description: 'AI prepares and drafts. Every decision about a candidate or employee is made and recorded by a person.' },
      { title: 'Your Existing Tools', description: 'Workflows are built in the systems you already use, not on a new platform your team must learn.' },
      { title: 'Honest About AI', description: 'We tell you where AI helps, where a simple rule is better and where people should stay fully in charge.' },
      { title: 'Staged Rollout', description: 'Workflows run on real hires with people checking every output before anything runs unattended.' },
      { title: 'You Own the Result', description: 'Workflows, accounts and documentation are handed over to you at the end of the project.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How an AI HR and Recruitment Project Runs',
    intro:
      'Most teams start with one process, often application intake or onboarding, and add more once it proves itself. You approve the process map and the rules before anything is built, and the first workflow runs on one role or one site before it is widened.',
    steps: [
      { title: 'Free Audit', description: 'We review your hiring and HR admin, tools and pain points, list the AI your plans already include, and agree where to start.' },
      { title: 'Process Mapping', description: 'Each step, owner, rule, message template and approval point is written down and confirmed with your team.' },
      { title: 'Build', description: 'Workflows and AI drafting steps are built inside your existing systems, with access limited to what each step needs.' },
      { title: 'Test', description: 'Every workflow is tested end to end with sample candidates and requests before any real data flows through it.' },
      { title: 'Staged Launch', description: 'One role or one site first, with people checking every message and record before it is widened.' },
      { title: 'Handover', description: 'You receive the workflows, accounts and documentation, so your team owns and understands what was built.' },
    ],
    note: 'Your written quote sets out the scope, platforms, deliverables, usage costs and timeline before any work begins.',
  },

  cta: {
    bandHeading: 'See which HR and hiring admin you can automate',
    heading: 'Give Your HR Team Time for the People Side of the Job',
    description:
      'Book a free, no-obligation audit. We will look at how you hire, onboard and answer HR questions today, list the AI your tools already include, show you where automation would help first and tell you where it would not.',
    primary: { text: 'Book a Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  related: {
    eyebrow: 'The AI HR & Recruitment Suite',
    heading: 'Five Areas of HR and Hiring We Automate',
    intro:
      'Each page goes deeper into one part of the process. Start with the area that costs your team the most time.',
    items: [
      {
        title: 'AI Recruitment Software',
        description: 'Your whole hiring pipeline as one connected workflow: intake, stages, hiring team updates and candidate communication.',
        href: '/products/ai-hr-recruitment/ai-recruitment-software',
      },
      {
        title: 'AI Resume Screening Software',
        description: 'Support for the screening step: written criteria, facts pulled from CVs into fields and people reviewing every application.',
        href: '/products/ai-hr-recruitment/ai-resume-screening-software',
      },
      {
        title: 'AI HR Automation',
        description: 'Onboarding steps, employee requests, HR documents and policy questions handled through repeatable workflows.',
        href: '/products/ai-hr-recruitment/ai-hr-automation',
      },
      {
        title: 'AI Interview Scheduling Software',
        description: 'Interview coordination workflows that collect availability, brief the panel and keep everyone updated.',
        href: '/products/ai-hr-recruitment/ai-interview-scheduling-software',
      },
      {
        title: 'AI Employee Management Software',
        description: 'Employee records and lifecycle admin for joiners, movers and leavers, kept consistent across systems.',
        href: '/products/ai-hr-recruitment/ai-employee-management-software',
      },
    ],
  },

  faqHeading: 'AI HR and Recruitment: Frequently Asked Questions',
  faqSideText: 'Have a question about your own hiring process or HR tools? Book a free audit and we will answer it for your situation.',
  faqs: [
    {
      question: 'What is AI HR and recruitment automation?',
      answer:
        'It is the use of workflows and AI to handle the repeatable parts of hiring and HR admin: logging applications, keeping candidates informed, arranging interviews, drafting offer paperwork, running onboarding steps and answering routine policy questions. People still make every decision about candidates and employees.',
    },
    {
      question: 'Is this a new HR or recruitment software platform?',
      answer:
        'No. Clickmasters is an automation agency. We build workflows inside the hiring and HR tools you already use and hand them over to you, so there is no new platform, login or subscription from us.',
    },
    {
      question: 'Will AI decide which candidates we interview or hire?',
      answer:
        'No. In the workflows we build, AI never scores, ranks, shortlists or rejects candidates. It pulls facts from applications into fields and drafts messages for approval. A person reads the applications that matter to the decision and makes every call.',
    },
    {
      question: 'Why do you not build AI candidate ranking?',
      answer:
        'Ranking tools can carry bias from their data and from how criteria are worded, they are the main target of new hiring rules in places such as New York City, Illinois, California and the EU, and a rejection made by software is hard to explain. Most hiring delay comes from admin, which can be automated safely.',
    },
    {
      question: 'Our applicant tracking system already has AI matching. Should we use it?',
      answer:
        'That is your decision, made with your legal and HR advisers, because it affects how candidates are sorted. In the audit we list which AI features your plan includes and which of them rank people, so you can decide with the full picture.',
    },
    {
      question: 'What laws apply to AI in hiring?',
      answer:
        'It depends on where you hire. Examples include New York City Local Law 144 for automated hiring tools, the Illinois Human Rights Act amendments from 1 January 2026, California rules on automated-decision systems from 1 October 2025, the EU AI Act and the GDPR. This is not legal advice, so confirm your obligations with your own advisers.',
    },
    {
      question: 'Which HR and recruitment tasks can be automated first?',
      answer:
        'Common starting points are application intake and acknowledgements, candidate status updates, interview logistics, feedback reminders, offer letter drafting, onboarding checklists, new-hire account requests and HR policy questions. The audit confirms which fit your process and tools.',
    },
    {
      question: 'Can you automate employee onboarding?',
      answer:
        'Yes. A signed offer can start a checklist for HR, IT and the manager: the right to work check booked before the start date, the contract drafted from a template, accounts and equipment requested and a first-week plan shared. The checks themselves stay with your team or your provider.',
    },
    {
      question: 'Can employees ask HR questions to an AI assistant?',
      answer:
        'Yes. A knowledge assistant in Slack or Microsoft Teams can answer routine questions from your documented HR policies, show where the answer came from, respect access permissions and pass anything it cannot answer, or anything sensitive, to a person.',
    },
    {
      question: 'How do you protect candidate and employee data?',
      answer:
        'Workflows run in your own accounts, each step only gets the access it needs, and we collect only the data each step uses. Where data must stay on your own servers, n8n can be self-hosted. Retention and deletion follow the rules you set with your advisers.',
    },
    {
      question: 'Can it work with the hiring and HR tools we already use?',
      answer:
        'Usually, yes. We connect tools through platforms such as n8n, Make, Zapier and Airtable, or through each system’s API. What can be connected depends on each tool, so we check it in the audit rather than promise it up front.',
    },
    {
      question: 'How do we get started?',
      answer:
        'Book a free audit. We review your hiring and HR admin, list the AI your tools already include, agree the first workflow to automate and send a written quote covering scope, platforms, deliverables, usage costs and timeline.',
    },
  ],
};
