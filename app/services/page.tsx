// app/services/page.tsx
import ConceptProjects from '@/components/projects/ConceptProjects';
import { PROJECT_SLUGS } from '@/content/projects/data';
import type { Metadata } from 'next';
import type { ElementType } from 'react';
import Link from 'next/link';
import { serviceCategories } from '@/content/services/index';
import { HeroSection } from '@/components/solutions/sections/Hero';
import { SectionLabel } from '@/components/landingPage/Shared';
import CtaBand from '@/components/landingPage/CtaBand';
import {
  Workflow,
  RefreshCw,
  Bot,
  BarChart3,
  Brain,
  MessageSquare,
  PhoneCall,
  BookOpen,
  Target,
  Lightbulb,
  Briefcase,
  ArrowRight,
  BrainCircuit,
} from 'lucide-react';
import { canonicalUrl } from '@/lib/canonical';
import { withSocialDefaults } from '@/lib/seo';
import { HubJsonLd } from '@/components/seo/HubJsonLd';
import { hubSeo } from '@/lib/hub-seo';
import { COMPANY_FACTS } from '@/lib/company-facts';

export const metadata: Metadata = withSocialDefaults({
  title: 'AI Automation Services for Operating Teams | Clickmasters',
  description:
    'Clickmasters AI automation services cover workflows, process automation, agents, chatbots, voice, reporting, and custom development. Book a free audit.',
  alternates: {
    canonical: canonicalUrl('/services'),
  },
});

const allServices = serviceCategories.flatMap((category) => category.services);

const PLATFORM_LINKS: [string, string][] = [
  ['Zapier', '/platforms/zapier-automation-services'],
  ['Make', '/platforms/make-automation-services'],
  ['n8n', '/platforms/n8n-automation-services'],
  ['HubSpot', '/platforms/hubspot-automation-services'],
  ['Airtable', '/platforms/airtable-automation-services'],
  ['GoHighLevel', '/platforms/gohighlevel-automation-services'],
];

// ── Problem → service (section 03). Wording follows each service page's own scope. ──
const PROBLEM_FIT: { problem: string; service: string; href: string; examples?: { label: string; href: string } }[] = [
  { problem: 'Your team copies data between apps and repeats the same steps every day.', service: 'AI Workflow Automation', href: '/services/ai-workflow-automation', examples: { label: 'Examples', href: '/solutions/ai-workflow-automation' } },
  { problem: 'A process crosses departments, with hand-offs and approvals that stall.', service: 'Business Process Automation', href: '/services/business-process-automation', examples: { label: 'Examples', href: '/solutions/business-process-automation' } },
  { problem: 'The work happens in a legacy system or portal that has no API.', service: 'Robotic Process Automation (RPA)', href: '/services/robotic-process-automation' },
  { problem: 'Someone builds the same reports by hand every week or month.', service: 'AI Reporting Automation', href: '/services/ai-reporting-automation', examples: { label: 'Examples', href: '/solutions/reporting-automation' } },
  { problem: 'A task needs judgment across several tools, not just fixed rules.', service: 'AI Agent Development', href: '/services/ai-agent-development', examples: { label: 'Examples', href: '/solutions/ai-agents' } },
  { problem: 'Customers ask the same questions on your website and in support.', service: 'AI Chatbots', href: '/services/ai-chatbots', examples: { label: 'Examples', href: '/solutions/ai-chatbots' } },
  { problem: 'Calls go unanswered, or bookings wait until someone is free.', service: 'AI Voice Agents', href: '/services/ai-voice-agents', examples: { label: 'Examples', href: '/solutions/ai-voice-agents' } },
  { problem: 'Staff spend time searching documents and policies for answers.', service: 'AI Knowledge Assistants', href: '/services/ai-knowledge-assistants' },
  { problem: 'New leads wait too long for a reply or never reach the right person.', service: 'AI Lead Generation', href: '/services/ai-lead-generation', examples: { label: 'Case study', href: '/case-studies/ai-receptionist-lead-response-automation' } },
  { problem: 'You know AI could help but not where to start or what rules to set.', service: 'AI Strategy & Advisory', href: '/services/ai-strategy-advisory' },
  { problem: 'You need an AI application that off-the-shelf tools cannot provide.', service: 'Custom AI Development', href: '/services/custom-ai-development' },
];

// ── Engagement steps (section 04). Same terms as /free-automation-audit; no prices or timelines promised. ──
const ENGAGEMENT_STEPS = [
  { title: 'Free automation audit', body: 'A 30-minute call with no obligation. We map one workflow with you and give a straight answer on whether automation is worth it.' },
  { title: 'Written proposal', body: 'If there is a fit, the proposal sets out scope, platforms, deliverables, usage costs and timeline. We do not publish fixed prices.' },
  { title: 'Built in your tools', body: 'The automation is built inside the tools you already use, so there is nothing new to migrate to.' },
  { title: 'Documented hand-over', body: 'You get the documentation and the build is handed over for your team to own and change.' },
];

// ── Icon per service subpage ──
const serviceIconMap: Record<string, ElementType> = {
  'ai-workflow-automation': Workflow,
  'business-process-automation': RefreshCw,
  'robotic-process-automation': Bot,
  'ai-reporting-automation': BarChart3,
  'ai-agent-development': Brain,
  'ai-chatbots': MessageSquare,
  'ai-voice-agents': PhoneCall,
  'ai-knowledge-assistants': BookOpen,
  'ai-lead-generation': Target,
  'ai-strategy-advisory': Lightbulb,
  'custom-ai-development': Briefcase,
};

const heroData = {
  badge: 'Services',
  heading: 'AI Automation Services Built for Production',
  subheading:
    'Eleven focused services, from workflow automation and AI agents to chatbots, voice agents, reporting and strategy, plus four overview pages that group them. Each one is built inside the tools you already use, documented, and handed over for your team to own.',
  primaryCta: {
    text: 'Book a Free Audit',
    href: '/free-automation-audit',
  },
  leadName: 'AI automation services',
  textSize: 'xlarge' as const,
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <HubJsonLd hub={hubSeo.services} />
      <HeroSection {...heroData} />

      {/* ── 01 ALL SERVICES (homepage "What we build" layout) ── */}
      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-[84vw] px-6">
          <SectionLabel label="All services" marker="01" />
          <div className="mb-8 flex flex-col gap-6 md:mb-10 md:grid md:grid-cols-2 md:gap-8">
            <h2 className="display text-4xl sm:text-5xl md:text-6xl">
              Explore our <span className="display-italic text-brand">services</span>
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground md:self-end md:text-right md:text-lg">
              Each service has its own page. Pick the one that matches the problem you are solving, or book a
              free audit and we will point you to the right one.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {allServices.map((service, i) => {
              const Icon = serviceIconMap[service.slug] || BrainCircuit;
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col bg-paper p-6 transition-colors duration-300 hover:bg-ink hover:text-white md:p-8"
                >
                  <div className="mb-6 flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center border border-brand/30 bg-brand/10 transition-colors duration-300 group-hover:border-brand group-hover:bg-brand">
                      <Icon className="h-5 w-5 text-brand transition-colors duration-300 group-hover:text-white" aria-hidden="true" />
                    </span>
                    <span className="eyebrow text-xs text-muted-foreground transition-colors duration-300 group-hover:text-white/50">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="display mb-3 text-2xl md:text-3xl">{service.title}</h3>
                  <p className="mb-6 text-sm leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-white/70 md:text-base">
                    {service.description}
                  </p>
                  <span className="eyebrow mt-auto inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors duration-300 group-hover:text-brand md:text-sm">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
            {allServices.length % 3 !== 0 && (
              <Link
                href="/free-automation-audit"
                data-cta-position="services-grid"
                className={`group flex h-full flex-col justify-between bg-ink p-6 text-white transition-colors duration-300 hover:bg-brand md:p-8 ${
                  allServices.length % 3 === 1 ? 'lg:col-span-2' : ''
                }`}
              >
                <h3 className="display text-2xl md:text-3xl">
                  Not sure where <span className="display-italic">to start?</span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70 group-hover:text-white/90 md:text-base">
                  Book a free automation audit. We review your processes and tell you which service fits first.
                </p>
                <span className="eyebrow mt-6 inline-flex items-center gap-2 text-xs md:text-sm">
                  Book a free audit
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ── 02 PLATFORMS (homepage integrations layout) ── */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-[84vw] px-6">
          <SectionLabel label="Platforms" marker="02" />
          <div className="mb-8 flex flex-col gap-6 md:mb-10 md:grid md:grid-cols-2 md:gap-8">
            <h2 className="display text-4xl sm:text-5xl md:text-6xl">
              Built on the platforms <span className="display-italic text-brand">you already use</span>
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground md:self-end md:text-right md:text-lg">
              We deliver these services on the automation and CRM platforms your team already runs, so there is
              nothing new to migrate to.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
            {PLATFORM_LINKS.map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex h-full items-center justify-between gap-3 bg-paper p-5 transition-colors duration-300 hover:bg-ink hover:text-white md:p-6"
                >
                  <span className="display text-lg md:text-xl">{label}</span>
                  <ArrowRight className="h-4 w-4 text-brand transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/platforms"
            className="eyebrow mt-6 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-brand md:text-sm"
          >
            See all platforms <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ── 03 WHICH SERVICE FITS ── */}
      <section className="bg-paper py-16 md:py-24" aria-labelledby="which-service">
        <div className="mx-auto max-w-[84vw] px-6">
          <SectionLabel label="Choosing" marker="03" />
          <div className="mb-8 flex flex-col gap-6 md:mb-10 md:grid md:grid-cols-2 md:gap-8">
            <h2 id="which-service" className="display text-4xl sm:text-5xl md:text-6xl">
              Which AI automation service <span className="display-italic text-brand">fits your problem</span>
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground md:self-end md:text-right md:text-lg">
              Start from the problem, not the technology. Find the line that sounds like your week and open that
              service. If two fit, the free audit tells you which to do first.
            </p>
          </div>
          <ul className="grid gap-px border border-border bg-border md:grid-cols-2">
            {PROBLEM_FIT.map((row) => (
              <li key={row.href} className="flex flex-col gap-2 bg-paper p-5 md:p-6">
                <p className="text-base leading-relaxed">{row.problem}</p>
                <p className="text-sm text-muted-foreground">
                  <Link href={row.href} className="font-medium text-brand underline-offset-4 hover:underline">
                    {row.service}
                  </Link>
                  {row.examples && (
                    <>
                      {' · '}
                      <Link href={row.examples.href} className="underline-offset-4 hover:text-brand hover:underline">
                        {row.examples.label}
                      </Link>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 04 HOW EVERY ENGAGEMENT WORKS ── */}
      <section className="bg-secondary py-16 md:py-24" aria-labelledby="how-we-work">
        <div className="mx-auto max-w-[84vw] px-6">
          <SectionLabel label="How we work" marker="04" />
          <div className="mb-8 flex flex-col gap-6 md:mb-10 md:grid md:grid-cols-2 md:gap-8">
            <h2 id="how-we-work" className="display text-4xl sm:text-5xl md:text-6xl">
              How every engagement <span className="display-italic text-brand">works</span>
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground md:self-end md:text-right md:text-lg">
              Clickmasters AI Automation is the AI automation practice of Clickmasters, a {COMPANY_FACTS.agencyType}{' '}
              founded in {COMPANY_FACTS.foundingYear}, with {COMPANY_FACTS.projectsDeliveredText}. Every service
              follows the same four steps.
            </p>
          </div>
          <ol className="grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_STEPS.map((step, i) => (
              <li key={step.title} className="bg-paper p-5 md:p-6">
                <span className="text-sm text-brand">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 mb-2 text-lg font-semibold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ConceptProjects slugs={PROJECT_SLUGS} />

      <CtaBand
        data={{
          heading: 'Not sure which service you need?',
          subheading:
            'Book a free automation audit: a working session on your operation. You leave with a clear answer on what to automate first, either way.',
          cta: { text: 'Book Your Free Automation Audit', link: '/free-automation-audit' },
        }}
        ctaPosition="page-end"
      />
    </>
  );
}