// content/products/industry-specific-ai-automation.ts
// Copy + SEO for /products/industry-specific-ai-automation (category parent).
//
// Accuracy rules for this page (keep them when editing):
// - Product-range view across sectors: what changes when the same building blocks are used in different
//   industries (data, approvals, core systems, documents, rules), when to buy a vertical AI product and when to
//   build around your systems, and which sector page to read. It introduces the five sector children and the
//   eight /industries pages, but does not repeat their sector detail.
// - Clinical, legal, admissions and financial decisions stay with people. Automation handles administration
//   and preparation. Logistics is administrative and operational only (no route optimization or warehouse
//   robotics). Education is administration only (no teaching, grading, proctoring or admissions decisions).
//   Legal automation gives no legal advice.
// - Compliance phrasing only: "we design with privacy in mind; formal compliance such as HIPAA or FERPA is a
//   shared responsibility that depends on your specific setup and is confirmed for your project". No
//   "HIPAA-compliant", "FERPA-compliant", SOC 2 or any certification claim.
// - Core industry systems (EHR, real estate CRM, TMS, student information system, practice / matter management)
//   connect only "where they offer an API or integration, confirmed during discovery".
// - No statistics, prices, testimonials, certifications or guarantees about Clickmasters. Third-party facts
//   (laws, guidance, research, vendor terms) are dated in the copy and sourced in
//   content/seo-content/products-industry-specific-ai-automation-seo/06. Most are carried from the industry packages.
// - Monitoring after launch: "scope and terms are agreed per project". The client owns automations, accounts
//   and documentation and pays usage costs directly.
//
// Keyword ownership (content/seo-content/products-industry-specific-ai-automation-seo/05): this page owns
// "industry-specific AI solutions", "industry-specific AI automation", "vertical AI automation", "AI automation
// for regulated industries" and "vertical AI vs custom automation". Each /industries page owns
// "AI automation for <sector>"; the children own medical practice automation / AI healthcare automation,
// real estate automation software, AI logistics automation, AI education automation and legal workflow
// automation. None of those terms is used in this page's title or headings.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. howItWorks/benefits/whyUs intros and every point or item description are plain
// text. Every link used is listed in `internalLinks`.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const INDUSTRY_SPECIFIC_AI_AUTOMATION_PATH = '/products/industry-specific-ai-automation';

export const industrySpecificAiAutomationSeo: HubSeo = {
  name: 'Industry-Specific AI Automation',
  path: INDUSTRY_SPECIFIC_AI_AUTOMATION_PATH,
  title: 'Industry-Specific AI Solutions for Operations | Clickmasters',
  description:
    'Industry-specific AI solutions: what changes by sector, when a vertical AI product fits, the rules that apply and which sector page to read first.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'Industry-Specific AI Automation', path: INDUSTRY_SPECIFIC_AI_AUTOMATION_PATH },
  ],
};

export const industrySpecificAiAutomationKeywords = [
  'industry-specific AI solutions',
  'industry-specific AI automation',
  'vertical AI automation',
  'vertical AI vs custom automation',
  'AI automation for regulated industries',
  'sector-specific workflow automation',
  'industry AI use cases',
  'why industry matters for AI automation',
  'AI rules by industry',
];

// Contextual internal links used in the copy below (targets checked against content slugs, 9 Dec 2026).
export const internalLinks = [
  { anchor: 'industry pages', href: '/industries', section: 'What Are Industry-Specific AI Solutions?' },
  { anchor: 'browse solutions by business function', href: '/solutions', section: 'What Are Industry-Specific AI Solutions?' },
  { anchor: 'AI healthcare automation for practices and clinics', href: '/products/industry-specific-ai-automation/ai-healthcare-automation', section: 'The Five Sector Pages' },
  { anchor: 'real estate automation built on your CRM', href: '/products/industry-specific-ai-automation/ai-real-estate-automation', section: 'The Five Sector Pages' },
  { anchor: 'AI logistics automation for freight and 3PL teams', href: '/products/industry-specific-ai-automation/ai-logistics-automation', section: 'The Five Sector Pages' },
  { anchor: 'education administration automation', href: '/products/industry-specific-ai-automation/ai-education-automation', section: 'The Five Sector Pages' },
  { anchor: 'legal workflow automation for firms and in-house teams', href: '/products/industry-specific-ai-automation/ai-legal-automation', section: 'The Five Sector Pages' },
  { anchor: 'AI automation for healthcare organizations', href: '/industries/ai-automation-for-healthcare', section: 'Product Pages and Industry Pages' },
  { anchor: 'AI automation for real estate', href: '/industries/ai-automation-for-real-estate', section: 'Product Pages and Industry Pages' },
  { anchor: 'AI automation for law firms', href: '/industries/ai-automation-for-law-firms', section: 'Product Pages and Industry Pages' },
  { anchor: 'e-commerce businesses', href: '/industries/ai-automation-for-ecommerce', section: 'Sectors Without a Product Page' },
  { anchor: 'SaaS companies', href: '/industries/ai-automation-for-saas', section: 'Sectors Without a Product Page' },
  { anchor: 'accounting firms', href: '/industries/ai-automation-for-finance-accounting', section: 'Sectors Without a Product Page' },
  { anchor: 'professional services firms', href: '/industries/ai-automation-for-professional-services', section: 'Sectors Without a Product Page' },
  { anchor: 'marketing agencies', href: '/industries/ai-automation-for-marketing-agencies', section: 'Sectors Without a Product Page' },
  { anchor: 'general AI automation for business', href: '/products/general-ai-automation', section: 'Sectors Without a Product Page' },
  { anchor: 'AI document and data intelligence', href: '/products/ai-document-data-intelligence', section: 'What We Build' },
  { anchor: 'AI voice agents', href: '/solutions/ai-voice-agents', section: 'The Rules That Change by Sector' },
  { anchor: 'AI chatbots', href: '/solutions/ai-chatbots', section: 'The Rules That Change by Sector' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'Data Boundaries' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Connecting Your Sector’s Core Systems' },
] as const;

export const industrySpecificAiAutomation: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 3 },

  hero: {
    badge: 'Industry-Specific AI Automation',
    heading: 'Industry-Specific AI Solutions Built Around Your Sector’s Rules',
    accentWords: 3,
    subheading:
      'A booking reminder at a clinic and a showing reminder at a brokerage use the same kind of workflow. What differs is everything around it: who may see the data, who must approve the next step, which system holds the record and which rules apply. Clickmasters designs for those differences from the start, inside the tools your sector already uses.',
    primaryCta: { text: 'Book a Free Industry Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/industry-specific-ai-automation/og.webp',
    imageAlt:
      'Industry-specific AI solutions by Clickmasters: the same automation building blocks configured for each sector’s data, approvals, systems and rules',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Healthcare administration', 'Real estate pipelines', 'Freight and 3PL offices', 'School admissions offices', 'Law firm intake', 'People approve the decisions'],
  },

  intro: {
    eyebrow: 'What It Is',
    heading: 'What Are Industry-Specific AI Solutions?',
    paragraphs: [
      'Industry-specific AI solutions are automations, AI assistants and system connections designed around one sector’s workflows, data rules, approval points and core software, rather than generic templates. Underneath, they use the same building blocks as any automation: workflows, AI that reads and drafts, chat and voice assistants, document extraction and integrations. What makes them industry-specific is the configuration around those blocks: which data a workflow may touch, where a person must decide, which system is the record and which law or professional rule shapes the build.',
      'This page is the overview of our sector range. It explains what changes from one sector to the next, when a vertical AI product built for your industry is the better buy, the rules that matter most in each sector as of December 2026, and which page to read next. The five sector pages below describe the workflows we build for healthcare practices, real estate teams, freight and 3PL offices, schools and colleges, and law firms. Our [industry pages](/industries) cover eight sectors at the level of the whole business. If you would rather start from a job, such as lead handling, support or reporting, you can [browse solutions by business function](/solutions).',
      'We are an automation agency, not a vertical software vendor. We do not replace your EHR, CRM, transport management system or practice management software. We build in your accounts, around those systems, and hand over the workflows and documentation.',
    ],
    problems: [
      'A generic automation template ignores who is allowed to see patient, student or client data.',
      'The line between “automation prepares” and “a person decides” sits in a different place in every sector.',
      'Core systems such as an EHR, a TMS or a student information system each connect differently, or not at all.',
      'Referrals, bills of lading, enrollment forms and engagement letters each need their own extraction and checks.',
      'A vertical AI tool was bought, and nobody owns the work that happens before and after it.',
    ],
  },

  explainer: {
    eyebrow: 'Why Sector Matters',
    heading: 'Why the Same Automation Needs Different Rules in Each Sector',
    paragraphs: [
      'Most automation projects draw on a small set of building blocks. A workflow that confirms an appointment, chases a missing document and updates a record looks almost identical in a clinic, a brokerage, a freight office, a school and a law firm. The technology is rarely the hard part.',
      'The hard part is the detail that changes by sector. A clinic’s reminder must not reveal more health information than the patient expects. A law firm’s intake form must avoid collecting so much from a prospective client that it creates a conflict. A school’s enquiry assistant can answer questions about courses but must not decide who is admitted. A freight forwarder’s document workflow must cope with a bill of lading that may now be electronic. Getting those details right before anything is built is what separates sector-specific workflow automation from a generic build.',
    ],
    points: [
      { title: 'Data Sensitivity', description: 'Patient records, student records and client matters carry different expectations from a property enquiry or a shipment status.' },
      { title: 'Approval Points', description: 'Clinical, legal, admissions and financial decisions stay with people; where the line sits changes by sector.' },
      { title: 'Core Systems', description: 'An EHR, a real estate CRM, a TMS, a student information system and matter management each connect differently.' },
      { title: 'Documents and Vocabulary', description: 'Referrals, bills of lading, enrollment forms and engagement letters each need their own fields and checks.' },
      { title: 'Sector Rules', description: 'Health privacy, student privacy, professional conduct, calling and texting rules and trade document law all shape the build.' },
    ],
  },

  features: {
    eyebrow: 'What We Build',
    heading: 'The Building Blocks Behind Every Sector',
    intro:
      'The same building blocks appear in every sector. What we configure for yours is the data each one touches, who approves, which system is updated and how exceptions reach people. Document-heavy work, such as referrals, freight paperwork and enrollment packs, draws on the same reading and checking techniques as our [AI document and data intelligence](/products/ai-document-data-intelligence) range.',
    items: [
      { title: 'Rules-Based Workflows', description: 'Predictable steps such as reminders, follow-ups and record updates, run on triggers your team defines.' },
      { title: 'AI That Reads and Drafts', description: 'Incoming messages and documents are read and replies or summaries drafted for staff to review.' },
      { title: 'Chat and Voice Assistants', description: 'Enquiries and routine calls answered, details captured and anything else passed to a person.' },
      { title: 'Document Extraction', description: 'Key fields pulled from sector documents, checked against your records and flagged when unclear.' },
      { title: 'System Connections', description: 'Data moved between the systems you already run, where they offer an API or integration.' },
      { title: 'Exception Queues', description: 'Anything unusual, sensitive or uncertain goes to a named person with the context attached.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'How a Common Workflow Is Adapted to Your Sector',
    intro:
      'A reminder, an intake form or a document check starts as the same kind of workflow everywhere. These decisions turn it into one that fits your sector.',
    steps: [
      { title: 'Start From the Task', description: 'We pick a repetitive, rules-based task that does not need professional judgment at every step.' },
      { title: 'Limit the Data', description: 'The workflow gets only the fields it needs, with access restricted to the people who should see them.' },
      { title: 'Check the Rules', description: 'The sector rules that affect the task are listed, and the parts that need your adviser’s view are flagged.' },
      { title: 'Set Approval Points', description: 'Sector sign-offs are mapped, so clinical, legal, admissions and financial decisions stay with people.' },
      { title: 'Connect Core Systems', description: 'Sector systems are connected where they offer an API; otherwise the workflow prepares information for staff to enter.' },
      { title: 'Route Exceptions', description: 'Anything unusual reaches a person with context, never a dead end.' },
    ],
  },

  benefits: {
    eyebrow: 'What Changes',
    heading: 'What Designing for Your Sector Changes',
    intro:
      'Designing for the sector from the start avoids the risk and rework of a workflow that ignores its rules.',
    items: [
      { title: 'Clear Sign-Offs', description: 'Every workflow shows where automation prepares and where a person decides.' },
      { title: 'Data Kept in Bounds', description: 'Each workflow touches only the data it needs, in tools that are allowed to hold it.' },
      { title: 'Your Systems Stay in Place', description: 'Automations work around the software your sector already uses instead of replacing it.' },
      { title: 'Fewer Dead Ends', description: 'Exceptions reach a person with context, so nothing stalls silently.' },
      { title: 'Less Rework', description: 'Sector rules are mapped and tested before launch rather than patched afterwards.' },
      { title: 'Vertical Tools Used Well', description: 'Industry products you already own are connected into the workflow, not left as islands.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'Human in the Loop',
    heading: 'Where Automation Prepares and People Decide',
    paragraphs: [
      'In every sector we work in, the same principle holds: automation prepares and people decide. Automation captures, sorts, reads, drafts, reminds and checks. A clinician decides anything clinical, a lawyer anything legal, an admissions officer who is admitted, an agent what is offered, and a manager anything that commits money. What changes is where that line sits and how it is enforced, which is mapped per sector and approved by you before anything is built.',
      'This is not only caution. In several sectors the law or a professional rule already draws the line, as the rules section below shows. A workflow that respects it from the start is easier to defend, easier to explain to staff and easier to change when the rules move.',
    ],
    aiDoes: [
      'Captures and structures incoming requests',
      'Extracts key fields from sector documents',
      'Sends reminders and follow-ups',
      'Drafts routine replies for staff to review',
      'Updates connected systems where an API exists',
      'Flags exceptions to a person with context',
    ],
    peopleDo: [
      'Make clinical, legal and financial decisions',
      'Decide admissions, offers and client commitments',
      'Approve anything sent in the firm’s name on sensitive matters',
      'Handle exceptions and complaints',
      'Approve the plan before anything is built',
    ],
  },

  spotlight: {
    eyebrow: 'Sectors',
    heading: 'The Five Sector Pages',
    paragraphs: [
      'Each sector page walks through the industry AI use cases we build: the workflows, who approves each step, the systems involved and the questions buyers ask. In healthcare, that means the front desk: patient requests, intake, scheduling, reminders, referral paperwork and after-hours calls, with clinical decisions kept with clinicians. Read more about [AI healthcare automation for practices and clinics](/products/industry-specific-ai-automation/ai-healthcare-automation). In real estate, it covers one deal from enquiry and showing to offer, transaction checklist, closing and past-client nurture, built on the CRM you already use. See our page on [real estate automation built on your CRM](/products/industry-specific-ai-automation/ai-real-estate-automation).',
      'In logistics, it is the office side of freight and 3PL: freight documents, shipment status updates, carrier emails, quotes, invoicing and exception alerts, not route optimization or warehouse robotics. Explore [AI logistics automation for freight and 3PL teams](/products/industry-specific-ai-automation/ai-logistics-automation). In education, it is administration only: enquiries, admissions logging, document chasing, enrollment follow-up and staff admin, with no teaching or grading tools. Learn about [education administration automation](/products/industry-specific-ai-automation/ai-education-automation). In legal, it follows the matter from enquiry and conflict-check preparation to engagement and billing admin, with lawyers approving all legal output. Read about [legal workflow automation for firms and in-house teams](/products/industry-specific-ai-automation/ai-legal-automation).',
    ],
    points: [
      { title: 'Healthcare', description: 'Starts with scheduling, intake, reminders and referrals. Front desk staff and clinicians approve.' },
      { title: 'Real Estate', description: 'Starts with lead response, showings and transaction checklists. Agents and transaction coordinators approve.' },
      { title: 'Logistics', description: 'Starts with status updates, freight documents and carrier emails. Operations and billing staff approve.' },
      { title: 'Education', description: 'Starts with enquiries, admissions logging and enrollment follow-up. Admissions and office staff decide.' },
      { title: 'Legal', description: 'Starts with intake, conflict-check preparation and engagement. Lawyers and practice staff approve.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Buy or Build',
      heading: 'Vertical AI Products or Automation Around Your Systems?',
      accentWords: 4,
      paragraphs: [
        'Every sector now has AI products built for it: ambient scribes that draft clinical notes, legal research assistants, leasing assistants for property managers, document tools for freight paperwork, enquiry assistants for schools. Many of the core systems themselves, such as EHRs, practice management and real estate CRMs, are adding AI features. Where one of these products does a specialist job well, buying it is usually better than building the same thing. We do not build ambient scribes or legal research engines.',
        'Two pieces of evidence explain why the work around those tools still matters. A randomized trial of two AI scribes published in NEJM AI in December 2025, covering 238 outpatient physicians, found that one cut the time spent writing notes by 9.5 percent compared with usual care, the other showed no significant change, and clinically significant inaccuracies occurred occasionally, so clinicians still review every note. A Stanford study published in the Journal of Empirical Legal Studies in 2025 found that AI legal research tools from LexisNexis and Thomson Reuters hallucinated between 17 and 33 percent of the time. Vertical AI helps, but it needs review, and it covers one task. The intake before it, the hand-offs after it, the reminders, the paperwork and the record updates in other systems are still manual unless someone connects them. That connecting work is what we build.',
      ],
      points: [
        { title: 'Buy a Vertical Product', description: 'When it does one specialist task well, such as clinical notes or legal research, and fits your systems.' },
        { title: 'Use Your Core System’s AI', description: 'When the feature lives where the work already happens and its limits and costs are acceptable.' },
        { title: 'Build Around Them', description: 'For the intake, hand-offs, reminders, documents and updates that cross several tools.' },
        { title: 'Review Either Way', description: 'Vertical or custom, AI output in a regulated sector is checked by a person before it counts.' },
      ],
    },
    {
      eyebrow: 'The Rules',
      heading: 'AI Rules by Industry, as of December 2026',
      accentWords: 4,
      paragraphs: [
        'Each sector has rules that change how an automation is built. In US healthcare, any vendor that handles protected health information for a practice generally needs a business associate agreement, so the tools in a workflow matter: Zapier says it cannot sign business associate agreements, while OpenAI signs them for its API under specific conditions, including approved endpoints and data-retention settings. In US education, FERPA lets a school treat a contractor as a school official, with access to student records, only if the contractor does work the school would otherwise give its own staff, is under the school’s direct control in how it uses and keeps the records, and follows the rules on passing them on. In law, a lawyer’s professional duties, such as competence and client confidentiality, still apply when AI tools are used, and the lawyer remains responsible for the work. In real estate and any sector that calls or texts customers, the FCC ruled in February 2024 that AI-generated voices count as artificial voices under the TCPA, which is why consent is designed into our [AI voice agents](/solutions/ai-voice-agents). In logistics, the UK’s Electronic Trade Documents Act 2023, in force since 20 September 2023, gives qualifying electronic bills of lading the same legal standing as paper ones, so document workflows must handle both.',
        'In the EU, the AI Act cuts across sectors. Since 2 August 2026, people must be told when they are dealing with an AI system unless it is obvious, which applies to the enquiry assistants and [AI chatbots](/solutions/ai-chatbots) we build. AI used to decide admission to education, recruit staff or assess people’s creditworthiness is classed as high-risk, with those obligations applying from 2 December 2027 after the 2026 amendments. The European Commission’s AI Act Service Desk notes that a tool which informs prospective students, without deciding admission, can fall outside the high-risk category. That is the line our education work keeps to. None of this is legal advice; your adviser should confirm what applies to you.',
      ],
      points: [
        { title: 'Healthcare (US)', description: 'Business associate agreements with every vendor that handles patient information; tools chosen accordingly.' },
        { title: 'Education (US)', description: 'FERPA conditions for sharing student records with contractors; admissions decided by staff.' },
        { title: 'Legal', description: 'Duties of competence and confidentiality apply to AI tools; the lawyer stays responsible.' },
        { title: 'Real Estate and Calls', description: 'AI voices count as artificial under the TCPA since February 2024; consent comes first.' },
        { title: 'Logistics (UK)', description: 'Electronic bills of lading recognised since September 2023; workflows handle paper and electronic.' },
        { title: 'EU, All Sectors', description: 'AI disclosure since August 2026; admissions, hiring and credit AI high-risk from December 2027.' },
      ],
    },
    {
      eyebrow: 'Data Boundaries',
      heading: 'What Each Workflow Is Allowed to Touch',
      accentWords: 4,
      paragraphs: [
        'In AI automation for regulated industries, the safest data is the data a workflow never receives. Before a build, we list every field the workflow needs and remove the rest. A reminder needs a name, a time and a contact preference, not a diagnosis. A freight status update needs a shipment reference, not the customer’s whole account. A law firm’s intake form collects enough to run a conflict check, and no more until the firm decides to take the matter on. Then we check that every tool in the chain is allowed to hold what passes through it: whether a business associate agreement or a data processing agreement is in place, where the data is stored, how long it is kept and whether the AI provider may retain or train on it.',
        'Access follows the same logic. Workflows run under service accounts the business controls, with the narrowest permissions the system allows, and they log what they do. Where a sector or a client contract requires data to stay in a region or on your own servers, the platform is chosen to match. If your organisation needs a written policy on how staff may use AI with sensitive data before any build, our [AI strategy and advisory](/services/ai-strategy-advisory) work covers it. We design with privacy in mind; formal compliance such as HIPAA or FERPA is a shared responsibility that depends on your specific setup and is confirmed for your project.',
      ],
      points: [
        { title: 'Fewest Fields', description: 'Each workflow receives only the data it needs for its task, listed and agreed before the build.' },
        { title: 'Approved Tools Only', description: 'Every tool in the chain is checked for the agreements, storage location and retention your sector requires.' },
        { title: 'Narrow Access', description: 'Service accounts with the least permissions the system allows, and a log of every run.' },
        { title: 'Your Environment Where Needed', description: 'Self-hosted or region-specific platforms when data must stay in a set place.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Worked Example: One Intake Workflow, Three Sectors',
      accentWords: 3,
      paragraphs: [
        'This is an illustration, not a client case. Take one ordinary workflow: a new request arrives through a web form, email or phone call, is captured, checked, routed to the right person and confirmed back to the sender. Here is how it changes for a three-doctor clinic, a ten-lawyer law firm and a freight forwarder with a small office team.',
        'At the clinic, the request is for an appointment. The form asks only for the details needed to book, not symptoms in free text. The workflow suggests slots from the scheduling system where it offers access, and the front desk confirms. Reminders say the time and place but no clinical detail, and every tool that handles the data is covered by an agreement. At the law firm, the request is a new matter. The form collects the names needed for a conflict check and little else, a paralegal runs the check in the practice management system, and a lawyer decides whether to take the matter on before an engagement letter is drafted for their approval. Nothing on the website gives legal advice. At the freight forwarder, the request is a quote. AI reads the email and any attached commercial invoice or packing list into fields, the workflow checks them against the customer record, and an operations coordinator prices and sends the quote. When the shipment moves, status updates go out from the transport management system’s data, and exceptions go to a person.',
        'The building blocks are the same in all three: a form or inbox, AI reading, checks, routing, a person deciding and a confirmation. The data collected, the approver, the system of record and the rules are different in each, and those are the parts that take the time to get right.',
      ],
      points: [
        { title: 'Clinic', description: 'Booking details only, slots suggested, front desk confirms, reminders without clinical detail.' },
        { title: 'Law Firm', description: 'Names for the conflict check first, a lawyer decides on the matter, engagement letter approved by them.' },
        { title: 'Freight Forwarder', description: 'AI reads the request and documents, a coordinator prices the quote, status updates from TMS data.' },
        { title: 'What Is Shared', description: 'Capture, reading, checks, routing, a person deciding and a confirmation back to the sender.' },
      ],
    },
    {
      eyebrow: 'Which Page to Read',
      heading: 'Product Pages and Industry Pages: Which to Read First',
      accentWords: 4,
      paragraphs: [
        'The site has two kinds of sector page. The five product pages in this range describe the workflows we build for one kind of organisation, step by step, with who approves each one. The industry pages look at a whole sector: where work piles up, the rules in more depth, examples by type of business and how a project runs. Healthcare, real estate and legal have both. Our page on [AI automation for healthcare organizations](/industries/ai-automation-for-healthcare) covers specialty groups, billing teams and the wider rules; [AI automation for real estate](/industries/ai-automation-for-real-estate) covers sales, rentals and property management; and [AI automation for law firms](/industries/ai-automation-for-law-firms) covers practice areas, ethics, courts and client money.',
        'A simple rule: if you know the workflow you want to fix, start with the product page. If you want to understand what automation could do across your organisation first, start with the industry page.',
      ],
      points: [
        { title: 'Medical Practice or Clinic', description: 'Product page for the front desk; industry page for groups, billing and the wider rules.' },
        { title: 'Brokerage or Agent Team', description: 'Product page for one deal on your CRM; industry page for sales, rentals and property management.' },
        { title: 'Law Firm', description: 'Product page for the matter lifecycle; industry page for practice areas, ethics and courts.' },
        { title: 'Freight, 3PL or Carrier Office', description: 'Product page for documents, status updates, carrier emails and invoicing.' },
        { title: 'School, College or Training Provider', description: 'Product page for enquiries, admissions administration and enrollment follow-up.' },
      ],
    },
    {
      eyebrow: 'Other Sectors',
      heading: 'Sectors Without a Product Page',
      accentWords: 3,
      paragraphs: [
        'Several sectors we work with are covered by an industry page rather than a product page in this range. We have written about automation for [e-commerce businesses](/industries/ai-automation-for-ecommerce), [SaaS companies](/industries/ai-automation-for-saas), [accounting firms](/industries/ai-automation-for-finance-accounting), [professional services firms](/industries/ai-automation-for-professional-services) and [marketing agencies](/industries/ai-automation-for-marketing-agencies). Each explains what to automate first, the rules that apply and the mistakes to avoid.',
        'If your work is not tied to one industry, or your sector is not listed, our category on [general AI automation for business](/products/general-ai-automation) is organised by situation instead. The method is the same either way: we map your workflows, data and approval points, then build inside your tools.',
      ],
      points: [
        { title: 'E-commerce', description: 'Store, order, returns and support workflows, with stock and payments left to dedicated apps.' },
        { title: 'SaaS', description: 'Revenue operations, onboarding, support and customer success workflows.' },
        { title: 'Accounting Firms', description: 'Client onboarding, document chasing, suggested coding and deadline workflows.' },
        { title: 'Professional Services', description: 'Proposals, project starts, time capture and billing admin for consultancies and firms.' },
        { title: 'Marketing Agencies', description: 'Client onboarding, reporting and account admin for agencies.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When Industry-Specific Automation Is Not the Right Project',
      accentWords: 4,
      paragraphs: [
        'Some requests need a different kind of help. If the task is a clinical, legal, admissions or credit decision, we will not automate the decision; we can prepare the information for the person who makes it. If what you need is a specialist product, such as an ambient scribe, a legal research engine, route optimization or warehouse robotics, buy the product, and we can connect it to your other systems. If your core system is the problem, choosing and implementing a new EHR, practice management system, TMS or student information system comes first, and that is not our work.',
        'We also do not give legal, clinical or compliance advice, certify compliance or sign up to obligations that only your organisation can hold. Where a workflow would need any of these, the audit says so and suggests the right kind of help.',
      ],
      points: [
        { title: 'Automated Decisions About People', description: 'Clinical, legal, admissions, hiring and credit decisions stay with qualified people.' },
        { title: 'Specialist Products', description: 'Scribes, research engines, route optimization and robotics are bought, then connected.' },
        { title: 'Wrong Core System', description: 'Selecting or replacing an EHR, TMS, SIS or practice management system comes first.' },
        { title: 'Advice and Certification', description: 'Legal, clinical and compliance advice and certification are outside our scope.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who Industry-Specific AI Solutions Are For',
    items: [
      { title: 'Medical Practices and Clinics', description: 'Practice owners and office managers whose front desk runs on repeat administrative tasks.' },
      { title: 'Brokerages and Real Estate Teams', description: 'Owners and team leads who want their existing CRM to carry more of the deal admin.' },
      { title: 'Freight Forwarders, 3PLs and Carriers', description: 'Operations and office managers buried in documents, status questions and carrier emails.' },
      { title: 'Schools, Colleges and Training Providers', description: 'Admissions and administrative teams handling enquiries, enrollment and staff admin.' },
      { title: 'Law Firms and In-House Teams', description: 'Practice staff managing intake, engagement, client updates and billing admin.' },
      { title: 'Teams With a Vertical AI Tool', description: 'Organisations that bought a sector AI product and need the work around it connected.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Connecting Your Sector’s Core Systems',
    paragraphs: [
      'Sector automations connect to your core industry software where your system offers an API or integration, which we confirm during discovery. Some sectors have common standards: developers of certified US health IT had to give their customers a standardised FHIR-based API by 31 December 2022, and in real estate the RESO Web API is the current standard for MLS data, with RESO describing the older RETS standard as deprecated and no longer supported. Access still depends on your vendor, your contract and your licence, so we do not promise any named EHR, TMS, student information system or practice management connection as standard. Where no usable connection exists, the workflow prepares information for staff to enter.',
      'Around those systems, we build inside your accounts with the automation platforms, CRMs, AI models and communication tools you already use. Where sector data needs to flow into a data warehouse or between many systems at volume, our [data and integration](/services/data-and-integration) work covers it.',
    ],
    groups: [
      { label: 'Sector Systems (Where an API Exists)', items: ['EHR and practice management', 'Real estate CRMs and MLS feeds', 'TMS', 'Student information systems', 'Matter management'] },
      { label: 'Automation Platforms', items: ['Zapier', 'Make', 'n8n'] },
      { label: 'CRMs', items: ['Follow Up Boss', 'HubSpot', 'Salesforce', 'Zoho', 'GoHighLevel'] },
      { label: 'AI Models', items: ['OpenAI', 'Anthropic Claude', 'Google Gemini', 'Open-source models'] },
      { label: 'Communication', items: ['Gmail', 'Outlook', 'Slack', 'Microsoft Teams', 'Twilio'] },
      { label: 'Connections', items: ['REST APIs', 'FHIR APIs', 'Webhooks', 'SQL databases'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'What Stays the Same in Every Sector',
    intro: 'Sector rules change, but how we work does not.',
    items: [
      { title: 'People Decide', description: 'Clinical, legal, admissions and financial decisions stay with qualified people, and exceptions reach them with context.' },
      { title: 'Rules Mapped First', description: 'The sector rules that affect each task are listed before the build, and the questions for your adviser flagged.' },
      { title: 'We Build Inside Your Tools', description: 'Automations run in your accounts and connect the systems you already use.' },
      { title: 'Vertical Tools Respected', description: 'Where a sector product does a job well, we connect it rather than rebuild it.' },
      { title: 'Privacy Designed In', description: 'Fewest fields, approved tools and narrow access. Formal compliance is a shared responsibility confirmed for your project.' },
      { title: 'You Own the Result', description: 'You own the automations, accounts and documentation, and pay platform and AI usage costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How an Industry Automation Project Runs',
    intro:
      'Every sector follows the same six steps, adapted to its rules. Each has a gate: you approve the process map, the data list, the approval points and the tools before anything is built.',
    steps: [
      { title: 'Discovery', description: 'We learn how the work is done today, which systems hold the data, which offer an API and which vertical tools you already use.' },
      { title: 'Strategy and Mapping', description: 'Triggers, data fields, decision points, integrations, sector rules and approval points are mapped and agreed.' },
      { title: 'Development', description: 'We build in your accounts and tools, with AI steps only where text or documents need reading.' },
      { title: 'Testing', description: 'We test edge cases and failure scenarios that matter in your sector, with realistic but safe test data.' },
      { title: 'Deployment', description: 'The automation goes live in your environment in stages, with documentation and access handed over.' },
      { title: 'Monitoring and Improvement', description: 'Monitoring and improvement after launch is part of our process; scope and terms are agreed per project.' },
    ],
    note: 'A good first project is repetitive, follows rules and does not need professional judgment at every step.',
  },

  cta: {
    bandHeading: 'Not sure which workflows to start with?',
    heading: 'Find Out What’s Worth Automating in Your Sector',
    description:
      'A good first project is repetitive, follows rules and does not need judgment at every step. The free audit reviews your processes, systems and the rules that apply, and identifies that first project with you, with no obligation to proceed.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  related: {
    eyebrow: 'Sector Pages',
    heading: 'Explore Automation by Sector',
    intro: 'Each sector page covers workflows, approval points, integrations and FAQs for that industry.',
    items: [
      { title: 'AI Healthcare Automation', description: 'Front desk, intake, scheduling, reminders, referrals and after-hours calls for practices and clinics.', href: '/products/industry-specific-ai-automation/ai-healthcare-automation' },
      { title: 'AI Real Estate Automation', description: 'Lead response, showings, transaction checklists and nurture, built on your existing CRM.', href: '/products/industry-specific-ai-automation/ai-real-estate-automation' },
      { title: 'AI Logistics Automation', description: 'Freight documents, status updates, carrier emails and invoicing for forwarders, 3PLs and carriers.', href: '/products/industry-specific-ai-automation/ai-logistics-automation' },
      { title: 'AI Education Automation', description: 'Admissions enquiries, enrollment follow-up, scheduling and staff admin for schools and colleges.', href: '/products/industry-specific-ai-automation/ai-education-automation' },
      { title: 'AI Legal Automation', description: 'Intake, conflict-check preparation, engagement letters and billing admin for law firms.', href: '/products/industry-specific-ai-automation/ai-legal-automation' },
    ],
  },

  faqHeading: 'Industry-Specific AI Solutions: Common Questions',
  faqSideText: 'Not sure whether your sector’s workflows are a good fit? Book a free audit and we will check with you.',
  faqs: [
    {
      question: 'What are industry-specific AI solutions?',
      answer:
        'They are automations, AI assistants and system connections designed around one sector’s workflows, data rules, approval points and core software. The building blocks are the same as any automation; the configuration around them is what makes them fit the sector.',
    },
    {
      question: 'Why does industry matter for AI automation?',
      answer:
        'Industry decides who may see the data, who must approve each step, which systems need to connect and which rules apply. A workflow that ignores those creates risk and rework. Designing for the sector from the start avoids that.',
    },
    {
      question: 'Which industries benefit most from AI automation?',
      answer:
        'Any sector with repetitive, rules-based administrative work, which is why healthcare practices, real estate teams, freight offices, schools and law firms are common starting points. The deciding factor is the task rather than the industry.',
    },
    {
      question: 'Should we buy a vertical AI product or build custom automation?',
      answer:
        'Often both. Buy a vertical product when it does a specialist task well, such as drafting clinical notes. Build automation for the work around it: intake, hand-offs, reminders, documents and updates across your other systems.',
    },
    {
      question: 'Is industry-specific automation more expensive than general automation?',
      answer:
        'Not necessarily. Cost depends on scope, the number of systems, the platforms and AI usage, which you pay for directly. Sector rules can add mapping and testing work, and the free audit helps scope that before you commit.',
    },
    {
      question: 'How do you handle regulated data?',
      answer:
        'Each workflow receives only the fields it needs, runs in tools that are allowed to hold that data, and uses narrow access with logging. We design with privacy in mind; formal compliance such as HIPAA or FERPA is a shared responsibility that depends on your setup and is confirmed for your project.',
    },
    {
      question: 'Can AI make decisions in regulated sectors?',
      answer:
        'Not in our builds. AI captures, reads, drafts and checks. Clinical, legal, admissions, hiring and credit decisions stay with qualified people, and in several sectors the law or professional rules already require that.',
    },
    {
      question: 'Do sector automations connect to our core industry software?',
      answer:
        'Where your system offers an API or integration, which we confirm during discovery. We do not promise any named EHR, TMS, student information system or practice management connection as standard. Without one, the workflow prepares information for staff to enter.',
    },
    {
      question: 'Does the EU AI Act affect industry automation?',
      answer:
        'Yes, in two main ways. People must be told when they are dealing with an AI system unless it is obvious, and AI used for decisions such as admissions, hiring or creditworthiness is high-risk. Our builds keep those decisions with people.',
    },
    {
      question: 'What is the difference between your product pages and industry pages?',
      answer:
        'Product pages describe the workflows we build for one kind of organisation, step by step. Industry pages look at a whole sector: where work piles up, the rules in depth and how a project runs. Start with the product page if you know the workflow.',
    },
    {
      question: 'What if my industry isn’t listed here?',
      answer:
        'We also work with e-commerce, SaaS, accounting firms, professional services and marketing agencies, and the same method applies elsewhere: we map your workflows, data and approval points, then build inside your tools.',
    },
    {
      question: 'How do we get started?',
      answer:
        'Book a free audit. We review your processes, systems and the rules that apply, agree the first workflow and send a written quote covering scope, platforms, deliverables, usage costs and timeline.',
    },
  ],
};
