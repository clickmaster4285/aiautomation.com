// content/Solutions/ai-chatbots/with-zapier.ts
import { SolutionData } from '@/content/type';

export const aiChatbotsWithZapier: SolutionData = {
  slug: 'ai-chatbots/with-zapier',
  url: '/solutions/ai-chatbots/with-zapier',
  platform: 'Zapier',
  category: 'ai-chatbots',
  title: 'AI Chatbots with Zapier', // ✅ Added missing title
  primaryKeyword: 'zapier chatbot',
  titleTag: 'Zapier Chatbot Development | Clickmasters',
  metaDescription: 'A Zapier chatbot that answers questions, qualifies leads, and books appointments, then passes each chat to your other apps. Book a free automation audit.',
  keywordEvidence: '2 matching keywords, ~1,000 bucketed volume',
  schema: 'Service, FAQPage, BreadcrumbList',
  internalLinks: [
    'AI Chatbots service page',
    'Zapier platform page',
    'AI Automation Agency pillar',
  ],
  heroHeading: 'Zapier Chatbots Connected to Your Apps',
  heroSubheading: 'A Zapier chatbot that answers, qualifies, and books automatically, on a no-code platform your team can adjust later.',
  heroBadge: 'AI Chatbots × Zapier',
  description: 'Clickmasters builds AI chatbots on Zapier. Zapier is a no-code automation platform that, by Zapier\'s count, connects to more than 10,000 apps, and it\'s an excellent fit for straightforward workflows and teams that want to self-serve simple changes later. An AI chatbot holds real conversations and takes real action: answering from your own content, booking appointments, qualifying leads, and handing off to humans cleanly. Modern AI chatbots understand natural language and ground their answers in your actual documentation, which makes them nothing like the scripted bots everyone learned to dread. The result is automation that runs on a platform matched to the job.',
  sections: {
    'Why Zapier for AI Chatbots': 'Zapier is a no-code automation platform that, by Zapier\'s count, connects to more than 10,000 apps. Per-task pricing that\'s friendly at low volume and worth watching as volume grows. On Zapier, we handle the design, build, and reliability engineering that separates a production system from a fragile prototype.\n\nWe\'re platform-honest: if your volume, data requirements, or complexity actually point to a different platform, we\'ll say so. Zapier suits this work best for straightforward workflows and teams that want to self-serve simple changes later.\n\nBecause every conversation can end in a Zap, the chatbot hands off to the rest of your workflow automation without custom code. A qualified lead can start email sequences, a booking request can flow into appointment booking, and captured details no longer need manual data entry in your other apps.',
    'What a Production Build Includes': 'The gap between a prototype and a system you can rely on is everything that happens when things go wrong. Our chatbot builds on Zapier include error handling on each step (failures are retried or escalated to a person, not left to fail silently), monitoring and alerting (you know the system is running without checking), documentation (your team can understand and modify the build), and staged rollout (the automation proves itself on real cases with human oversight before it runs unattended).\n\nThis is the difference between automation that saves hours and automation that quietly breaks and costs trust.',
    'Typical Workflows on Zapier': 'The chatbot workflows we most often build on Zapier follow a consistent pattern: an event triggers (a form fill, an inbound message, a record change, a schedule), the workflow gathers context from your systems, AI handles the judgment step where one is needed (classification, extraction or drafting), and the result is executed and logged. Zapier is particularly suited to straightforward workflows and teams that want to self-serve simple changes later. Before the build starts, we check that each of your tools has a connector or an API.',
  },
  features: [
    {
      icon: 'Brain',
      title: 'Grounded Q&A (RAG)',
      description: 'Answers drawn from your real content, so responses are accurate and on-brand, built on Zapier.',
    },
    {
      icon: 'Users',
      title: 'Lead Qualification',
      description: 'Visitors engaged, qualified, and captured naturally in conversation built on Zapier.',
    },
    {
      icon: 'Calendar',
      title: 'Booking & Scheduling',
      description: 'Appointments checked and booked directly in chat built on Zapier.',
    },
    {
      icon: 'GitBranch',
      title: 'Action-Taking',
      description: 'Lookups, updates, and processes executed, not just described built on Zapier.',
    },
    {
      icon: 'Shield',
      title: 'Clean Human Handoff',
      description: 'Complex cases escalated with full context attached built on Zapier.',
    },
    {
      icon: 'BrainCircuit',
      title: 'Production-Ready',
      description: 'Error handling, monitoring, and staged rollout built for reliability on Zapier.',
    },
  ],
  processSteps: [
    {
      number: '01',
      title: 'Free Audit',
      description: 'We map your workflow and confirm Zapier is genuinely the right platform for your chatbot needs.',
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
      description: 'We monitor, refine, and expand as the system proves itself on real conversations.',
    },
  ],
  stats: [
    { value: 'Free', label: 'Automation Audit' },
    { value: 'Staged', label: 'Rollout With Human Review' },
    { value: 'One', label: 'Workflow First, Then the Next' },
    { value: 'Yours', label: 'Built in Your Accounts' },
  ],
  bestFor: [
    'Straightforward workflows',
    'Teams wanting to self-serve simple changes',
    'Fast deployment with large app library',
    'Low to moderate volume',
  ],
  considerAlternatives: [
    'High volume (per-task pricing adds up)',
    'Complex data requirements',
    'Enterprise-grade control needed',
    'Data sensitivity requiring self-hosting',
  ],
  relatedSolutions: [
    {
      title: 'AI Chatbots with Salesforce',
      slug: 'ai-chatbots/with-salesforce',
      description: 'Enterprise-grade chatbots built on Salesforce.',
    },
    {
      title: 'AI Workflow Automation with Zapier',
      slug: 'ai-workflow-automation/with-zapier',
      description: 'Multi-step automation workflows on Zapier.',
    },
      {
  title: 'Customer Support Automation with Zapier',
  slug: 'customer-support-automation/with-zapier',
  description: 'Automate customer inquiries, support ticket management, and follow-ups across your support tools.',
},
  ],
  faqQuestions: [
    {
      question: 'Can Zapier run an AI chatbot?',
      answer: 'Yes. Zapier is a no-code automation platform that, by Zapier\'s count, connects to more than 10,000 apps, and it\'s well suited to straightforward workflows and teams that want to self-serve simple changes later.',
    },
    {
      question: 'What does this cost to run?',
      answer: 'Zapier bills per task: each successful action step uses one task, while triggers and built-in tools such as Filter and Formatter do not. The free plan includes 100 tasks a month and two-step Zaps only, so most production builds need a paid plan. Any AI model the workflow calls adds its own usage cost. We estimate these from your volumes during the free audit, and we will tell you if your volume points to a cheaper platform.',
    },
    {
      question: 'Do we own the build?',
      answer: 'Yes. The build runs in your own accounts and comes with documentation, so your team, or any developer you choose, can change it without depending on us.',
    },
    {
      question: 'What do AI chatbots on Zapier do?',
      answer: 'An AI chatbot uses a language model to understand and respond in natural language, answering from a business\'s own content and taking actions like booking or routing far beyond old script-based bots. Built on Zapier, it is the best fit for straightforward workflows and teams that want to self-serve simple changes later.',
    },
  ],
  cta: 'Want an AI chatbot running on Zapier?',
  bookingLink: '/free-automation-audit',

  // Page layout for app/solutions/[service]/[slug]: section order, titles and page-specific props.
  page: {
    schema: { name: 'AI Chatbots with Zapier', serviceType: 'AI Chatbot Development' },
    blocks: [
      {
        type: 'HeroSection',
        props: {
          primaryCta: { text: 'Book a Free Audit', href: '/free-automation-audit' },
          secondaryCta: { text: 'Learn More', href: '#why-zapier' },
          visual: { $element: 'ChatbotHeroMockup', props: { platform: 'zapier' } },
          stats: {
            $ref: 'stats',
            slice: [0, 3],
          },
          breadcrumb: [
            { label: 'Home', href: '/' },
            { label: 'Solutions', href: '/solutions' },
            { label: 'AI Chatbots', href: '/solutions/ai-chatbots' },
            { label: 'With Zapier', href: '/solutions/ai-chatbots/with-zapier' },
          ],
        },
      },
      {
        type: 'ContentSection',
        section: 'Why Zapier for AI Chatbots',
        props: { eyebrow: 'Why this platform',
          id: 'why-zapier',
          title: 'Why Zapier for AI Chatbots',
          imageRight: true,
          stats: [
            { value: 'Free', label: 'Automation Audit' },
            { value: 'Staged', label: 'Rollout With Human Review' },
            { value: 'One', label: 'Workflow First, Then the Next' },
            { value: 'Yours', label: 'Built in Your Accounts' },
          ],
        },
      },
      { type: 'FeatureGrid', props: {
  title: 'What We Build',
  subtitle: 'What we build for AI chatbots on Zapier',
  columns: 3,
  background: 'paper',
} },
      {
        type: 'ContentSection',
        section: 'What a Production Build Includes',
        props: { eyebrow: 'Production build',
          id: 'production-build',
          title: 'What a Production Build Includes',
          cta: { text: 'See Our Process', href: '#how-we-work' },
          background: 'paper',
        },
      },
      {
        type: 'ContentSection',
        section: 'Typical Workflows on Zapier',
        props: { eyebrow: 'Typical workflows',
          id: 'workflows',
          title: 'Typical Workflows on Zapier',
          imageRight: true,
        },
      },
      { type: 'ProcessSteps', props: {
  title: 'How We Work',
  subtitle: 'Four steps from free audit to hand-over for chatbots on Zapier',
  background: 'muted',
} },
      { type: 'PlatformComparison', props: { title: 'Is Zapier Right for You?', subtitle: 'We\'ll tell you honestly if Zapier is the right platform for your chatbot needs.' } },
      { type: 'StatsSection', props: { eyebrow: 'How we work with you', title: 'Why Choose Clickmasters for Zapier Chatbots' } },
      { type: 'FAQSection', props: { title: 'Zapier Chatbot FAQs', subtitle: 'Common questions about chatbots on Zapier' } },
      { type: 'RelatedSolutions' },
      {
        type: 'CTASection',
        props: {
          subtitle: 'Book a free automation audit we\'ll scope the build and confirm the platform fit honestly.',
          primaryCta: { text: 'Book a Free Automation Audit', href: { $ref: 'bookingLink' } },
          secondaryCta: { text: 'View All Solutions', href: '/solutions' },
          background: 'gradient',
        },
      },
    ],
  },
};

export default aiChatbotsWithZapier;