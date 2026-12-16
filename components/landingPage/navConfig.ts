// components/landingPage/navConfig.ts
// The main navigation: seven menus, each a hub link plus grouped links.
//
// Rules for editing (SEO):
// - Link only pages that exist. Check with `node scripts/check-nav-links.mjs <origin>` against a running
//   build: every header link must return 200, be indexable, and have its #fragment on the target page.
// - One link per search intent: services = what we build (/services), solutions = the business problem
//   (/solutions, problem-level products), industries = who it is for (/industries), technologies =
//   the platforms and AI we build on (/platforms, agent products). Don't add the same page twice.
// - /solutions/<type>/for-<industry> pages are noindexed (lib/solution-indexing.ts); never link them here.
import {
  SearchCheck,
  FileSearch,
  FolderCheck,
  Workflow,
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
  Calculator,
  ClipboardPen,
  Gauge,
  Users,
  ScanText,
  ShieldCheck,
  Handshake,
  Activity,
  ShoppingBag,
  Building2,
  HeartPulse,
  Home,
  Banknote,
  Scale,
  GraduationCap,
  Truck,
  Cloud,
  Briefcase,
  Network,
  Boxes,
  GitBranch,
  Zap,
  Rocket,
  Table,
  Newspaper,
  GitCompare,
  ClipboardCheck,
  Info,
  Compass,
  ListOrdered,
  Award,
  Send,
  PhoneIncoming,
  ListChecks,
  MessageSquareText,
  MessageCircleQuestion,
  Milestone,
  UserCog,
  Stamp,
  CalendarClock,
  type LucideIcon,
} from 'lucide-react';

export type NavLink = { label: string; href: string; description?: string; icon?: LucideIcon };
/** href: optional pillar page the group heading links to. */
export type NavGroup = { heading: string; href?: string; links: NavLink[] };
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

export const NAV_MENUS: NavMenu[] = [
  {
    id: 'services',
    label: 'AI Services',
    href: '/services',
    hubLabel: 'All AI services',
    intro: 'What we design, build and maintain for your team.',
    size: 'xl',
    columns: 4,
    footerLinks: [{ label: 'AI software products', href: '/products' }],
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
          { label: 'Customer Support Automation', href: '/solutions/customer-support-automation', description: 'Triage, answers and escalation', icon: Headphones },
        ],
      },
      {
        heading: 'Business Growth Automation',
        href: '/services/business-growth-automation',
        links: [
          { label: 'AI Lead Generation', href: '/services/ai-lead-generation', description: 'Capture, qualify and route leads', icon: Target },
          { label: 'Sales Automation', href: '/solutions/sales-automation', description: 'Pipeline updates and follow-up', icon: TrendingUp },
          { label: 'Marketing Automation', href: '/solutions/marketing-automation', description: 'Campaigns, nurture and segmentation', icon: Megaphone },
          { label: 'CRM Automation', href: '/solutions/crm-automation', description: 'A CRM that updates itself', icon: Database },
          { label: 'Appointment Automation', href: '/solutions/appointment-booking-automation', description: 'Booking, reminders and no-shows', icon: CalendarCheck },
        ],
      },
      {
        heading: 'Data & Integration',
        href: '/services/data-and-integration',
        links: [
          { label: 'Document Automation', href: '/solutions/document-automation', description: 'Extract, classify and file documents', icon: FileText },
          { label: 'AI Integration Services', href: '/products/general-ai-automation/ai-integration-services', description: 'Connect AI to your systems and data', icon: Plug },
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
          { label: 'Lead Generation Automation', href: '/solutions/lead-generation-automation', description: 'Every lead captured and routed', icon: Target },
          { label: 'Appointment Scheduling Automation', href: '/solutions/appointment-booking-automation', description: 'Self-serve booking and reminders', icon: CalendarCheck },
          { label: 'Sales Pipeline Automation', href: '/solutions/sales-automation', description: 'Deals that move without chasing', icon: TrendingUp },
          { label: 'Email Automation', href: '/products/ai-marketing-automation/ai-email-automation', description: 'Personalised, triggered email flows', icon: Mail },
          { label: 'E-commerce Automation', href: '/products/ai-ecommerce-automation', description: 'Orders, inventory and support', icon: ShoppingBag },
        ],
      },
      {
        heading: 'Operations & back office',
        links: [
          { label: 'Invoice Processing Automation', href: '/solutions/invoice-automation', description: 'Capture, match and approve invoices', icon: Receipt },
          { label: 'HR & Recruitment Automation', href: '/products/ai-hr-recruitment', description: 'Screening, scheduling and onboarding', icon: Users },
          { label: 'Data Entry Automation', href: '/products/ai-document-data-intelligence/ai-data-extraction-software', description: 'Data pulled from PDFs and forms', icon: ScanText },
          { label: 'Reporting & Analytics Automation', href: '/solutions/reporting-automation', description: 'Reports that build themselves', icon: BarChart3 },
          { label: 'Enterprise Workflow Automation', href: '/products/ai-workflow-business-process-automation/enterprise-workflow-automation', description: 'Cross-department workflows at scale', icon: Building2 },
        ],
      },
    ],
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
          { label: 'Education', href: '/products/industry-specific-ai-automation/ai-education-automation', description: 'Enrolment, admin and student support', icon: GraduationCap },
        ],
      },
      {
        heading: 'Commerce & growth',
        links: [
          { label: 'Real Estate', href: '/industries/ai-automation-for-real-estate', description: 'Lead qualification and showings', icon: Home },
          { label: 'E-commerce', href: '/industries/ai-automation-for-ecommerce', description: 'Support, orders and cart recovery', icon: ShoppingBag },
          { label: 'SaaS & Technology', href: '/industries/ai-automation-for-saas', description: 'Onboarding, support and churn signals', icon: Cloud },
          { label: 'Marketing Agencies', href: '/industries/ai-automation-for-marketing-agencies', description: 'Client reporting and onboarding', icon: Megaphone },
          { label: 'Logistics', href: '/products/industry-specific-ai-automation/ai-logistics-automation', description: 'Shipments, tracking and dispatch', icon: Truck },
        ],
      },
    ],
  },
  {
    id: 'technologies',
    label: 'AI & Automation Technologies',
    href: '/platforms',
    hubLabel: 'All platforms we implement',
    intro: 'The AI and platforms we build on, chosen to fit your stack.',
    size: 'lg',
    columns: 3,
    groups: [
      {
        heading: 'Artificial Intelligence',
        links: [
          { label: 'AI Agents', href: '/solutions/ai-agents', description: 'Agents that reason and use tools', icon: Brain },
          { label: 'Multi-Agent Systems', href: '/products/ai-agents-platforms/multi-agent-systems', description: 'Agents that work together', icon: Network },
          { label: 'AI Agent Platforms', href: '/products/ai-agents-platforms', description: 'Run and manage agents in production', icon: Boxes },
        ],
      },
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
    id: 'case-studies',
    label: 'Case Studies',
    href: '/case-studies',
    hubLabel: 'All case studies',
    intro: 'Documented builds, with what changed and why.',
    size: 'sm',
    columns: 1,
    groups: [
      {
        heading: 'Voice AI & lead response',
        links: [
          {
            label: 'AI Receptionist & Lead Response',
            href: '/case-studies/ai-receptionist-lead-response-automation',
            description: 'Calls, texts and email answered and routed',
            icon: PhoneIncoming,
          },
        ],
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    href: '/blog',
    hubLabel: 'All guides',
    intro: 'Practical guides from the team that builds the automations.',
    size: 'md',
    columns: 2,
    groups: [
      {
        heading: 'Guides & comparisons',
        links: [
          { label: 'AI Automation Blog', href: '/blog', description: 'All guides and articles', icon: Newspaper },
          { label: 'n8n vs Zapier vs Make', href: '/blog/n8n-vs-zapier-vs-make', description: 'Which platform fits your team', icon: GitCompare },
          { label: 'AI Agents vs Workflow Automation', href: '/blog/ai-agents-vs-workflow-automation', description: 'When an agent is worth it', icon: Brain },
          { label: 'AI Agents vs AI Assistants', href: '/blog/ai-agents-vs-ai-assistants', description: 'Which one a task needs', icon: MessageSquare },
          { label: 'Sales vs Marketing Automation', href: '/blog/sales-automation-vs-marketing-automation', description: 'Where the handoff sits', icon: TrendingUp },
          { label: 'CRM and ERP Integration', href: '/blog/crm-erp-integration', description: 'Who owns which data', icon: Plug },
          { label: 'Workflow Automation ROI', href: '/blog/workflow-automation-roi', description: 'Whether a workflow pays back', icon: BarChart3 },
          { label: 'How to Automate a Business Process', href: '/blog/how-to-automate-a-business-process', description: 'Nine steps, one worked example', icon: ListOrdered },
          { label: 'BPA vs RPA vs Workflow Automation', href: '/blog/bpa-vs-rpa-vs-workflow-automation', description: 'Which one your process needs', icon: Workflow },
          { label: 'Processes Suitable for RPA', href: '/blog/processes-suitable-for-rpa', description: 'Score which tasks fit a bot', icon: ClipboardCheck },
          { label: 'How to Automate Business Reporting', href: '/blog/how-to-automate-business-reporting', description: 'Sources, checks, delivery and AI', icon: BarChart3 },
          { label: 'AI Agent Evaluation Checklist', href: '/blog/ai-agent-evaluation-checklist', description: 'Twelve checks before go-live', icon: ListChecks },
          { label: 'AI Chatbot Testing', href: '/blog/ai-chatbot-testing', description: 'Check every answer before launch', icon: MessageSquareText },
          { label: 'AI Voice Agent Testing', href: '/blog/ai-voice-agent-testing', description: 'Seven tests on real phone lines', icon: PhoneCall },
          { label: 'AI Voice Agent Cost', href: '/blog/ai-voice-agent-cost', description: 'Every line on the bill, with prices', icon: Calculator },
          { label: 'Inbound Lead Funnel Audit', href: '/blog/inbound-lead-funnel-audit', description: 'Find lost leads and slow replies', icon: SearchCheck },
          { label: 'Lead Qualification Questions', href: '/blog/lead-qualification-questions', description: 'What to ask inbound leads, and where', icon: MessageCircleQuestion },
          { label: 'How to Scope an AI Project', href: '/blog/how-to-scope-an-ai-project', description: 'A one-page brief template', icon: ClipboardPen },
          { label: 'AI Readiness Assessment', href: '/blog/ai-readiness-assessment-checklist', description: '25 questions, scored per process', icon: Gauge },
          { label: 'AI Implementation Roadmap', href: '/blog/ai-implementation-roadmap', description: 'Four stages from idea to daily use', icon: Milestone },
          { label: 'Document Extraction Accuracy', href: '/blog/document-extraction-accuracy', description: 'Prove extracted data is right', icon: ScanText },
          { label: 'AI Governance Framework', href: '/blog/ai-governance-framework-growing-businesses', description: 'Policies, risk tiers and oversight', icon: ShieldCheck },
          { label: 'Customer Onboarding Automation', href: '/blog/customer-onboarding-automation', description: 'From signed deal to first delivery', icon: Handshake },
          { label: 'AI Automation Monitoring', href: '/blog/ai-automation-monitoring', description: 'Catch failures after go-live', icon: Activity },
          { label: 'AI Demand Forecasting', href: '/blog/ai-demand-forecasting', description: 'From forecast to purchase order', icon: Boxes },
          { label: 'Employee Lifecycle Automation', href: '/blog/employee-lifecycle-automation', description: 'Joiners, role changes and leavers', icon: UserCog },
          { label: 'Purchase Requisition Approvals', href: '/blog/purchase-requisition-approval-workflow', description: 'Rules and routing before the PO', icon: Stamp },
          { label: 'Healthcare No-Show Reduction', href: '/blog/healthcare-appointment-no-show-reduction', description: 'Reminders, replies and refilled slots', icon: CalendarClock },
          { label: 'SaaS Customer Health Score', href: '/blog/saas-customer-health-score', description: 'Signals, validation and renewal risk', icon: Activity },
          { label: 'Contract Obligation Tracking', href: '/blog/contract-obligation-tracking', description: 'Owners, notice deadlines and proof', icon: FileText },
          { label: 'Support Ticket Triage Automation', href: '/blog/support-ticket-triage-automation', description: 'Classify, prioritize, route, escalate', icon: Headphones },
          { label: 'AI Meeting Action Item Tracking', href: '/blog/ai-meeting-action-item-tracking', description: 'From decisions to assigned work', icon: ListChecks },
          { label: 'RAG Evaluation', href: '/blog/rag-evaluation', description: 'Test retrieval, citations and access', icon: FileSearch },
          { label: 'Prepare Documents for AI', href: '/blog/prepare-documents-for-ai-knowledge-base', description: 'Ten steps before an assistant reads them', icon: FolderCheck },
        ],
      },
      {
        heading: 'Get started',
        links: [
          { label: 'Free Automation Audit', href: '/free-automation-audit', description: 'We map one workflow with you', icon: ClipboardCheck },
        ],
      },
    ],
  },
  {
    id: 'about',
    label: 'About Us',
    href: '/about',
    hubLabel: 'About ClickMasters',
    intro: 'Who we are and how we work.',
    size: 'sm',
    columns: 1,
    groups: [
      {
        heading: 'Company',
        links: [
          { label: 'About Clickmasters', href: '/about', description: 'Who we are and why we build', icon: Info },
          { label: 'Our Approach', href: '/about#our-approach', description: 'Build, be honest, hand it over', icon: Compass },
          { label: 'Our Development Process', href: '/#process', description: 'From audit to production', icon: ListOrdered },
          { label: 'Why Choose Clickmasters', href: '/about#why-clickmasters', description: 'Closing the gap to production', icon: Award },
          { label: 'Contact Us', href: '/contact', description: 'Talk to the team', icon: Send },
        ],
      },
    ],
  },
];
