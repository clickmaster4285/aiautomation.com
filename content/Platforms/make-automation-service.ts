
// content/Platforms/make-automation-services.ts
import { ServiceContent } from '../type';

export const makeAutomationService: ServiceContent = {
  slug: 'make-automation-services',
  title: 'Make.com Automation Services & Make Experts | Clickmasters',
  metaDescription:
    'Make.com automation services: Clickmasters builds Make scenarios that connect your apps, process data and run complex workflows. Book a free audit.',
  keywords:
    'make automation services, make.com automation services, make.com experts, make automation agency, make consultant, make scenario development, make integrations, make.com automation USA',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Make.com Automation Services for Complex, Visual Workflows',
      subheading:
        'Our Make automation services help U.S. businesses create visual workflows that connect applications, process data, and automate complex operational tasks. As an AI automation agency for Make.com builds, we add AI steps where a scenario needs to read, classify or draft.',
      content: [
        'Our Make automation services help U.S. businesses create visual workflows that connect applications, process data, and automate complex operational tasks. From simple scenarios to advanced multi-route automation, our Make experts build reliable workflows that reduce repetitive work and improve how information moves across your business.',
      ],
      ctas: [
        {
          text: 'Book Your Make Automation Consultation',
          link: '/free-automation-audit',
          primary: true,
        },
      ],
      image: {
        src: '/images/make-hero.png',
        alt: 'Make Automation Services',
        width: 1200,
        height: 1000,
        fadeEdges: true,
      },
    },

    // ========== TEXT: Complex Workflows ==========
    {
      type: 'text',
      heading: 'Make Automation for Complex Business Workflows',
      image: { src: '/images/rob.png', alt: 'Friendly white robot with a smiling digital face' },
      content: [
        'Manual business processes become harder to manage as your company grows. Our Make automation services turn repetitive processes into connected visual workflows that can handle multiple actions and decision paths.',
        'We start by understanding the complete workflow rather than immediately building individual scenarios. Our Make consultants identify data sources, workflow rules, triggers, outputs, and exceptions before implementation. This creates automation that is easier to manage and scale.',
      ],
    },

    // ========== FEATURES: Strategy & Implementation ==========
    {
      type: 'features',
      heading: 'Make Automation Strategies & Implementation',
      items: [
        {
          title: 'Workflow Mapping',
          description:
            'Document inputs, outputs, decisions, and dependencies before automation begins.',
          icon: 'Map',
        },
        {
          title: 'Scenario Architecture',
          description:
            'Organize workflows into structured and manageable Make scenarios.',
          icon: 'GitBranch',
        },
        {
          title: 'Routing Logic',
          description:
            'Create conditional paths for different data, customers, or business requirements.',
          icon: 'GitBranch',
        },
        {
          title: 'Data Transformation',
          description:
            'Convert information into the formats required by connected systems.',
          icon: 'Database',
        },
        {
          title: 'Error Handling',
          description:
            'Plan for missing records, failed requests, and unexpected responses.',
          icon: 'AlertTriangle',
        },
        {
          title: 'Scenario Optimization',
          description:
            'Reduce unnecessary steps and simplify workflow structure for better performance.',
          icon: 'BarChart',
        },
      ],
    },

    // ========== TEXT: Results ==========
    {
      type: 'text',
      heading: 'What Results Customers Get From Make Automation',
      content: [
        'Our Make workflow automation services help businesses transform manual processes into structured scenarios.',
        'The goal is to improve speed, consistency, and operational efficiency.',
        '• Reduce repetitive processing and manual data handling.',
        '• Connect fragmented business systems and workflows.',
        '• Process incoming information more consistently.',
        '• Improve workflow visibility and internal handoffs.',
      ],
    },

    // ========== FEATURES: Delivery Process ==========
    {
      type: 'features',
      heading: 'How We Deliver Make Automation Services',
      items: [
        {
          title: 'Discovery',
          description:
            'Understand your current business process and automation requirements.',
          icon: 'Search',
        },
        {
          title: 'Scenario Development',
          description:
            'Build modules, filters, routes, APIs, and webhook connections.',
          icon: 'Workflow',
        },
        {
          title: 'Testing',
          description:
            'Validate different routes, inputs, and expected workflow outputs.',
          icon: 'CheckCircle',
        },
        {
          title: 'Launch & Optimization',
          description:
            'Deploy scenarios and improve them as your workflows evolve.',
          icon: 'Rocket',
        },
      ],
    },

    // ========== FEATURES: Why Clickmasters ==========
    {
      type: 'features',
      heading: 'Why Choose Clickmasters for Make Automation Experts?',
      items: [
        {
          title: 'Custom Architecture',
          description:
            'Every scenario is built around your actual workflow and operational requirements.',
          icon: 'Settings',
        },
        {
          title: 'Advanced Logic',
          description:
            'Support for routes, filters, webhooks, APIs, and data transformations.',
          icon: 'GitBranch',
        },
        {
          title: 'Scalable Automation',
          description:
            'Scenarios designed to adapt as your business requirements change.',
          icon: 'TrendingUp',
        },
        {
          title: 'U.S. Business Focus',
          description:
            'Commercial automation services designed for companies across the USA.',
          icon: 'Globe',
        },
      ],
    },

    // ========== INDUSTRIES ==========
    {
      type: 'industries',
      heading: 'Industries We Serve',
      subheading:
        'Our Make automation services in the USA help businesses with processes that require data movement and complex routing. They also support repeatable operational workflows across growing teams.',
      items: [
        {
          title: 'SaaS Companies',
          description:
            'Automate customer, subscription, support, and operational workflows.',
        },
        {
          title: 'Marketing Agencies',
          description:
            'Connect campaign data, lead sources, reporting systems, and client processes.',
        },
        {
          title: 'E-commerce',
          description:
            'Automate order, customer, fulfillment, and reporting workflows.',
        },
        {
          title: 'Professional Services',
          description:
            'Connect intake, onboarding, project management, and administrative systems.',
        },
        {
          title: 'Real Estate',
          description:
            'Automate lead processing, internal routing, and property-related workflows.',
        },
        {
          title: 'Recruitment',
          description:
            'Automate candidate data processing, notifications, and internal hiring processes.',
        },
      ],
    },

    // ========== CASE STUDIES ==========
    {
      type: 'casestudies',
      heading: 'Make Automation Case Studies',
      items: [
        {
          title: 'Multi-Source Lead Processing',
          challenge:
            'A business received leads from several sources and manually organized each submission.',
          solution:
            'A Make scenario normalized incoming data and routed each lead through the appropriate workflow.',
          result:
            'Lead processing became faster and more consistent.',
        },
        {
          title: 'Automated Reporting',
          challenge:
            'An operations team manually combined data from different systems every week.',
          solution:
            'A scheduled Make workflow collected, transformed, and organized the required information.',
          result:
            'The team spent less time assembling data manually.',
        },
        {
          title: 'Order Workflow Automation',
          challenge:
            'Multiple manual actions were required after every qualifying customer order.',
          solution:
            'A multi-step Make scenario processed the order and initiated the appropriate downstream actions.',
          result:
            'The business created a more repeatable fulfillment process.',
        },
      ],
    },

    // ========== REVIEWS ==========
    {
      type: 'reviews',
      heading: 'Customer Reviews',
      items: [
        {
          quote:
            'The Make automation service helped us replace a complicated manual process with a clear visual scenario.',
          author: 'Olivia M.',
        },
        {
          quote:
            'Our Make consultant created advanced workflow automation around our actual business rules.',
          author: 'Ethan R.',
        },
        {
          quote:
            'The new Make scenarios reduced repetitive processing and made our data workflow easier to manage.',
          author: 'Sophia T.',
        },
        {
          quote:
            'We needed API-driven automation, and their Make automation expert built a much more connected process.',
          author: 'Noah C.',
        },
        {
          quote:
            'Their Make workflow automation audit helped us simplify several scenarios that had become unnecessarily complicated.',
          author: 'Ava T.',
        },
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Make Automation Services FAQs',
      items: [
        {
          title: 'What are Make automation services?',
          description:
            'Make automation services involve designing and building automated scenarios that connect applications, process data, and perform business actions.',
        },
        {
          title: 'What does a Make expert do?',
          description:
            'A Make expert creates scenarios using modules, routes, filters, webhooks, APIs, data transformation, and error-handling logic.',
        },
        {
          title: 'Can Make automate complex workflows?',
          description:
            'Yes. Make can support multi-step workflows containing multiple routes, filters, transformations, and connected systems.',
        },
        {
          title: 'Can Make connect to custom APIs?',
          description:
            'Yes. API connectivity can be used when the required external system provides suitable endpoints.',
        },
        {
          title: 'Can you optimize existing Make scenarios?',
          description:
            'Yes. Existing scenarios can be reviewed for unnecessary operations, routing issues, errors, and structural improvements.',
        },
        {
          title: 'How much do automation services cost?',
          description:
            'Pricing depends on scenario complexity, integrations, data transformations, custom APIs, and support requirements.',
        },
        {
          title: 'Do you provide Make automation services in the USA?',
          description:
            'Yes. We provide custom Make automation and workflow development services for U.S. businesses.',
        },
      ],
    },

    // ========== CTA ==========
    {
      type: 'cta',
      heading: 'Ready to Build Powerful Workflows With Make?',
      subheading:
        'Let our Make automation experts build reliable visual workflows around your business processes.',
      cta: {
        text: 'Book Your Make Automation Consultation',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};

