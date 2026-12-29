// components/landingPage/navConfig.ts
// The main navigation: six menus, each a hub link plus grouped links.
//
// Rules for editing (SEO):
// - Link only pages that exist. Check with `node scripts/check-nav-links.mjs <origin>` against a running
//   build: every header link must return 200, be indexable, and have its #fragment on the target page.
// - One link per search intent, and each menu links only its own section:
//   services → /services/*, solutions → /solutions/*, products → /products/*, industries → /industries/*,
//   platforms → /platforms/*. Don't add the same page twice or put one section's pages in another's menu.
// - The Products menu is built from content/products (every live category), so a new product category
//   appears here once its route is live. Give it an icon in PRODUCT_ICONS and a group in PRODUCT_GROUPS.
// - /solutions/<type>/for-<industry> pages are noindexed (lib/solution-indexing.ts); never link them here.
import {
  Workflow,
  Layers,
  RefreshCw,
  Bot,
  BarChart3,
  Code,
  Lightbulb,
  Brain,
  PhoneCall,
  MessageSquare,
  BookOpen,
  Headphones,
  Target,
  TrendingUp,
  Megaphone,
  Database,
  CalendarCheck,
  FileText,
  Plug,
  Mail,
  Receipt,
  Users,
  ScanText,
  ShoppingBag,
  Building2,
  HeartPulse,
  Home,
  Banknote,
  Scale,
  Cloud,
  Briefcase,
  Boxes,
  GitBranch,
  Zap,
  Rocket,
  Table,
  Newspaper,
  ClipboardCheck,
  Info,
  Compass,
  ListOrdered,
  Award,
  Send,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { productCategories } from '@/content/products';

export type NavLink = { label: string; href: string; description?: string; icon?: LucideIcon };
/** href: optional pillar page the group heading links to. */
/** hideHeading: keep the heading for screen readers only. cols: lay the group's links out in 2 columns. */
export type NavGroup = { heading: string; href?: string; links: NavLink[]; hideHeading?: boolean; cols?: 1 | 2 };
export type NavMenu = {
  id: string;
  label: string;
  /** Hub page the top-level label links to. */
  href: string;
  /** "View all" link text at the bottom of the panel. */
  hubLabel: string;
  intro: string;
  groups: NavGroup[];
  /** Panel width and column count on desktop. */
  size: 'xl' | 'lg' | 'md' | 'sm';
  /** Columns for the groups grid (desktop). */
  columns: 1 | 2 | 3 | 4;
  /** Show the consultation card beside the links. */
  feature?: boolean;
  /** Extra links under the hub link in the panel footer. */
  footerLinks?: NavLink[];
};

export const NAV_CTA = {
  label: 'Get an Automation Consultation',
  href: '/free-automation-audit',
};

// Products menu: one link per live product category, from content/products.
const PRODUCT_ICONS: Record<string, LucideIcon> = {
  'ai-sales-crm': TrendingUp,
  'ai-customer-support': Headphones,
  'ai-marketing-automation': Megaphone,
  'ai-ecommerce-automation': ShoppingBag,
  'ai-workflow-business-process-automation': Workflow,
  'ai-finance-accounting': Banknote,
  'ai-hr-recruitment': Users,
  'ai-document-data-intelligence': ScanText,
  'ai-agents-platforms': Brain,
  'industry-specific-ai-automation': Building2,
  'general-ai-automation': Sparkles,
};
const PRODUCT_GROUPS: { heading: string; slugs: string[] }[] = [
  { heading: 'Revenue & customers', slugs: ['ai-sales-crm', 'ai-customer-support', 'ai-marketing-automation', 'ai-ecommerce-automation'] },
  { heading: 'Operations & back office', slugs: ['ai-workflow-business-process-automation', 'ai-finance-accounting', 'ai-hr-recruitment', 'ai-document-data-intelligence'] },
  { heading: 'AI agents & more', slugs: ['ai-agents-platforms', 'industry-specific-ai-automation', 'general-ai-automation'] },
];
function productGroups(): NavGroup[] {
  const live = productCategories.filter((c) => c.live);
  const toLink = (c: (typeof live)[number]): NavLink => ({ label: c.title, href: c.path, description: c.description, icon: PRODUCT_ICONS[c.slug] ?? Boxes });
  const grouped = new Set(PRODUCT_GROUPS.flatMap((g) => g.slugs));
  const groups: NavGroup[] = PRODUCT_GROUPS.map((g) => ({
    heading: g.heading,
    links: live.filter((c) => g.slugs.includes(c.slug)).map(toLink),
  }));
  // A new category not yet placed in a group still shows, under the last group.
  groups[groups.length - 1].links.push(...live.filter((c) => !grouped.has(c.slug)).map(toLink));
  return groups.filter((g) => g.links.length > 0);
}

export const NAV_MENUS: NavMenu[] = [
  {
    id: 'services',
    label: 'AI Services',
    href: '/services',
    hubLabel: 'All AI services',
    intro: 'What we design, build and maintain for your team.',
    size: 'xl',
    columns: 3,
    groups: [
      {
        heading: 'AI Automation',
        href: '/services/ai-automation',
        links: [
          { label: 'AI Workflow Automation', href: '/services/ai-workflow-automation', description: 'Multi-step workflows with AI decisions', icon: Workflow },
          { label: 'Business Process Automation', href: '/services/business-process-automation', description: 'End-to-end processes across teams', icon: RefreshCw },
          { label: 'Robotic Process Automation (RPA)', href: '/services/robotic-process-automation', description: 'Bots for legacy and UI-only systems', icon: Bot },
          { label: 'AI Reporting Automation', href: '/services/ai-reporting-automation', description: 'Scheduled reports and dashboards', icon: BarChart3 },
          { label: 'Custom AI Development', href: '/services/custom-ai-development', description: 'Bespoke AI features and tools', icon: Code },
          { label: 'AI Strategy & Advisory', href: '/services/ai-strategy-advisory', description: 'Roadmaps and use-case selection', icon: Lightbulb },
        ],
      },
      {
        heading: 'AI Agents & Assistants',
        href: '/services/ai-agents-and-assistants',
        links: [
          { label: 'AI Agent Development', href: '/services/ai-agent-development', description: 'Agents that use your tools and data', icon: Brain },
          { label: 'AI Voice Agent Development', href: '/services/ai-voice-agents', description: 'Answer, qualify and book by phone', icon: PhoneCall },
          { label: 'AI Chatbot Development', href: '/services/ai-chatbots', description: 'Website and messaging chatbots', icon: MessageSquare },
          { label: 'AI Knowledge Assistants', href: '/services/ai-knowledge-assistants', description: 'Answers from your own documents', icon: BookOpen },
        ],
      },
      {
        heading: 'Growth & Data',
        links: [
          { label: 'Business Growth Automation', href: '/services/business-growth-automation', description: 'Sales, marketing and CRM workflows', icon: TrendingUp },
          { label: 'AI Lead Generation', href: '/services/ai-lead-generation', description: 'Capture, qualify and route leads', icon: Target },
          { label: 'Data & Integration', href: '/services/data-and-integration', description: 'Connect systems and keep data in sync', icon: Plug },
        ],
      },
    ],
  },
  {
    id: 'solutions',
    label: 'Automation Solutions',
    href: '/solutions',
    hubLabel: 'All automation solutions',
    intro: 'The business problems we automate, by workflow.',
    size: 'lg',
    columns: 2,
    feature: true,
    groups: [
      {
        heading: 'Customer & revenue',
        links: [
          { label: 'Customer Support Automation', href: '/solutions/customer-support-automation', description: 'Resolve and route tickets faster', icon: Headphones },
          { label: 'AI Chatbots', href: '/solutions/ai-chatbots', description: 'Answer customers on web and messaging', icon: MessageSquare },
          { label: 'AI Voice Agents', href: '/solutions/ai-voice-agents', description: 'Calls answered, qualified and booked', icon: PhoneCall },
          { label: 'Lead Generation Automation', href: '/solutions/lead-generation-automation', description: 'Every lead captured and routed', icon: Target },
          { label: 'Appointment Scheduling Automation', href: '/solutions/appointment-booking-automation', description: 'Self-serve booking and reminders', icon: CalendarCheck },
          { label: 'Sales Pipeline Automation', href: '/solutions/sales-automation', description: 'Deals that move without chasing', icon: TrendingUp },
          { label: 'Marketing Automation', href: '/solutions/marketing-automation', description: 'Campaigns, nurture and segmentation', icon: Megaphone },
          { label: 'CRM Automation', href: '/solutions/crm-automation', description: 'A CRM that updates itself', icon: Database },
        ],
      },
      {
        heading: 'Operations & AI agents',
        links: [
          { label: 'Invoice Processing Automation', href: '/solutions/invoice-automation', description: 'Capture, match and approve invoices', icon: Receipt },
          { label: 'Document Automation', href: '/solutions/document-automation', description: 'Extract, classify and file documents', icon: FileText },
          { label: 'Reporting & Analytics Automation', href: '/solutions/reporting-automation', description: 'Reports that build themselves', icon: BarChart3 },
          { label: 'AI Workflow Automation', href: '/solutions/ai-workflow-automation', description: 'Multi-step work with AI decisions', icon: Workflow },
          { label: 'Business Process Automation', href: '/solutions/business-process-automation', description: 'Whole processes, approvals included', icon: RefreshCw },
          { label: 'AI Agents', href: '/solutions/ai-agents', description: 'Agents that reason and use tools', icon: Brain },
        ],
      },
    ],
  },
  {
    id: 'products',
    label: 'AI Products',
    href: '/products',
    hubLabel: 'All AI products',
    intro: 'Ready-to-adapt AI software, by business function.',
    size: 'xl',
    columns: 3,
    groups: productGroups(),
  },
  {
    id: 'industries',
    label: 'Industries',
    href: '/industries',
    hubLabel: 'All industries',
    intro: 'Automation built around how your sector works.',
    size: 'lg',
    columns: 2,
    feature: true,
    groups: [
      {
        heading: 'Regulated & professional',
        links: [
          { label: 'Healthcare', href: '/industries/ai-automation-for-healthcare', description: 'Scheduling, intake and reminders', icon: HeartPulse },
          { label: 'Finance & Accounting', href: '/industries/ai-automation-for-finance-accounting', description: 'Invoices, reconciliation and close', icon: Banknote },
          { label: 'Legal Services', href: '/industries/ai-automation-for-law-firms', description: 'Intake, documents and deadlines', icon: Scale },
          { label: 'Professional Services', href: '/industries/ai-automation-for-professional-services', description: 'Onboarding, proposals and billing', icon: Briefcase },
        ],
      },
      {
        heading: 'Commerce & growth',
        links: [
          { label: 'Real Estate', href: '/industries/ai-automation-for-real-estate', description: 'Lead qualification and showings', icon: Home },
          { label: 'E-commerce', href: '/industries/ai-automation-for-ecommerce', description: 'Support, orders and cart recovery', icon: ShoppingBag },
          { label: 'SaaS & Technology', href: '/industries/ai-automation-for-saas', description: 'Onboarding, support and churn signals', icon: Cloud },
          { label: 'Marketing Agencies', href: '/industries/ai-automation-for-marketing-agencies', description: 'Client reporting and onboarding', icon: Megaphone },
        ],
      },
    ],
  },
  {
    id: 'platforms',
    label: 'Platforms',
    href: '/platforms',
    hubLabel: 'All platforms we implement',
    intro: 'The automation and CRM platforms we build on, chosen to fit your stack.',
    size: 'md',
    columns: 2,
    groups: [
      {
        heading: 'Automation Platforms',
        links: [
          { label: 'n8n Automation', href: '/platforms/n8n-automation-services', description: 'Self-hosted and custom workflows', icon: GitBranch },
          { label: 'Make Automation', href: '/platforms/make-automation-services', description: 'Visual scenarios with complex logic', icon: Workflow },
          { label: 'Zapier Automation', href: '/platforms/zapier-automation-services', description: 'Quick integrations between the apps Zapier connects', icon: Zap },
        ],
      },
      {
        heading: 'CRM & Data Platforms',
        links: [
          { label: 'HubSpot Automation', href: '/platforms/hubspot-automation-services', description: 'CRM, marketing and sales workflows', icon: Mail },
          { label: 'GoHighLevel Automation', href: '/platforms/gohighlevel-automation-services', description: 'Follow-up, pipelines and booking', icon: Rocket },
          { label: 'Airtable Automation', href: '/platforms/airtable-automation-services', description: 'Operational bases and records', icon: Table },
        ],
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    href: '/blog',
    hubLabel: 'All articles',
    intro: 'Guides, documented builds and a free audit of one workflow.',
    size: 'md',
    columns: 1,
    groups: [
      {
        heading: 'Resources',
        hideHeading: true,
        cols: 2,
        links: [
          { label: 'Blog', href: '/blog', description: 'Practical guides on AI and workflow automation', icon: Newspaper },
          { label: 'Projects', href: '/projects', description: 'Four AI automation concept designs, in full', icon: Layers },
          { label: 'Case Studies', href: '/case-studies', description: 'Documented builds, with what changed and why', icon: Award },
          { label: 'Free Automation Audit', href: '/free-automation-audit', description: 'We map one workflow with you, free', icon: ClipboardCheck },
        ],
      },
    ],
  },
  {
    id: 'about',
    label: 'About Us',
    href: '/about',
    hubLabel: 'About Clickmasters',
    intro: 'Who we are and how we work.',
    size: 'sm',
    columns: 1,
    groups: [
      {
        heading: 'Company',
        links: [
          { label: 'About Clickmasters', href: '/about', description: 'Who we are and why we build', icon: Info },
          { label: 'Our Approach', href: '/about/our-approach', description: 'Build, be honest, hand it over', icon: Compass },
          { label: 'Our Development Process', href: '/about/our-process', description: 'From audit to production', icon: ListOrdered },
          { label: 'Why Choose Clickmasters', href: '/about/why-clickmasters', description: 'Closing the gap to production', icon: Award },
          { label: 'Contact Us', href: '/contact', description: 'Talk to the team', icon: Send },
        ],
      },
    ],
  },
];
