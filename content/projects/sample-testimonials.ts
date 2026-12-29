// content/projects/sample-testimonials.ts
// SAMPLE testimonials: the people and companies are invented. Local `next dev` only; production builds get an
// empty list, so none of this text is published. When a real client approves a quote in writing, add it to a
// new file without the NODE_ENV check. Never put these in Review or AggregateRating markup.
import type { ProjectSlug } from './data';

export type SampleTestimonial = { headline: string; quote: string; name: string; role: string; company: string };

export const SAMPLE_TESTIMONIALS: Partial<Record<ProjectSlug, SampleTestimonial>> =
  process.env.NODE_ENV === 'development'
    ? {
        'leadflow-ai': {
          headline: 'Our lead management process became much more organized.',
          quote:
            'We were spending too much time manually reviewing enquiries, updating our CRM and following up with potential customers. The proposed AI automation workflow brought these activities into one connected process. It gave our sales team better visibility into incoming leads and helped us establish a more consistent follow-up routine.',
          name: 'James Mitchell',
          role: 'Sales Operations Manager',
          company: 'Fictional B2B Services Company',
        },
        supportiq: {
          headline: 'A smarter approach to handling repetitive customer enquiries.',
          quote:
            'Our support team regularly handles questions about orders, deliveries and product information. Having an AI assistant connected to a structured knowledge base gives us a much more organized way to handle routine enquiries while keeping human support available for more complicated situations.',
          name: 'Sarah Thompson',
          role: 'Customer Experience Director',
          company: 'Fictional E-commerce Brand',
        },
        'docuflow-ai': {
          headline: 'Document processing should not consume the entire working day.',
          quote:
            'Managing invoices and financial documents manually creates unnecessary administrative work. The document automation concept demonstrated how information extraction, validation and approval workflows could work together. What stood out was the structured review process and the visibility it provides to finance teams.',
          name: 'David Anderson',
          role: 'Finance Manager',
          company: 'Fictional Accounting Firm',
        },
        'voicedesk-ai': {
          headline: 'A more efficient way to manage incoming business calls.',
          quote:
            'Handling appointment requests while managing daily business operations can be challenging. The AI receptionist solution showed how incoming calls, appointment scheduling and customer notifications could be connected. We particularly liked the option to transfer more complicated requests to a human team member.',
          name: 'Emily Carter',
          role: 'Operations Director',
          company: 'Fictional Professional Services Company',
        },
      }
    : {};
