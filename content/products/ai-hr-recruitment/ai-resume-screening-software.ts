// content/products/ai-hr-recruitment/ai-resume-screening-software.ts
// Copy + SEO for /products/ai-hr-recruitment/ai-resume-screening-software.
// Rewritten 10 December 2026. Package: seo-content/products-ai-resume-screening-software-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - People policy (same as the /products/ai-hr-recruitment parent and /industries/ai-automation-for-professional-
//   services): AI never scores, ranks, shortlists or rejects candidates and never makes a decision about a person.
//   This page is an honest BUYER'S GUIDE to AI resume screening software: what the tools actually do (parse, match,
//   score, rank, knock out, auto-advance), the law on screening specifically, bias research, parsing failures,
//   prompt injection in CVs, and what we build instead: criteria and knockout questions written by people, facts
//   pulled into fields with no score or order, every application read by a person, optional anonymised review.
// - The parent owns the broad legal overview; this page covers only what the rules say about screening. Illinois
//   HB 3773 is NOT cited here (ilga.gov could not be reached on 10 Dec 2026). No EEOC claims.
// - Vendor facts are dated and sourced; no vendor prices. No statistics, percentages, testimonials, client names,
//   certifications, compliance claims or guarantees about Clickmasters. Not legal advice. The worked example is an
//   illustration, not a client case.
// - Third-party facts were opened on 10 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts: Greenhouse Talent Matching, AI/ML privacy and unsuccessful resume parse; Workable
//   screening assistant and knock-out questions; LinkedIn Hiring Assistant transparency; Workday HiredScore
//   Candidate Grading and Fast Lane; OWASP LLM01:2025; Bertrand & Mullainathan (AER 2004); Wilson & Caliskan
//   (AIES 2024, arXiv 2407.20371); NYC DCWP AEDT
//   page and FAQ; California Civil Rights Council ADS regulations; Colorado SB26-189; EU AI Act Annex III and
//   Article 113 (as amended); DSIT Responsible AI in recruitment; Equality Act 2010 s.19; UK GDPR Arts 22A–22D.
// - Re-verified 11 Dec 2026. Changes: Wilson & Caliskan wording follows the abstract ("disadvantaged in up to 100% of
//   cases"; publicly available job descriptions); UK GDPR safeguards are Arts 22A–22D (22A only defines terms), in
//   force from 5 Feb 2026; Colorado SB26-189 takes effect 1 Jan 2027 for decisions made from then; Workday Fast Lane
//   advances to hiring manager review; Greenhouse gives match labels. Sackett et al. 2022 REMOVED (no primary source
//   could be reopened). Greenhouse lets customers allow candidates to request manual, non-AI review (30 Nov 2026).
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_RESUME_SCREENING_SOFTWARE_PATH = '/products/ai-hr-recruitment/ai-resume-screening-software';

export const aiResumeScreeningSoftwareSeo: HubSeo = {
  name: 'AI Resume Screening Software',
  path: AI_RESUME_SCREENING_SOFTWARE_PATH,
  title: 'AI Resume Screening Software: A Buyer’s Guide | Clickmasters',
  description:
    'What AI resume screening software really does: scoring, ranking, knockouts and parsing, the law and bias research, and a screening workflow where people decide.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI HR & Recruitment', path: '/products/ai-hr-recruitment' },
    { name: 'AI Resume Screening Software', path: AI_RESUME_SCREENING_SOFTWARE_PATH },
  ],
};

export const aiResumeScreeningSoftwareKeywords = [
  'AI resume screening software',
  'AI resume screening',
  'AI CV screening',
  'automated resume screening',
  'AI candidate ranking',
  'resume parsing',
  'knockout questions',
  'screening criteria for hiring',
  'AI resume screening bias',
  'is AI resume screening legal',
  'prompt injection in resumes',
  'blind resume screening',
  'human review in AI hiring',
  'responsible AI in recruitment',
  'how to screen resumes faster',
  'candidate screening software',
  'keyword matching',
  'what to ask before buying AI resume screening software',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI HR and recruitment automation', href: '/products/ai-hr-recruitment', section: 'What Is AI Resume Screening Software?' },
  { anchor: 'AI recruitment software', href: '/products/ai-hr-recruitment/ai-recruitment-software', section: 'What AI Resume Screening Software Actually Does' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'What AI Resume Screening Software Actually Does' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What We Build Instead' },
  { anchor: 'AI data extraction software', href: '/products/ai-document-data-intelligence/ai-data-extraction-software', section: 'Resume Parsing: Where It Fails' },
  { anchor: 'document automation', href: '/solutions/document-automation', section: 'Resume Parsing: Where It Fails' },
  { anchor: 'intelligent business automation', href: '/products/general-ai-automation/intelligent-business-automation', section: 'Human Review in AI Hiring' },
  { anchor: 'AI agent development', href: '/products/ai-agents-platforms/ai-agent-development', section: 'Prompt Injection in Resumes' },
  { anchor: 'application fraud and fake candidates', href: '/products/ai-hr-recruitment/ai-recruitment-software', section: 'Prompt Injection in Resumes' },
  { anchor: 'AI process optimization', href: '/products/general-ai-automation/ai-process-optimization', section: 'Knockout Questions' },
  { anchor: 'recruitment agencies', href: '/industries/ai-automation-for-professional-services', section: 'Is AI Resume Screening Legal?' },
  { anchor: 'AI interview scheduling software', href: '/products/ai-hr-recruitment/ai-interview-scheduling-software', section: 'How to Screen Resumes Faster Without Ranking Anyone' },
  { anchor: 'AI HR automation', href: '/products/ai-hr-recruitment/ai-hr-automation', section: 'Example: A Care Provider Hiring Support Workers' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Where the Screening Workflow Runs' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Where the Screening Workflow Runs' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Where the Screening Workflow Runs' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'Where the Screening Workflow Runs' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Set Up the Screening Workflow' },
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'How We Set Up the Screening Workflow' },
] as const;

export const aiResumeScreeningSoftware: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 4 },

  hero: {
    badge: 'AI Resume Screening',
    heading: 'AI Resume Screening Software, Explained Honestly',
    accentWords: 2,
    subheading:
      'Most AI resume screening software scores and ranks candidates, and some of it rejects or advances them automatically. This guide explains what the tools actually do, where parsing fails, what the research says about bias, what the law says about screening, and the workflow we build instead: your team writes the criteria and reads every application, and AI only prepares the facts.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See the Screening Workflow', href: '#how-it-works' },
    image: '/images/products/ai-resume-screening-software/og.webp',
    imageAlt:
      'AI resume screening software explained by Clickmasters: scoring, ranking and knockout questions compared with a workflow where people set criteria and read every application',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Criteria written by people', 'Every application read', 'No scores, no ranking', 'Knockouts reviewed', 'Parsing checked', 'Decisions recorded'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is AI Resume Screening Software?',
    paragraphs: [
      'AI resume screening software, also sold as candidate screening or applicant screening software and often built into an applicant tracking system (ATS), reads job applications and helps decide who moves forward. Almost every product does three things: it parses each CV into fields such as job titles, dates and skills; it compares those fields with the job’s requirements; and it presents the result as a score, a grade or an ordered list. Some products go further and reject or advance candidates on their own.',
      'That comparison step is where the risk sits. A score is a judgment about a person, made by software whose reasoning is hard to inspect, and the newest hiring rules are aimed squarely at it. So this page does two things. It explains what AI resume screening and AI CV screening tools really do, using their own documentation. And it sets out what we build instead, inside our wider [AI HR and recruitment automation](/products/ai-hr-recruitment) work: a screening workflow where AI never scores, ranks, shortlists or rejects anyone.',
      'If you are here because you are a candidate wondering how to get past the software, the honest answer from the documentation below is: use a simple, single-column document, avoid putting key details in headers, tables or images, and answer knockout questions carefully.',
    ],
    problems: [
      'A popular role brings more applications than anyone can read properly.',
      'Each reviewer applies slightly different standards.',
      'The tool already in your hiring system offers a match score, and nobody knows how it works.',
      'Knockout questions reject people nobody ever sees.',
      'Designed CVs come out of the parser with empty fields.',
      'Nobody can explain afterwards why one person was turned down.',
    ],
  },

  explainer: {
    eyebrow: 'What the Tools Do',
    heading: 'What AI Resume Screening Software Actually Does',
    paragraphs: [
      'Vendors describe their tools carefully, and the documentation is worth reading in full. Greenhouse says Talent Matching "is designed as assistive AI, not automated decision‑making", that "recruiters and hiring managers remain responsible for all hiring decisions", that it does not automatically advance or reject candidates. It also sorts candidates into match labels, from strong match to limited match, against a calibration, a set of criteria the customer defines and weights; it can be switched off per job, office or department, and customers can let candidates ask for a review without AI. LinkedIn says its Hiring Assistant turns a recruiter’s qualifications into search queries, retrieves and ranks candidates using LinkedIn Recruiter’s standard ranking, and does not make autonomous decisions.',
      'Other features do act on their own. Workday’s documentation for HiredScore describes Candidate Grading, which prioritises candidates by comparing job requirements with their resumes, and Candidate Fast Lane, which can automatically advance top-rated applicants to the hiring manager review stage. Workable describes its screening assistant as a first pass to help filter out candidates without the basic required skill set.',
      'Matching itself comes in two kinds. The older kind is keyword matching: filters in an applicant tracking system look for the exact words in the advert, so someone who writes “client support” where the advert says “customer service” can be missed. Newer tools use language models to infer related skills, which misses fewer people but is harder to inspect, because the reason for a match is no longer a word you can point to.',
      'So AI candidate ranking, scoring or grading is the norm, even where the final decision is formally a person’s. That matters because people tend to follow a ranked list. If you already have one of these tools, switching the matching on or off is your decision, ideally made with an AI use policy written first, which our [AI strategy and advisory](/services/ai-strategy-advisory) work can help with. The wider hiring pipeline, from posting to offer, is covered on our [AI recruitment software](/products/ai-hr-recruitment/ai-recruitment-software) page.',
    ],
    points: [
      { title: 'Parse', description: 'The CV is read into fields: titles, dates, employers, skills, education.' },
      { title: 'Match', description: 'Exact keywords, or skills inferred by a model, compared with the job’s requirements.' },
      { title: 'Score or Grade', description: 'Each candidate gets a number, grade or label.' },
      { title: 'Rank', description: 'Candidates are presented in order, best match first.' },
      { title: 'Act', description: 'Some features reject or advance candidates without a person.' },
    ],
  },

  features: {
    eyebrow: 'What We Build',
    heading: 'What We Build Instead',
    intro:
      'Our screening workflows are [AI workflow automation](/services/ai-workflow-automation) built around your hiring system. AI prepares facts; people read and decide. These eight parts are included in every build.',
    items: [
      { title: 'Criteria Written by People', description: 'The hiring manager writes the requirements in plain language, and HR checks them for anything that could exclude people unfairly.' },
      { title: 'Knockout Questions Reviewed', description: 'Each yes/no question is checked before use; a “no” sends the application to a person, not to a rejected pile.' },
      { title: 'Facts Into Fields, No Score', description: 'AI notes where in the CV each stated fact appears, with the quote. No score, grade or order.' },
      { title: 'Every Application Read', description: 'A person reads each application next to the original document before any decision.' },
      { title: 'Parsing Checked', description: 'Empty or odd fields are flagged, and the original CV is always one click away.' },
      { title: 'Optional Anonymised Review', description: 'Names, photos and contact details hidden at first read, if you choose.' },
      { title: 'Decisions Recorded', description: 'Who decided, when, and the criterion behind it, kept for as long as your rules require.' },
      { title: 'Prompt Injection Guarded', description: 'CV text treated as data, never as instructions, and checked against the original by a person.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'How the Screening Workflow Runs',
    intro: 'Eight steps from a new application to a recorded decision. A person decides at every step that affects a candidate.',
    steps: [
      { title: 'Criteria Agreed', description: 'Requirements written by the hiring manager and checked by HR before the job opens.' },
      { title: 'Application Arrives', description: 'Logged in your hiring system with an acknowledgement sent to the candidate.' },
      { title: 'Document Read', description: 'The CV is read into fields; unreadable layouts are flagged.' },
      { title: 'Facts Noted', description: 'AI notes where each stated fact appears, with a quote. No score, no order.' },
      { title: 'Knockout Answers Shown', description: 'Any “no” answers are shown to the reviewer, never acted on automatically.' },
      { title: 'A Person Reads', description: 'The reviewer reads the application against the criteria, original document alongside.' },
      { title: 'A Person Decides', description: 'Move forward, hold or decline, recorded with the reason and the reviewer’s name.' },
      { title: 'Candidate Told', description: 'A message drafted by AI and approved by a person, sent promptly.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'What This Approach Gives Your Hiring Team',
    intro:
      'The time saved comes from admin and preparation, not from handing judgment to software. That keeps the speed and removes most of the risk.',
    items: [
      { title: 'Consistent Criteria', description: 'Every reviewer reads against the same written requirements.' },
      { title: 'Faster Reading', description: 'Facts are laid out next to each criterion, so the reviewer checks rather than hunts.' },
      { title: 'No Hidden Rejections', description: 'Nobody is turned down by a rule or a score that no person saw.' },
      { title: 'Explainable Decisions', description: 'Each decision has a named person and a written criterion behind it.' },
      { title: 'Fewer Lost Candidates', description: 'Acknowledgements and replies go out promptly, so good people do not drift away.' },
      { title: 'Lower Exposure', description: 'No automated sorting of people means fewer of the tools the newest rules target.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'Human Review in AI Hiring That Is Real',
    paragraphs: [
      'Human review in AI hiring only works if the person is actually judging, not confirming. Research on automation bias, covered on our [intelligent business automation](/products/general-ai-automation/intelligent-business-automation) page, shows that people tend to go along with an automated suggestion, and a ranked list is a strong suggestion. That is the main reason we leave scores and order out altogether: a reviewer with no ranking to follow has to read.',
      'There is also a better use for the time saved. Screening only decides who gets to the next stage, where people meet the candidate. Making screening fair and consistent, and spending the saved hours on well-prepared, structured interviews with the same questions for everyone, is the stronger approach.',
    ],
    aiDoes: [
      'Reads CVs and cover letters into fields',
      'Notes where each stated fact appears, with a quote',
      'Flags documents it could not read properly',
      'Hides names and photos for anonymised review',
      'Drafts acknowledgements and replies',
      'Logs every step in your hiring system',
    ],
    peopleDo: [
      'Write and check the criteria',
      'Approve every knockout question',
      'Read every application',
      'Decide who moves forward, waits or is declined',
      'Approve every message to a candidate',
      'Review outcomes for unfair patterns',
    ],
  },

  spotlight: {
    eyebrow: 'Bias',
    heading: 'AI Resume Screening Bias: What the Research Shows',
    paragraphs: [
      'Bias in screening did not start with AI. In a well-known field experiment published in the American Economic Review in 2004, Marianne Bertrand and Sendhil Mullainathan sent fictitious resumes to job adverts in Boston and Chicago, and resumes with White-sounding names received substantially more callbacks than identical ones with Black-sounding names. People screening CVs carry bias, and any system trained on their past decisions can learn it.',
      'Language models are not neutral either. Kyra Wilson and Aylin Caliskan, in a study presented at the AAAI/ACM Conference on AI, Ethics, and Society in 2024, tested how retrieval models ranked the same resumes with different names against publicly available job descriptions in nine occupations. They found the models significantly favoured White-associated names, and that Black men were disadvantaged in up to 100% of cases, depending on the test. The study tested a particular kind of model, so the results do not transfer automatically to every product, but they show why AI resume screening bias has to be tested, not assumed away.',
      'This is why we do not build tools that compare candidates. Where AI only notes where a stated fact appears in a document, there is far less room for a name or a postcode to shift the result, and a person still reads the whole application. Outcomes are reviewed for unfair patterns all the same, because criteria and reviewers can carry bias too.',
    ],
    points: [
      { title: 'People Carry Bias', description: 'Identical CVs drew different responses depending on the name.' },
      { title: 'Models Can Learn It', description: 'Retrieval models favoured some names over others in published tests.' },
      { title: 'Comparison Is the Risk', description: 'Scoring and ranking people is where bias does the most harm.' },
      { title: 'Facts, Not Judgments', description: 'AI notes where facts appear; a person judges.' },
      { title: 'Outcomes Reviewed', description: 'Patterns in decisions checked, whoever made them.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Before You Buy',
      heading: 'Questions to Ask Before Buying AI Resume Screening Software',
      accentWords: 4,
      paragraphs: [
        'If you are choosing a tool, or deciding whether to switch on the one already in your applicant tracking system, a handful of questions separate a careful product from a risky one. Ask for the answers in writing, from the vendor’s documentation rather than the sales presentation.',
        'First, what does it do without a person? Some features only label or order candidates; others, such as knockout rules and automatic advancing, act on their own. Second, what evidence sits behind each result: can a reviewer see which part of the CV matched which requirement, or only a score? Third, is there a recent bias audit, who carried it out, and does it cover the places you hire? New York City requires employers to publish a summary of one before using such a tool. Fourth, what happens to CVs it cannot read, and does an empty field count against the candidate? Fifth, is your candidates’ data used to train the vendor’s models, and where is it stored?',
        'Finally, test it before relying on it. Run a recently closed role through the tool and compare its output with the decisions your team actually made, paying most attention to strong candidates it marked down. If you cannot see why it disagreed, you will not be able to explain a decision to a candidate either.',
      ],
      points: [
        { title: 'What Acts Alone?', description: 'Labels and order, or rejections and advances with no person involved.' },
        { title: 'Evidence per Criterion', description: 'The part of the CV behind each result, not just a number.' },
        { title: 'Bias Audit', description: 'How recent, by whom, and for the places you hire.' },
        { title: 'Unreadable CVs', description: 'What happens to them, and whether empty fields count against anyone.' },
        { title: 'Data and Training', description: 'Whether candidate data trains the vendor’s models, and where it is stored.' },
        { title: 'Test on a Closed Role', description: 'Compare its output with the decisions your team made.' },
      ],
    },
    {
      eyebrow: 'The Law',
      heading: 'Is AI Resume Screening Legal?',
      accentWords: 4,
      paragraphs: [
        'Usually, yes, but screening is exactly what the newer rules describe. New York City’s Department of Consumer and Worker Protection defines an automated employment decision tool as one that uses machine learning, statistical modelling, data analytics or AI, helps employers make employment decisions, and substantially assists or replaces discretionary decision-making. Employers using one must have had a bias audit within the past year, publish a summary of the results and give notice 10 business days before use. California’s Civil Rights Council regulations, in effect since 1 October 2025, list screening resumes for particular terms or patterns as an example of what an automated-decision system can do, and require the related records, including automated-decision system data, to be kept for four years.',
        'Colorado repealed and re-enacted its AI law in 2026; the new act on automated decision-making technology, signed on 14 May 2026, covers consequential decisions including employment, takes effect on 1 January 2027 and applies to decisions made from that date. In the EU, the AI Act lists AI systems intended to analyse and filter job applications and to evaluate candidates as high-risk in Annex III, and as amended in 2026 those rules apply from 2 December 2027. In the UK, the government’s Responsible AI in recruitment guide says bias audits should be repeated at regular intervals once a system is in use, and that reasonable adjustments should be planned before the technology is deployed. The same rules matter to [recruitment agencies](/industries/ai-automation-for-professional-services) screening for clients.',
        'Two further UK rules apply to every screening process, automated or not. Under section 19 of the Equality Act 2010, a provision, criterion or practice that puts people sharing a protected characteristic at a particular disadvantage is indirect discrimination unless it is a proportionate means of achieving a legitimate aim; a knockout question is such a criterion. And Articles 22A to 22D of the UK GDPR, fully in force since 5 February 2026, set safeguards for significant decisions taken without meaningful human involvement. Our parent page covers the wider rules. None of this is legal advice: confirm your obligations with your own advisers.',
      ],
      points: [
        { title: 'New York City', description: 'Automated tools that substantially assist decisions: yearly bias audit, published summary, 10 business days’ notice.' },
        { title: 'California', description: 'Resume screening named as an ADS example; records kept four years; from 1 October 2025.' },
        { title: 'Colorado', description: 'New automated decision-making law signed 14 May 2026; applies to decisions from 1 January 2027.' },
        { title: 'EU AI Act', description: 'Filtering applications and evaluating candidates is high-risk; from 2 December 2027.' },
        { title: 'UK', description: 'Equality Act s.19 on criteria; UK GDPR Arts 22A–22D; DSIT guide on audits and adjustments.' },
      ],
    },
    {
      eyebrow: 'Knockouts',
      heading: 'Knockout Questions: The Rejections Nobody Sees',
      accentWords: 3,
      paragraphs: [
        'Knockout questions are the oldest form of automated resume screening, and they need no AI at all. A yes/no question on the application form, such as “Do you hold a full driving licence?”, rejects anyone who answers no. Workable’s help centre explains the mechanics plainly: knockout questions work only with yes/no questions, a candidate is disqualified if they answer no to at least one of them, and the candidate does not know they have been disqualified.',
        'That silence is the problem. A badly worded question can turn away people who would have qualified: someone whose licence is being renewed, someone with an equivalent qualification from another country, someone who needs a reasonable adjustment. Under UK equality law, a question like this is a criterion that must be justified if it disadvantages a protected group. Good screening criteria for hiring are short, essential and written before the job opens. So in our workflows, knockout questions are written and approved by people, kept to requirements that are genuinely essential, and a “no” sends the application to a reviewer with the answer highlighted, never to an automatic rejection. Untangling which requirements are truly essential is often part of [AI process optimization](/products/general-ai-automation/ai-process-optimization) of the hiring process itself.',
      ],
      points: [
        { title: 'Yes/No Only', description: 'Knockouts are simple rules, applied without judgment.' },
        { title: 'Silent by Default', description: 'Some systems do not tell candidates they were disqualified.' },
        { title: 'Essential Requirements Only', description: 'Each question justified before it is used.' },
        { title: 'Reviewed, Not Rejected', description: 'A “no” goes to a person with the answer highlighted.' },
      ],
    },
    {
      eyebrow: 'Parsing',
      heading: 'Resume Parsing: Where It Fails',
      accentWords: 3,
      paragraphs: [
        'Resume parsing is the step that turns a document into fields, and it fails more often than vendors suggest. Greenhouse’s own help page on unsuccessful parses lists the usual causes: files above 2.5MB, resumes uploaded as images rather than documents, complex layouts with tables, headers and footers, and columned layouts. When that happens, it says, someone has to type the candidate’s details in by hand.',
        'Photographed and scanned CVs, common when people apply from a phone, need optical character recognition (OCR) before parsing can even start, and each step can lose information. The risk is not just extra work. A candidate with a well-designed two-column CV can end up with empty fields, and if a matching tool scores those fields, they score badly for reasons that have nothing to do with them. Our workflows flag empty or odd fields, never treat a missing field as a missing qualification, and always show the reviewer the original document. The extraction itself uses the same methods as our [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software), and the same principle as [document automation](/solutions/document-automation) generally: uncertain items go to a person.',
      ],
      points: [
        { title: 'Large Files', description: 'Some systems will not parse files above a size limit.' },
        { title: 'Images', description: 'A photographed or scanned CV needs OCR first and may not parse at all.' },
        { title: 'Tables, Headers, Columns', description: 'Designed layouts often lose information.' },
        { title: 'Empty Is Not Absent', description: 'A missing field never counts against a candidate.' },
        { title: 'Original Always Shown', description: 'The reviewer reads the real document.' },
      ],
    },
    {
      eyebrow: 'Security',
      heading: 'Prompt Injection in Resumes',
      accentWords: 3,
      paragraphs: [
        'Any tool that asks a language model to evaluate a CV can be manipulated by the CV. The OWASP Top 10 for LLM applications lists prompt injection as its first risk, and one of its example scenarios is exactly this: an attacker uploads a resume with split malicious prompts, and when an LLM is used to evaluate the candidate, the combined prompts manipulate the model’s response. OWASP gives a second, quieter example: an instruction hidden in a job description to catch AI-generated applications can be picked up by an applicant’s own AI tool, flagging someone who never saw it.',
        'Prompt injection in resumes is another reason not to let a model judge candidates. In our workflows the model is only asked to note where stated facts appear, CV text is passed as data rather than as part of the instruction, outputs are limited to a fixed set of fields, and a person checks every noted fact against the original. The same defences apply to any AI that reads untrusted text, which we cover under [AI agent development](/products/ai-agents-platforms/ai-agent-development). CVs written with AI, and applicants who are not who they say they are, are a separate problem, covered under [application fraud and fake candidates](/products/ai-hr-recruitment/ai-recruitment-software).',
      ],
      points: [
        { title: 'OWASP LLM01', description: 'Prompt injection is the top-listed risk for LLM applications.' },
        { title: 'Resume Scenario', description: 'Split prompts in a CV can manipulate an evaluating model.' },
        { title: 'Text as Data', description: 'CV content never becomes part of the instruction.' },
        { title: 'Fixed Outputs', description: 'Only set fields come back, not free judgments.' },
        { title: 'Checked by a Person', description: 'Every noted fact compared with the original.' },
      ],
    },
    {
      eyebrow: 'Anonymised Review',
      heading: 'Blind Resume Screening, If You Want It',
      accentWords: 3,
      paragraphs: [
        'Blind resume screening means the first reader does not see the details most likely to trigger bias: name, photo, address, date of birth and sometimes the names of schools. AI is good at the mechanical part, hiding those details from the reviewer’s view while keeping the original document intact for later stages.',
        'It is an option, not a default, because it has limits. Redaction can miss details, so the first few batches are checked by a person. Some roles need information that redaction would hide, such as a professional registration number. And it only helps if the criteria themselves are fair. We set it up where your team wants it, and the reviewer sees the full application once the first read is done.',
      ],
      points: [
        { title: 'Hidden at First Read', description: 'Name, photo, contact details and date of birth.' },
        { title: 'Original Kept', description: 'The full document remains available for later stages.' },
        { title: 'Redaction Checked', description: 'Early batches reviewed to catch missed details.' },
        { title: 'Your Choice', description: 'Used where it helps, not imposed on every role.' },
      ],
    },
    {
      eyebrow: 'Speed',
      heading: 'How to Screen Resumes Faster Without Ranking Anyone',
      accentWords: 4,
      paragraphs: [
        'Most of the time in screening is not spent judging. It is spent opening attachments, finding the same facts in different layouts, copying details into the hiring system, chasing missing documents and writing replies. That is the part we automate. A reviewer who opens an application and sees each criterion with the matching quote from the CV beside it reads far faster than one starting from a blank PDF, and still reads every application.',
        'The other time sink is what happens after screening: arranging interviews and keeping candidates informed. Replies drafted by AI and approved by a person go out the same day, and interview booking is handled by [AI interview scheduling software](/products/ai-hr-recruitment/ai-interview-scheduling-software) so the people moving forward are not left waiting.',
      ],
      points: [
        { title: 'No Attachments to Open', description: 'The application, fields and quotes in one view.' },
        { title: 'Facts Beside Criteria', description: 'The reviewer checks rather than searches.' },
        { title: 'No Re-Keying', description: 'Details flow into the hiring system automatically.' },
        { title: 'Prompt Replies', description: 'Drafted by AI, approved by a person, sent the same day.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A Care Provider Hiring Support Workers',
      accentWords: 3,
      paragraphs: [
        'This is an illustration of the workflow, not a client case. A home care provider recruits support workers all year, with many applications per advert, most sent from phones as photos or short documents. Two coordinators screen them between other duties, and good applicants often take other jobs before they hear back.',
        'The hiring manager writes the criteria: right to work, willingness to work weekends, a driving licence for rural routes, and care experience as desirable but not required. HR changes the driving question, since some routes are walkable, so a “no” is shown to the coordinator rather than rejecting anyone. Each application is logged, acknowledged at once and read into fields; photographed CVs that cannot be read are flagged. The coordinator sees each criterion with the matching quote, reads the application and decides, and the decision and reason are recorded. Successful applicants are invited to book an interview the same day.',
        'Pre-employment checks and onboarding after an offer are handled by the separate workflows described under [AI HR automation](/products/ai-hr-recruitment/ai-hr-automation).',
      ],
      points: [
        { title: 'Criteria', description: 'Written by the hiring manager; one knockout softened by HR.' },
        { title: 'Phones and Photos', description: 'Unreadable CVs flagged, never scored down.' },
        { title: 'Coordinator Decides', description: 'Every application read, every decision recorded.' },
        { title: 'Same-Day Replies', description: 'Acknowledgements and interview invitations go out promptly.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who This Screening Workflow Suits',
    items: [
      { title: 'High-Volume Hiring Teams', description: 'Roles with many applications and a small team to read them.' },
      { title: 'Employers Hiring in Regulated Places', description: 'Teams hiring in New York City, California, Colorado, the EU or the UK.' },
      { title: 'Recruitment Agencies', description: 'Agencies screening for clients who want decisions they can explain.' },
      { title: 'Teams Wary of Vendor Matching', description: 'HR leads unsure about switching on scoring in their hiring system.' },
      { title: 'Small HR Teams', description: 'One or two people screening alongside everything else.' },
      { title: 'Employers Focused on Fair Hiring', description: 'Organisations that want consistent criteria and records.' },
    ],
  },

  integrations: {
    eyebrow: 'Tools',
    heading: 'Where the Screening Workflow Runs',
    paragraphs: [
      'We build the workflow around the hiring system you already use, with [Make](/platforms/make-automation-services), [Zapier](/platforms/zapier-automation-services) or [n8n](/platforms/n8n-automation-services) carrying the steps, and an AI model from OpenAI, Anthropic or Google reading the documents. Each connection depends on your hiring system offering an API or integration, which is confirmed during discovery. Where the connection is complex, it is covered by our [AI integration services](/products/general-ai-automation/ai-integration-services).',
      'If your hiring system already includes AI matching, we can build around it with matching switched off, or leave that choice to you and your advisers. We do not switch on scoring on your behalf.',
    ],
    groups: [
      { label: 'Workflow Platforms', items: ['Make', 'Zapier', 'n8n', 'Power Automate'] },
      { label: 'AI Models', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini'] },
      { label: 'Hiring Systems', items: ['Applicant tracking systems with an API', 'Job board inboxes', 'Careers page forms'] },
      { label: 'Documents', items: ['PDF', 'Word', 'Photos and scans'] },
      { label: 'Messages', items: ['Outlook', 'Gmail', 'SMS where supported'] },
      { label: 'Team Tools', items: ['Microsoft Teams', 'Slack', 'Airtable'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for Resume Screening',
    intro: 'We automate the work around screening and leave every judgment about a person to a person.',
    items: [
      { title: 'No Scores, No Ranking', description: 'AI never scores, ranks, shortlists or rejects a candidate in what we build.' },
      { title: 'Knockouts Reviewed', description: 'No silent rejections; every “no” is seen by a person.' },
      { title: 'Records You Keep', description: 'Decisions, reasons and reviewers recorded in your own systems.' },
      { title: 'Built in Your Tools', description: 'You own the workflows and documentation and pay platform and AI usage costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Set Up the Screening Workflow',
    intro:
      'It starts with a [free automation audit](/free-automation-audit) of how applications reach your team today and what your hiring system already does. The project then follows the six steps of our [AI process automation services](/services/ai-automation), and you approve the design before anything is built.',
    steps: [
      { title: 'Discovery', description: 'Your hiring system, application sources, knockout questions and current screening steps.' },
      { title: 'Strategy and Mapping', description: 'Criteria templates, review screens, records and messages designed for you to approve.' },
      { title: 'Development', description: 'The workflow built in your accounts, with AI limited to fixed fields.' },
      { title: 'Testing', description: 'Past applications run through, including designed CVs and photos, with parsing checked.' },
      { title: 'Deployment', description: 'Live on one role first, with reviewers trained on what the AI can get wrong.' },
      { title: 'Monitoring and Improvement', description: 'Parsing failures, reviewer feedback and outcomes reviewed. Scope and terms are agreed per project.' },
    ],
    note: 'Bring one live job advert, its application questions and a few anonymised past applications to the audit.',
  },

  cta: {
    bandHeading: 'Faster screening, people deciding',
    heading: 'Screen Faster While Your People Decide',
    description:
      'Book a free automation audit and we will show you where screening time goes today, and how to save it without handing any judgment about a candidate to software.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Resume Screening Software: Common Questions',
  faqSideText: 'Unsure whether to switch on the AI matching in your hiring system? Bring it to a free audit and we will walk through what it does.',
  faqs: [
    {
      question: 'What is AI resume screening software?',
      answer:
        'Software that reads job applications, parses them into fields, compares them with a job’s requirements and presents the result as a score, grade or ranked list. Some products also reject or advance candidates automatically.',
    },
    {
      question: 'Does your workflow rank or score candidates?',
      answer:
        'No. AI notes where each stated fact appears in the CV, with a quote, and does nothing else with it. There is no score, grade, order or shortlist. A person reads every application and makes every decision.',
    },
    {
      question: 'Is AI resume screening legal?',
      answer:
        'Usually, but rules apply. New York City requires bias audits and notice for automated tools that substantially assist decisions, California names resume screening as an example of what an automated-decision system does, and the EU AI Act treats filtering applications as high-risk from December 2027. This is not legal advice.',
    },
    {
      question: 'Does AI resume screening software automatically reject candidates?',
      answer:
        'Some features do. Workable’s knockout questions disqualify anyone who answers no to one of them, and Workday’s Candidate Fast Lane can advance top-rated applicants automatically. Greenhouse says its Talent Matching does not advance or reject anyone. Check each feature in the vendor’s documentation.',
    },
    {
      question: 'Is AI resume screening software the same as an ATS?',
      answer:
        'No. An applicant tracking system stores applications and moves them through hiring. Screening compares applications with a job, and is increasingly built into the ATS itself. Our workflows run around your ATS rather than replacing it.',
    },
    {
      question: 'How accurate is AI resume screening?',
      answer:
        'It depends on parsing and on the criteria. Unreadable layouts, photographed CVs and badly worded knockout questions all produce false negatives: good candidates marked down or turned away. Test any tool on a recently closed role before relying on it.',
    },
    {
      question: 'Is AI resume screening biased?',
      answer:
        'It can be. Published research has found language models favouring some names over others when ranking identical resumes, and human screeners show bias too. Tools that compare candidates carry the most risk, which is why we do not build them.',
    },
    {
      question: 'What are knockout questions?',
      answer:
        'Yes/no questions on an application form that can disqualify anyone who answers no. In some systems the candidate is not told. In our workflows, a no sends the application to a person with the answer highlighted, never to an automatic rejection.',
    },
    {
      question: 'Why do some CVs come through with empty fields?',
      answer:
        'Parsers struggle with images, large files, tables, headers, footers and columns. We flag empty or odd fields, never count a missing field against a candidate, and always show the reviewer the original document.',
    },
    {
      question: 'Can someone game an AI screener with hidden text?',
      answer:
        'OWASP lists a scenario where a resume carries split malicious prompts that manipulate a model evaluating it. That is one reason we never let a model evaluate candidates: it only notes facts in fixed fields, and a person checks them.',
    },
    {
      question: 'Can ChatGPT screen resumes?',
      answer:
        'It can be asked to, but that means a model judging people from text it may misread or that may contain injected instructions. We use language models only to note facts into fields, with a person reading every application.',
    },
    {
      question: 'What is blind resume screening?',
      answer:
        'Hiding details such as name, photo, address and date of birth from the first reader. AI can do the hiding while keeping the original intact. Redaction is checked by a person, and the reviewer sees the full application after the first read.',
    },
    {
      question: 'Our hiring system already has AI matching. Should we use it?',
      answer:
        'That is your decision, made with your advisers. Read the vendor’s documentation on how scores are produced and whether anything happens automatically. We can build around it with matching switched off.',
    },
    {
      question: 'How does this make screening faster?',
      answer:
        'By removing the admin: opening attachments, finding facts in different layouts, copying details, chasing documents and writing replies. The reviewer sees each criterion beside the matching quote and still reads every application.',
    },
    {
      question: 'What records are kept?',
      answer:
        'Each decision, the reviewer, the time and the criterion behind it, stored in your own systems for as long as your rules require. California, for example, requires employment records, including automated-decision system data, to be kept for four years.',
    },
  ],
};
