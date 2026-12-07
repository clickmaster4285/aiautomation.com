// content/solution-index.ts
// Service meta index — powers sitemap, search, category listings, and SEO metadata.
// Full render content lives in ./services/<slug>.ts (ServiceContent format).

export interface ServicePage {
  url: string;
  title: string;
  description: string;
  /** Shorter SEO description (≤155 chars); falls back to description. */
  metaDescription?: string;
  primaryKeyword: string;
  keywords: string[];
  category: string;
  internalLinks: string[];
  schemas: string[];
  sections: string[];
  faqs: string[];
  summary: string;
  lastModified: string;
  filePath: string;
}

export const SERVICE_PAGES: ServicePage[] = [
  // ── AI Strategy & Advisory ──
  {
    url: '/services/ai-strategy-advisory',
    title: 'AI Strategy Consulting & Advisory Services | Clickmasters',
    description:
      'Clickmasters helps small and mid-sized businesses find where AI pays off, choose the right route for each idea, set an AI use policy, and prove the plan with one measured first project.',
    metaDescription:
      'AI strategy consulting for small and mid-sized businesses: where AI pays off, which tools fit, an AI use policy and one measured first project.',
    primaryKeyword:
      'AI strategy consulting (owns the "ai consulting services" / "ai consultant" / "ai consulting companies" cluster: 49 keywords, incl. "ai consulting services" 5K bucket at $40)',
    keywords: [
      'ai strategy consulting',
      'ai consulting services',
      'ai consultant for small business',
      'ai readiness assessment',
      'ai roadmap consulting',
    ],
    category: 'ai-strategy-development',
    internalLinks: [
      'AI Automation Agency pillar',
      'Custom AI Development',
      'AI Integration Services',
      'Business Process Automation',
      'Free Automation Audit',
    ],
    schemas: ['Service, FAQPage, BreadcrumbList'],
    sections: [
      'What AI Strategy Consulting Includes',
      'Who Our AI Strategy Consulting Is For',
      'Example: An AI Strategy for a 40-Person Accounting Firm',
      'Why Most AI Efforts Stall, and What the Evidence Says',
      'How We Decide Which AI Ideas Are Worth Doing',
      'Questions to Ask an AI Consultant Before You Hire',
      'How an AI Strategy Engagement Works',
      'AI Governance, Policy and Training for Small Businesses',
      'What AI Strategy Consulting Costs',
      'AI Strategy Consulting FAQs',
    ],
    faqs: [
      'What is AI strategy consulting?',
      'What do AI consulting services include?',
      'Do small businesses need an AI strategy?',
      'What is an AI readiness assessment?',
      'How do you decide which AI ideas to pursue?',
      'Are you vendor-neutral?',
      'Do we need an AI use policy?',
      'What is the difference between an AI consultant and an AI developer?',
      'Can you implement the strategy as well?',
      'How much does AI strategy consulting cost?',
      'How long does an AI strategy engagement take?',
      'What if the answer is that we should not use AI?',
    ],
    summary:
      'AI strategy consulting for small and mid-sized businesses: an inventory of processes, tools, data and current AI use; every idea scored; a route chosen for each (including "not now"); an AI use policy and training; a roadmap with measures and owners; and one first project built and measured.',
    lastModified: '2026-07-10T18:43:15',
    filePath: 'ai-consulting.md',
  },

  // ── AI Lead Generation ──
  {
    url: '/services/ai-lead-generation',
    title: 'AI Lead Generation & Qualification Services | Clickmasters',
    description:
      'Clickmasters builds AI lead generation systems that reply to every inbound enquiry within seconds, qualify and score it, and route it to the right rep, inside your own CRM.',
    metaDescription:
      'AI lead generation services that reply to new enquiries in seconds, qualify and score them, and route them to the right rep, all of it logged in your CRM.',
    primaryKeyword:
      'AI lead generation services ("lead generation automation" belongs to /solutions/lead-generation-automation; "AI lead generation tools" to its product page)',
    keywords: ['ai lead generation services', 'ai lead qualification', 'ai lead generation agency'],
    category: 'ai-agents-and-assistants',
    internalLinks: [
      'AI Automation Agency pillar',
      'AI Sales Automation',
      'AI Chatbots',
      'AI Voice Agents',
      'CRM Automation',
      'Free Automation Audit',
    ],
    schemas: ['Service, FAQPage, BreadcrumbList'],
    sections: [
      'The Uncomfortable Math of Lead Response',
      'What We Build for Lead Generation',
      'What This Replaces',
      'How It Fits Your Stack',
      'Where the Return Shows Up',
      'Why Clickmasters for Lead Generation',
      'Frequently Asked Questions',
    ],
    faqs: [
      'What is AI lead generation?',
      'Does this generate new leads or just handle existing ones?',
      "Will leads know they're talking to an AI?",
      'How is this different from a chatbot?',
      'What does it cost?',
    ],
    summary:
      'Here is the pattern we see in almost every audit: a business spends real money making the phone ring and the forms fill — ads, SEO, referral programs — and then loses a large share of those hard-won leads to slow response and inconsistent follow-up.',
    lastModified: '2026-07-10T18:43:15',
    filePath: 'ai-lead-generation.md',
  },

  // ── AI Reporting Automation ──
  {
    url: '/services/ai-reporting-automation',
    title: 'AI Reporting Automation Services | Clickmasters',
    description:
      'Clickmasters builds reporting automation — recurring reports and live dashboards assembled from your systems automatically, with AI summaries of what changed and why it matters.',
    metaDescription:
      'AI reporting automation services: recurring reports and dashboards built from your systems, checked, sent on schedule, with AI summaries a person reviews.',
    primaryKeyword:
      'AI reporting automation services (the bare term "reporting automation" belongs to /solutions/reporting-automation)',
    keywords: ['ai reporting automation services', 'ai reporting automation', 'automated management reporting'],
    category: 'core-automation',
    internalLinks: [
      'AI Automation Agency pillar',
      'Document & Data Automation',
      'Business Process Automation',
      'CRM Automation',
      'Free Automation Audit',
    ],
    schemas: ['Service, FAQPage, BreadcrumbList'],
    sections: [
      'The Hidden Tax of Manual Reporting',
      'What We Build for Reporting',
      'Accuracy, Honestly Handled',
      'What It Replaces',
      'Frequently Asked Questions',
    ],
    faqs: [
      'What is reporting automation?',
      'Which systems can it report from?',
      'Are the AI summaries reliable?',
      'How is this different from BI tools like Power BI or Looker?',
      'What does it cost?',
    ],
    summary:
      'Manual reporting has a visible cost and two hidden ones. The visible cost is the hours: exporting from three systems, pasting into the spreadsheet, fixing what broke since last week, formatting, distributing.',
    lastModified: '2026-07-10T18:43:15',
    filePath: 'ai-reporting-automation.md',
  },

  // ── Custom AI Development ──
  {
    url: '/services/custom-ai-development',
    title: 'Custom AI Development Services for Business | Clickmasters',
    description:
      'Clickmasters builds custom AI applications for small and mid-sized businesses: scoped to one measurable task, built on your data and systems, tested on your real cases, and handed over with code and accounts in your name.',
    metaDescription:
      'Custom AI development for small and mid-sized businesses: AI applications built on your data and systems, tested on real cases and owned by you.',
    primaryKeyword:
      'custom AI development (cluster: 291 keywords, incl. "ai development companies" 5K bucket at $77 CPC, "ai development services" 5K at $75; "custom AI automation software" belongs to /products/general-ai-automation/custom-ai-automation-software)',
    keywords: [
      'custom ai development',
      'custom ai development services',
      'ai development services',
      'ai application development',
    ],
    category: 'ai-strategy-development',
    internalLinks: [
      'AI Automation Agency pillar',
      'AI Integration Services',
      'AI Agent Development',
      'AI Strategy & Advisory',
      'Free Automation Audit',
    ],
    schemas: ['Service, FAQPage, BreadcrumbList'],
    sections: [
      'What Custom AI Development Includes',
      'Custom AI Applications We Build Most Often',
      'Build, Buy or Integrate: Which Route Fits Your AI Project?',
      'Should You Build Custom AI? Five Questions First',
      'How We Test Custom AI Before and After Launch',
      'How We Build Custom AI: Six Phases, Each With a Gate',
      'Security, Privacy and AI Rules for Custom AI Applications',
      'Ownership, Model Changes and Running Costs',
      'What Custom AI Development Costs',
      'Custom AI Development FAQs',
    ],
    faqs: [
      'What is custom AI development?',
      'What do custom AI development services include?',
      'Should we build custom AI or buy a tool?',
      'Do we need to train our own AI model?',
      'Which AI models do you use?',
      'How do you stop the AI from making things up?',
      "Is our data used to train the AI provider's models?",
      'Who owns the code and the system?',
      'Can custom AI work with our existing software?',
      'How much does custom AI development cost?',
      'How long does it take to build a custom AI application?',
      'What happens when the AI model changes or is retired?',
    ],
    summary:
      'Custom AI development for small and mid-sized businesses: build versus buy checked first; one task with a measure; data, model and integrations designed together; a test set from real cases re-run on every change; security and provider data terms recorded; and code, prompts, test sets and accounts handed over.',
    lastModified: '2026-07-10T18:43:15',
    filePath: 'custom-ai-development.md',
  },
];

// ── Helpers ──
export function getServiceByUrl(url: string): ServicePage | undefined {
  return SERVICE_PAGES.find((page) => page.url === url);
}

export function getServicesByCategory(category: string): ServicePage[] {
  return SERVICE_PAGES.filter((page) => page.category === category);
}

export function getAllCategories(): string[] {
  return Array.from(new Set(SERVICE_PAGES.map((page) => page.category)));
}

export function getServiceRoutes(): string[] {
  return SERVICE_PAGES.map((page) => page.url);
}

export function searchServices(query: string): ServicePage[] {
  const q = query.toLowerCase();
  return SERVICE_PAGES.filter(
    (page) =>
      page.title.toLowerCase().includes(q) ||
      page.description.toLowerCase().includes(q) ||
      page.primaryKeyword.toLowerCase().includes(q) ||
      page.keywords.some((k) => k.toLowerCase().includes(q)) ||
      page.sections.some((s) => s.toLowerCase().includes(q)) ||
      page.faqs.some((f) => f.toLowerCase().includes(q))
  );
}

export default SERVICE_PAGES;