// content/Solutions/sales-automation/with-hubspot.ts
import { SolutionData } from '@/content/type';

export const salesAutomationWithHubspot: SolutionData = {
  slug: 'sales-automation/with-hubspot',
  url: '/solutions/sales-automation/with-hubspot',
  platform: 'HubSpot',
  category: 'sales-automation',
  title: 'AI Sales Automation with HubSpot',
  primaryKeyword: 'hubspot sales automation',
  titleTag: 'HubSpot Sales Automation Built with AI | Clickmasters',
  metaDescription: 'HubSpot sales automation that enriches and scores leads, keeps follow-up sequences on schedule, and updates CRM records for your reps. Book a free audit.',
  keywordEvidence: '2 matching keywords, ~1,000 bucketed volume',
  schema: 'Service, FAQPage, BreadcrumbList',
  internalLinks: [
    'AI Sales Automation service page',
    'HubSpot platform page',
    'AI Automation Agency pillar',
  ],
  heroHeading: 'AI-Powered HubSpot Sales Automation',
  heroSubheading: 'HubSpot sales automation that enriches, follows up, and logs activity automatically, with AI-powered sequences and CRM hygiene that let reps focus on closing.',
  heroBadge: 'Sales Automation × HubSpot',
  description: 'Clickmasters builds sales automation on HubSpot. HubSpot is a CRM and marketing platform with more than 311,000 customers (per HubSpot), whose built-in workflows we extend with AI steps and connect to your wider stack, and it\'s an excellent fit for teams already running sales and marketing on HubSpot. Sales automation removes the administrative grind around selling — leads enriched and scored the moment they arrive, follow-up sequences triggered by what each contact does, CRM records that update themselves, and reports that assemble automatically. Your reps spend their time on conversations that close, not on data entry. The result is automation that runs on a platform matched to the job.',
  sections: {
    'Why HubSpot for AI Sales Automation': 'HubSpot is a CRM and marketing platform with more than 311,000 customers (per HubSpot), whose built-in workflows we extend with AI steps and connect to your wider stack. We build inside your existing instance, transparent, documented, yours. On HubSpot, we handle the design, build, and reliability engineering that separates a production system from a fragile prototype.\n\nWe\'re platform-honest: if your volume, data requirements, or complexity actually point to a different platform, we\'ll say so. HubSpot suits this work best for teams already running sales and marketing on HubSpot.\n\nBecause HubSpot already holds your contacts and deals, the same build can feed the workflows around sales. We apply lead scoring to decide which prospects enter email sequences, closed deals can trigger invoices in your billing tool, and pipeline reporting stays current without manual exports.',
    'What a Production Build Includes': 'The gap between a prototype and a system you can rely on is everything that happens when things go wrong. Our sales automation builds on HubSpot include error handling on each step (failures are retried or escalated to a person, not left to fail silently), monitoring and alerting (you know the system is running without checking), documentation (your team can understand and modify the build), and staged rollout (the automation proves itself on real cases with human oversight before it runs unattended).\n\nThis is the difference between automation that saves hours and automation that quietly breaks and costs trust.',
    'Typical Workflows on HubSpot': 'The sales automation workflows we most often build on HubSpot follow a consistent pattern: an event triggers (a form fill, an inbound message, a record change, a schedule), the workflow gathers context from your systems, AI handles the judgment step where one is needed (classification, extraction or drafting), and the result is executed and logged. HubSpot is particularly suited to teams already running sales and marketing on HubSpot. Before the build starts, we check that each of your tools has a connector or an API.',
  },
  features: [
    {
      icon: 'Brain',
      title: 'Lead Enrichment & Scoring',
      description: 'Every lead researched and prioritized automatically, built on HubSpot.',
    },
    {
      icon: 'GitBranch',
      title: 'Follow-up Automation',
      description: 'Personalized sequences with perfect consistency, built on HubSpot.',
    },
    {
      icon: 'Database',
      title: 'CRM Hygiene',
      description: 'Activity logged and records maintained without manual entry, built on HubSpot.',
    },
    {
      icon: 'FileText',
      title: 'Proposal & Quote Drafting',
      description: 'Documents assembled from deal data for rep review, built on HubSpot.',
    },
    {
      icon: 'BarChart3',
      title: 'Pipeline Reporting',
      description: 'Forecasts and reports that refresh automatically, built on HubSpot.',
    },
    {
      icon: 'BrainCircuit',
      title: 'Production-Ready',
      description: 'Staged rollout, documentation, and reliability engineering, built for scale on HubSpot.',
    },
  ],
  processSteps: [
    {
      number: '01',
      title: 'Free Audit',
      description: 'We map your workflow and confirm HubSpot is genuinely the right platform for your sales automation needs.',
    },
    {
      number: '02',
      title: 'Build in Sprints',
      description: 'Constructed against your real tools and data, with error handling and monitoring built in.',
    },
    {
      number: '03',
      title: 'Documented Hand-off',
      description: 'You own the build; nothing is a black box. Your team can understand and modify it.',
    },
    {
      number: '04',
      title: 'Optimize',
      description: 'We monitor, refine, and expand as the system proves itself on real sales workflows.',
    },
  ],
  stats: [
    { value: 'Free', label: 'Automation Audit' },
    { value: 'Staged', label: 'Rollout With Human Review' },
    { value: 'One', label: 'Workflow First, Then the Next' },
    { value: 'Yours', label: 'Built in Your Accounts' },
  ],
  bestFor: [
    'Teams already running sales and marketing on HubSpot',
    'Businesses wanting to extend HubSpot\'s native sales capabilities',
    'AI-powered lead scoring and enrichment',
    'Cross-system sales data integration',
  ],
  considerAlternatives: [
    'Organizations without HubSpot as their primary CRM',
    'Teams needing lightweight sales without HubSpot complexity',
    'Budget-conscious projects',
    'Self-hosted sales preferences',
  ],
  relatedSolutions: [
    {
      title: 'Sales Automation with Salesforce',
      slug: 'sales-automation/with-salesforce',
      description: 'Enterprise-grade sales automation on Salesforce.',
    },
    {
      title: 'Lead Generation Automation with HubSpot',
      slug: 'lead-generation-automation/with-hubspot',
      description: 'Lead generation built on HubSpot.',
    },
    {
      title: 'Marketing Automation with HubSpot',
      slug: 'marketing-automation/with-hubspot',
      description: 'Marketing automation built on HubSpot.',
    },
  ],
  faqQuestions: [
    {
      question: 'Can HubSpot handle sales automation?',
      answer: 'Yes. HubSpot is a CRM and marketing platform with more than 311,000 customers (per HubSpot), whose built-in workflows we extend with AI steps and connect to your wider stack, and it\'s well suited to teams already running sales and marketing on HubSpot.',
    },
    {
      question: 'What does this cost to run?',
      answer: 'Running costs are your HubSpot subscription, plus usage for any AI model or connector the build calls. We estimate these from your volumes during the free audit, and we will tell you if your volume points to a cheaper platform.',
    },
    {
      question: 'Do we own the build?',
      answer: 'Yes. The build runs in your own accounts and comes with documentation, so your team, or any developer you choose, can change it without depending on us.',
    },
    {
      question: 'What does AI sales automation on HubSpot do?',
      answer: 'AI sales automation handles repetitive sales tasks — lead enrichment, scoring, follow-up, CRM updates, proposals, and reporting, so reps spend their time selling rather than on administration. Built on HubSpot, it is the best fit for teams already running sales and marketing on HubSpot.',
    },
  ],
  cta: 'Want sales automation running on HubSpot?',
  bookingLink: '/free-automation-audit',

  // Page layout for app/solutions/[service]/[slug]: section order, titles and page-specific props.
  page: {
    schema: { name: 'AI Sales Automation with HubSpot', serviceType: 'Sales Automation' },
    blocks: [
      {
        type: 'HeroSection',
        props: {
          primaryCta: { text: 'Book a Free Audit', href: '/free-automation-audit' },
          secondaryCta: { text: 'Learn More', href: '#why-hubspot' },
          visual: { $element: 'ChatbotHeroMockup', props: { platform: 'hubspot' } },
          stats: {
            $ref: 'stats',
            slice: [0, 3],
          },
          breadcrumb: [
            { label: 'Home', href: '/' },
            { label: 'Solutions', href: '/solutions' },
            { label: 'Sales Automation', href: '/solutions/sales-automation' },
            { label: 'With HubSpot', href: '/solutions/sales-automation/with-hubspot' },
          ],
        },
      },
      {
        type: 'ContentSection',
        section: 'Why HubSpot for AI Sales Automation',
        props: { eyebrow: 'Why this platform',
          id: 'why-hubspot',
          title: 'Why HubSpot for AI Sales Automation',
          stats: [
            { value: 'Free', label: 'Automation Audit' },
            { value: 'Staged', label: 'Rollout With Human Review' },
            { value: 'One', label: 'Workflow First, Then the Next' },
            { value: 'Yours', label: 'Built in Your Accounts' },
          ],
          cta: { text: 'See Our Process', href: '#how-we-work' },
          background: 'muted',
        },
      },
      { type: 'FeatureGrid', props: {
  title: 'What We Build',
  subtitle: 'What we build for sales automation on HubSpot',
  eyebrow: 'Capabilities',
  columns: 3,
  background: 'dark',
} },
      {
        type: 'ContentSection',
        section: 'What a Production Build Includes',
        props: { eyebrow: 'Production build',
          id: 'production-build',
          title: 'What a Production Build Includes',
          cta: { text: 'See Our Process', href: '#how-we-work' },
          background: 'muted',
        },
      },
      {
        type: 'ContentSection',
        section: 'Typical Workflows on HubSpot',
        props: { eyebrow: 'Typical workflows', id: 'workflows', title: 'Typical Workflows on HubSpot' },
      },
      { type: 'ProcessSteps', props: {
  title: 'How We Work',
  subtitle: 'Four steps from free audit to hand-over for sales automation on HubSpot',
  background: 'muted',
} },
      { type: 'PlatformComparison', props: { title: 'Is HubSpot Right for You?', subtitle: 'We\'ll tell you honestly if HubSpot is the right platform for your sales automation needs.' } },
      { type: 'StatsSection', props: { eyebrow: 'How we work with you', title: 'Why Choose Clickmasters for HubSpot Sales Automation' } },
      { type: 'FAQSection', props: {
  title: 'HubSpot Sales Automation FAQs',
  subtitle: 'Common questions about sales automation on HubSpot',
  eyebrow: 'FAQ',
} },
      { type: 'RelatedSolutions' },
      {
        type: 'CTASection',
        props: {
          subtitle: 'Book a free automation audit. We\'ll scope the build and confirm the platform fit honestly.',
          primaryCta: { text: 'Book a Free Automation Audit', href: { $ref: 'bookingLink' } },
          secondaryCta: { text: 'View All Solutions', href: '/solutions' },
          background: 'gradient',
        },
      },
    ],
  },
};

export default salesAutomationWithHubspot;