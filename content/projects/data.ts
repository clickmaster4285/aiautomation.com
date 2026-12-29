// content/projects/data.ts
// The four concept projects (/projects/*): card data, and which of them each page shows.
// Kept separate from the full page copy (content/projects/index.ts) so other pages load only this small file.
//
// STATUS: these are solution designs, not client work. Keep the "Concept project" label on every card and page
// until a build is live and its results are measured. Do not add client names, results or percentages.

export const PROJECT_LABEL = 'Concept project';

export const PROJECTS_DISCLAIMER =
  'These are concept designs and reference implementations that show what an AI automation can look like. They are not client case studies. Features, integrations and outcomes depend on the final scope and on your own systems.';

export type ProjectSlug = 'leadflow-ai' | 'supportiq' | 'docuflow-ai' | 'voicedesk-ai';

export type ProjectCard = {
  slug: ProjectSlug;
  name: string;
  kind: string;
  problem: string;
  design: string;
  /** Short workflow strip on the card. */
  flow: string[];
  /** Where a person stays in charge. */
  control: string;
};

export const PROJECT_CARDS: Record<ProjectSlug, ProjectCard> = {
  'leadflow-ai': {
    slug: 'leadflow-ai',
    name: 'LeadFlow AI',
    kind: 'Lead qualification and CRM follow-up',
    problem: 'Leads arrive from several places, get copied into the CRM by hand and wait for a reply.',
    design: 'Captures each enquiry, summarizes it, scores it against your rules, updates the CRM and assigns an owner.',
    flow: ['Capture', 'Qualify', 'CRM', 'Book'],
    control: 'Unclear or high-value leads go to a salesperson.',
  },
  supportiq: {
    slug: 'supportiq',
    name: 'SupportIQ',
    kind: 'Customer support assistant',
    problem: 'Agents answer the same delivery and returns questions while customers repeat themselves.',
    design: 'Answers from approved articles, looks up orders for verified customers and opens tickets with full context.',
    flow: ['Ask', 'Verify', 'Answer', 'Hand off'],
    control: 'Refunds and account changes need a person to approve them.',
  },
  'docuflow-ai': {
    slug: 'docuflow-ai',
    name: 'DocuFlow AI',
    kind: 'Invoice and document processing',
    problem: 'Finance staff key in invoices, chase approvals by email and find duplicates too late.',
    design: 'Reads each document, checks totals and purchase orders, routes it for approval and posts it to accounting.',
    flow: ['Receive', 'Extract', 'Approve', 'Post'],
    control: 'Nothing is posted until an authorized person approves it.',
  },
  'voicedesk-ai': {
    slug: 'voicedesk-ai',
    name: 'VoiceDesk AI',
    kind: 'Voice receptionist and booking',
    problem: 'Calls are missed when staff are busy or closed, and bookings are typed in twice.',
    design: 'Answers calls, collects the details, checks the live calendar and books, moves or cancels appointments.',
    flow: ['Answer', 'Understand', 'Book', 'Confirm'],
    control: 'Callers can ask for a person at any point.',
  },
};

export const PROJECT_SLUGS = Object.keys(PROJECT_CARDS) as ProjectSlug[];
export const projectPath = (slug: ProjectSlug) => `/projects/${slug}`;

const L: ProjectSlug = 'leadflow-ai';
const S: ProjectSlug = 'supportiq';
const D: ProjectSlug = 'docuflow-ai';
const V: ProjectSlug = 'voicedesk-ai';

/** Most relevant projects per page. Product pages fall back to their category's entry. */
const BY_PATH: Record<string, ProjectSlug[]> = {
  '/services/ai-automation': [L, S, D, V],
  '/services/ai-workflow-automation': [L, D],
  '/services/business-process-automation': [D, L],
  '/services/robotic-process-automation': [D],
  '/services/ai-reporting-automation': [D, L],
  '/services/data-and-integration': [D, S],
  '/services/ai-agents-and-assistants': [S, V],
  '/services/ai-agent-development': [L, S],
  '/services/ai-chatbots': [S, V],
  '/services/ai-voice-agents': [V, L],
  '/services/ai-knowledge-assistants': [S],
  '/services/ai-lead-generation': [L, V],
  '/services/business-growth-automation': [L, V],
  '/services/ai-strategy-advisory': [L, S, D, V],
  '/services/custom-ai-development': [L, S, D, V],

  '/solutions/ai-agents': [L, S],
  '/solutions/ai-chatbots': [S],
  '/solutions/ai-voice-agents': [V],
  '/solutions/ai-workflow-automation': [L, D],
  '/solutions/appointment-booking-automation': [V, L],
  '/solutions/business-process-automation': [D, L],
  '/solutions/crm-automation': [L],
  '/solutions/customer-support-automation': [S, V],
  '/solutions/document-automation': [D],
  '/solutions/invoice-automation': [D],
  '/solutions/lead-generation-automation': [L, V],
  '/solutions/marketing-automation': [L],
  '/solutions/reporting-automation': [D, L],
  '/solutions/sales-automation': [L, V],

  '/industries/ai-automation-for-real-estate': [L, V],
  '/industries/ai-automation-for-ecommerce': [S, D],
  '/industries/ai-automation-for-healthcare': [V, D],

  '/products/ai-agents-platforms': [L, S],
  '/products/ai-customer-support': [S, V],
  '/products/ai-document-data-intelligence': [D],
  '/products/ai-ecommerce-automation': [S, D],
  '/products/ai-finance-accounting': [D],
  '/products/ai-hr-recruitment': [D, V],
  '/products/ai-marketing-automation': [L],
  '/products/ai-sales-crm': [L, V],
  '/products/ai-workflow-business-process-automation': [D, L],
  '/products/general-ai-automation': [L, S, D, V],
  '/products/industry-specific-ai-automation': [V, S],
};

// Remaining industry and platform pages, matched on a word in the URL.
const BY_WORD: [RegExp, ProjectSlug[]][] = [
  [/voice|call|receptionist|appointment|booking/, [V]],
  [/chatbot|support|helpdesk|knowledge/, [S]],
  [/invoice|document|finance|accounting|ocr/, [D]],
  [/law|legal/, [D, V]],
  [/saas/, [S, L]],
  [/professional|consult/, [L, D]],
  [/marketing|hubspot|highlevel|lead|sales|crm/, [L, V]],
  [/^\/platforms\//, [L, D]],
  [/^\/industries\//, [L, S]],
];

export function projectsForPath(path: string): ProjectSlug[] {
  if (path.startsWith('/projects')) return [];
  if (BY_PATH[path]) return BY_PATH[path];
  const word = BY_WORD.find(([re]) => re.test(path.startsWith('/products/') ? path.split('/')[3] ?? '' : path));
  if (word) return word[1];
  return BY_PATH[path.split('/').slice(0, 3).join('/')] ?? [];
}
