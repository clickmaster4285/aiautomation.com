// content/Solutions/ai-workflow-automation/with-n8n.ts
import { SolutionData } from '@/content/type';

export const aiWorkflowAutomationWithN8n: SolutionData = {
  slug: 'ai-workflow-automation/with-n8n',
  url: '/solutions/ai-workflow-automation/with-n8n',
  platform: 'n8n',
  category: 'ai-workflow-automation',
  title: 'AI Workflow Automation with n8n',
  primaryKeyword: 'n8n workflow automation',
  titleTag: 'n8n Workflow Automation with AI | Clickmasters',
  metaDescription: 'n8n workflow automation built for production: self-hosted, no per-task fees, and AI steps that classify, extract, and route your data. Book a free audit.',
  keywordEvidence: '2 matching keywords, ~50,500 bucketed volume',
  schema: 'Service, FAQPage, BreadcrumbList',
  internalLinks: [
    'AI Workflow Automation service page',
    'n8n platform page',
    'AI Automation Agency pillar',
  ],
  heroHeading: 'n8n Workflow Automation with AI',
  heroSubheading: 'Production n8n workflow automation: self-hostable, priced per workflow run rather than per step, with built-in AI nodes.',
  heroBadge: 'AI Workflow × n8n',
  description: 'Clickmasters builds workflow automation on n8n. n8n is a source-available (fair-code) automation platform that you can self-host, with built-in AI agent and LLM nodes and pricing per workflow run rather than per step, and it\'s an excellent fit for high-volume, data-sensitive, or AI-heavy production workflows. Workflow automation connects your apps and runs multi-step processes automatically — data moves, decisions get made, and actions fire without manual hand-offs. Where basic automation follows fixed rules, the AI layer reads unstructured information, classifies it, drafts responses, and chooses between paths, handling the judgment calls a person used to make. The result is automation that runs on a platform matched to the job.',
  sections: {
    'Why n8n for AI Workflow Automation': 'n8n is a source-available (fair-code) automation platform that you can self-host, with built-in AI agent and LLM nodes and pricing per workflow run rather than per step. Self-hosting keeps workflow data on your own servers. By default a self-hosted instance still sends diagnostics to n8n, which can be turned off, and any cloud AI model you call receives the data you send it. On n8n, we handle the design, build, and reliability engineering that separates a production system from a fragile prototype.\n\nWe\'re platform-honest: if your volume, data requirements, or complexity actually point to a different platform, we\'ll say so. n8n suits this work best for high-volume, data-sensitive, or AI-heavy production workflows.\n\nBecause n8n charges per workflow run rather than per step, and nothing per run when self-hosted on the free Community edition, it suits the back-office work that sits next to a single workflow. We often extend an n8n build into document processing for incoming files, data entry between systems that lack a native integration, and customer support routing that reads and tags each ticket.',
    'What a Production Build Includes': 'The gap between a prototype and a system you can rely on is everything that happens when things go wrong. Our workflow automation builds on n8n include error handling on each step (failures are retried or escalated to a person, not left to fail silently), monitoring and alerting (you know the system is running without checking), documentation (your team can understand and modify the build), and staged rollout (the automation proves itself on real cases with human oversight before it runs unattended).\n\nThis is the difference between automation that saves hours and automation that quietly breaks and costs trust.',
    'Typical Workflows on n8n': 'The workflows we most often build on n8n follow a consistent pattern: an event triggers (a form fill, an inbound message, a record change, a schedule), the workflow gathers context from your systems, AI handles the judgment step where one is needed (classification, extraction or drafting), and the result is executed and logged. n8n is particularly suited to high-volume, data-sensitive, or AI-heavy production workflows. Before the build starts, we check that each of your tools has a connector or an API.',
  },
  features: [
    {
      icon: 'Workflow',
      title: 'Multi-step Workflow Design',
      description: 'Entire processes mapped and rebuilt to run automatically across your tools, built on n8n.',
    },
    {
      icon: 'Brain',
      title: 'AI Decision Steps',
      description: 'Classification, extraction, drafting, and routing inside the workflow, built on n8n.',
    },
    {
      icon: 'GitMerge',
      title: 'App-to-App Integration',
      description: 'Your systems connected so data flows without copy-paste, built on n8n.',
    },
    {
      icon: 'Zap',
      title: 'Trigger & Schedule Automation',
      description: 'Workflows that fire on events or timetables with no one watching, built on n8n.',
    },
    {
      icon: 'Shield',
      title: 'Error Handling & Monitoring',
      description: 'Built to catch failures and alert, not break silently, built on n8n.',
    },
    {
      icon: 'BrainCircuit',
      title: 'Production-Ready',
      description: 'Staged rollout, documentation, and reliability engineering, built for scale on n8n.',
    },
  ],
  processSteps: [
    {
      number: '01',
      title: 'Free Audit',
      description: 'We map your workflow and confirm n8n is genuinely the right platform for your automation needs.',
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
    'High-volume production workflows',
    'Data-sensitive operations requiring self-hosting',
    'AI-heavy workflows with LLM integration',
    'Teams wanting no per-task fees',
  ],
  considerAlternatives: [
    'Small-scale, straightforward workflows',
    'Teams wanting self-serve simple changes without technical expertise',
    'Organizations preferring managed cloud solutions',
    'Budget-conscious teams with low volume',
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
      title: 'AI Workflow Automation with Salesforce',
      slug: 'ai-workflow-automation/with-salesforce',
      description: 'Enterprise-grade workflow automation on Salesforce.',
    },
  ],
  faqQuestions: [
    {
      question: 'Can n8n handle workflow automation?',
      answer: 'Yes. n8n is a source-available (fair-code) automation platform that you can self-host, with built-in AI agent and LLM nodes and pricing per workflow run rather than per step, and it\'s well suited to high-volume, data-sensitive, or AI-heavy production workflows.',
    },
    {
      question: 'What does this cost to run?',
      answer: 'On n8n Cloud you pay per workflow execution, however many steps the workflow has. Self-hosted on the free Community edition there is no execution charge, and you pay for the server instead. Any AI model the workflow calls is billed separately by its provider. We estimate these from your volumes during the free audit, and we will tell you if your volume points to a cheaper platform.',
    },
    {
      question: 'Do we own the build?',
      answer: 'Yes. The build runs in your own accounts and comes with documentation, so your team, or any developer you choose, can change it without depending on us.',
    },
    {
      question: 'What does AI workflow automation on n8n do?',
      answer: 'AI workflow automation uses software and AI to run multi-step processes automatically — moving data between apps, making routine decisions, and triggering actions, so sequences of tasks happen without manual effort. Built on n8n, it is the best fit for high-volume, data-sensitive, or AI-heavy production workflows.',
    },
  ],
  cta: 'Want workflow automation running on n8n?',
  bookingLink: '/free-automation-audit',

  // Page layout for app/solutions/[service]/[slug]: section order, titles and page-specific props.
  page: {
    schema: { name: 'AI Workflow Automation with n8n', serviceType: 'AI Workflow Automation' },
    blocks: [
      {
        type: 'HeroSection',
        props: {
          primaryCta: { text: 'Book a Free Audit', href: '/free-automation-audit' },
          secondaryCta: { text: 'Learn More', href: '#why-n8n' },
          visual: { $element: 'ChatbotHeroMockup', props: { platform: 'n8n' } },
          stats: {
            $ref: 'stats',
            slice: [0, 3],
          },
          breadcrumb: [
            { label: 'Home', href: '/' },
            { label: 'Solutions', href: '/solutions' },
            { label: 'AI workflow automation', href: '/solutions/ai-workflow-automation' },
            { label: 'With n8n', href: '/solutions/ai-workflow-automation/with-n8n' },
          ],
        },
      },
      {
        type: 'ContentSection',
        section: 'Why n8n for AI Workflow Automation',
        props: { eyebrow: 'Why this platform',
          id: 'why-n8n',
          title: 'Why n8n for AI Workflow Automation',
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
  subtitle: 'What we build for workflow automation on n8n',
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
        section: 'Typical Workflows on n8n',
        props: { eyebrow: 'Typical workflows', id: 'workflows', title: 'Typical Workflows on n8n' },
      },
      { type: 'ProcessSteps', props: {
  title: 'How We Work',
  subtitle: 'Four steps from free audit to hand-over for workflows on n8n',
  background: 'muted',
} },
      { type: 'PlatformComparison', props: { title: 'Is n8n Right for You?', subtitle: 'We\'ll tell you honestly if n8n is the right platform for your workflow automation needs.' } },
      { type: 'StatsSection', props: { eyebrow: 'How we work with you', title: 'Why Choose Clickmasters for n8n Workflow Automation' } },
      { type: 'FAQSection', props: {
  title: 'n8n Workflow Automation FAQs',
  subtitle: 'Common questions about workflow automation on n8n',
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

export default aiWorkflowAutomationWithN8n;