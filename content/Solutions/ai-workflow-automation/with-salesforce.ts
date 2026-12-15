// content/Solutions/ai-workflow-automation/with-salesforce.ts
import { SolutionData } from '@/content/type';

export const aiWorkflowAutomationWithSalesforce: SolutionData = {
  slug: 'ai-workflow-automation/with-salesforce',
  url: '/solutions/ai-workflow-automation/with-salesforce',
  platform: 'Salesforce',
  category: 'ai-workflow-automation',
  title: 'AI Workflow Automation with Salesforce',
  primaryKeyword: 'salesforce workflow automation',
  titleTag: 'Salesforce Workflow Automation with AI | Clickmasters',
  metaDescription: 'Salesforce workflow automation that adds AI decision steps to your org, keeps records clean and connects the tools around it. Book a free audit.',
  keywordEvidence: '6 matching keywords, ~750 bucketed volume',
  schema: 'Service, FAQPage, BreadcrumbList',
  internalLinks: [
    'AI Workflow Automation service page',
    'Salesforce platform page',
    'AI Automation Agency pillar',
  ],
  heroHeading: 'Salesforce Workflow Automation with AI',
  heroSubheading: 'Enterprise-grade Salesforce workflow automation that extends what admins can build natively, with AI handling the judgment steps.',
  heroBadge: 'AI Workflow × Salesforce',
  description: 'Clickmasters builds workflow automation on Salesforce. Salesforce is a CRM platform that its maker describes as built for the needs of complex organizations, and it\'s an excellent fit for organizations with Salesforce at the core of revenue operations. Workflow automation connects your apps and runs multi-step processes automatically — data moves, decisions get made, and actions fire without manual hand-offs. Where basic automation follows fixed rules, the AI layer reads unstructured information, classifies it, drafts responses, and chooses between paths, handling the judgment calls a person used to make. The result is automation that runs on a platform matched to the job.',
  sections: {
    'Why Salesforce for AI Workflow Automation': 'Salesforce is a CRM platform that its maker describes as built for the needs of complex organizations. Automation and AI extend what admins can build natively. On Salesforce, we handle the design, build, and reliability engineering that separates a production system from a fragile prototype.\n\nWe\'re platform-honest: if your volume, data requirements, or complexity actually point to a different platform, we\'ll say so. Salesforce suits this work best for organizations with Salesforce at the core of revenue operations.\n\nSalesforce builds usually reach beyond a single object. The same automation can drive lead scoring on inbound records, route renewals to the right owner, and feed the reporting that sales and finance both rely on, which makes Salesforce the hub of your wider CRM automation.',
    'What a Production Build Includes': 'The gap between a prototype and a system you can rely on is everything that happens when things go wrong. Our workflow automation builds on Salesforce include error handling on each step (failures are retried or escalated to a person, not left to fail silently), monitoring and alerting (you know the system is running without checking), documentation (your team can understand and modify the build), and staged rollout (the automation proves itself on real cases with human oversight before it runs unattended).\n\nThis is the difference between automation that saves hours and automation that quietly breaks and costs trust.',
    'Typical Workflows on Salesforce': 'The workflows we most often build on Salesforce follow a consistent pattern: an event triggers (a form fill, an inbound message, a record change, a schedule), the workflow gathers context from your systems, AI handles the judgment step where one is needed (classification, extraction or drafting), and the result is executed and logged. Salesforce is particularly suited to organizations with Salesforce at the core of revenue operations. Before the build starts, we check that each of your tools has a connector or an API.',
  },
  features: [
    {
      icon: 'Workflow',
      title: 'Multi-step Workflow Design',
      description: 'Entire processes mapped and rebuilt to run automatically across your tools, built on Salesforce.',
    },
    {
      icon: 'Brain',
      title: 'AI Decision Steps',
      description: 'Classification, extraction, drafting, and routing inside the workflow, built on Salesforce.',
    },
    {
      icon: 'GitMerge',
      title: 'App-to-App Integration',
      description: 'Your systems connected so data flows without copy-paste, built on Salesforce.',
    },
    {
      icon: 'Zap',
      title: 'Trigger & Schedule Automation',
      description: 'Workflows that fire on events or timetables with no one watching, built on Salesforce.',
    },
    {
      icon: 'Shield',
      title: 'Error Handling & Monitoring',
      description: 'Built to catch failures and alert, not break silently, built on Salesforce.',
    },
    {
      icon: 'BrainCircuit',
      title: 'Production-Ready',
      description: 'Staged rollout, documentation, and reliability engineering, built for scale on Salesforce.',
    },
  ],
  processSteps: [
    {
      number: '01',
      title: 'Free Audit',
      description: 'We map your workflow and confirm Salesforce is genuinely the right platform for your automation needs.',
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
      description: 'We monitor, refine, and expand as the system proves itself on real workflows.',
    },
  ],
  stats: [
    { value: 'Free', label: 'Automation Audit' },
    { value: 'Staged', label: 'Rollout With Human Review' },
    { value: 'One', label: 'Workflow First, Then the Next' },
    { value: 'Yours', label: 'Built in Your Accounts' },
  ],
  bestFor: [
    'Organizations with Salesforce at the core of revenue operations',
    'Enterprise-grade security and compliance needs',
    'Complex business logic and workflows',
    'Native CRM integration requirements',
  ],
  considerAlternatives: [
    'Smaller teams without Salesforce expertise',
    'Straightforward workflows that don\'t need enterprise features',
    'Teams wanting self-serve simple changes',
    'Budget-conscious projects',
  ],
  relatedSolutions: [
    {
      title: 'AI Workflow Automation with HubSpot',
      slug: 'ai-workflow-automation/with-hubspot',
      description: 'Workflow automation on HubSpot with AI decision steps.',
    },
    {
      title: 'AI Workflow Automation with Zapier',
      slug: 'ai-workflow-automation/with-zapier',
      description: 'Accessible workflow automation built on Zapier.',
    },
    {
      title: 'AI Workflow Automation with n8n',
      slug: 'ai-workflow-automation/with-n8n',
      description: 'Self-hostable workflow automation on n8n.',
    },
  ],
  faqQuestions: [
    {
      question: 'Can Salesforce handle workflow automation?',
      answer: 'Yes. Salesforce is a CRM platform that its maker describes as built for the needs of complex organizations, and it\'s well suited to organizations with Salesforce at the core of revenue operations.',
    },
    {
      question: 'What does this cost to run?',
      answer: 'Running costs are the Salesforce licences you already hold, plus usage for any AI model, connector or middleware the build calls. We estimate these from your volumes during the free audit, and we will tell you if your volume points to a cheaper platform.',
    },
    {
      question: 'Do we own the build?',
      answer: 'Yes. The build runs in your own accounts and comes with documentation, so your team, or any developer you choose, can change it without depending on us.',
    },
    {
      question: 'What does AI workflow automation on Salesforce do?',
      answer: 'AI workflow automation uses software and AI to run multi-step processes automatically — moving data between apps, making routine decisions, and triggering actions, so sequences of tasks happen without manual effort. Built on Salesforce, it is the best fit for organizations with Salesforce at the core of revenue operations.',
    },
  ],
  cta: 'Want workflow automation running on Salesforce?',
  bookingLink: '/free-automation-audit',

  // Page layout for app/solutions/[service]/[slug]: section order, titles and page-specific props.
  page: {
    schema: { name: 'AI Workflow Automation with Salesforce', serviceType: 'AI Workflow Automation' },
    blocks: [
      {
        type: 'HeroSection',
        props: {
          primaryCta: { text: 'Book a Free Audit', href: '/free-automation-audit' },
          secondaryCta: { text: 'Learn More', href: '#why-salesforce' },
          visual: { $element: 'ChatbotHeroMockup', props: { platform: 'salesforce' } },
          stats: {
            $ref: 'stats',
            slice: [0, 3],
          },
          breadcrumb: [
            { label: 'Home', href: '/' },
            { label: 'Solutions', href: '/solutions' },
            { label: 'AI workflow automation', href: '/solutions/ai-workflow-automation' },
            { label: 'With Salesforce', href: '/solutions/ai-workflow-automation/with-salesforce' },
          ],
        },
      },
      {
        type: 'ContentSection',
        section: 'Why Salesforce for AI Workflow Automation',
        props: { eyebrow: 'Why this platform',
          id: 'why-salesforce',
          title: 'Why Salesforce for AI Workflow Automation',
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
  subtitle: 'What we build for workflow automation on Salesforce',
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
        section: 'Typical Workflows on Salesforce',
        props: { eyebrow: 'Typical workflows', id: 'workflows', title: 'Typical Workflows on Salesforce' },
      },
      { type: 'ProcessSteps', props: {
  title: 'How We Work',
  subtitle: 'Four steps from free audit to hand-over for workflows on Salesforce',
  background: 'muted',
} },
      { type: 'PlatformComparison', props: { title: 'Is Salesforce Right for You?', subtitle: 'We\'ll tell you honestly if Salesforce is the right platform for your workflow automation needs.' } },
      { type: 'StatsSection', props: { eyebrow: 'How we work with you', title: 'Why Choose Clickmasters for Salesforce Workflow Automation' } },
      { type: 'FAQSection', props: {
  title: 'Salesforce Workflow Automation FAQs',
  subtitle: 'Common questions about workflow automation on Salesforce',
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

export default aiWorkflowAutomationWithSalesforce;