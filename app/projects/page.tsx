// app/projects/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { HeroSection } from '@/components/solutions/sections/Hero';
import { SectionLabel } from '@/components/landingPage/Shared';
import CtaBand from '@/components/landingPage/CtaBand';
import ConceptProjects from '@/components/projects/ConceptProjects';
import { PageJsonLd } from '@/components/seo/PageJsonLd';
import { PROJECTS_DISCLAIMER, PROJECT_CARDS, PROJECT_SLUGS, projectPath } from '@/content/projects/data';
import { canonicalUrl } from '@/lib/canonical';
import { withSocialDefaults } from '@/lib/seo';

const description =
  'Four AI automation concept projects from Clickmasters covering leads, customer support, invoices and phone calls, with workflows and architecture.';

export const metadata: Metadata = withSocialDefaults({
  title: 'AI Automation Projects and Solution Designs | Clickmasters',
  description,
  alternates: { canonical: canonicalUrl('/projects') },
});

const INSIDE: [string, string][] = [
  ['The workflow', 'Each step from start to finish, and what it produces.'],
  ['The architecture', 'The tools we suggest, and the job each one does.'],
  ['The rules', 'What the AI may do, and what needs a person to approve it.'],
  ['The tests', 'What a demo must prove before anyone relies on it.'],
];

export default function ProjectsPage() {
  return (
    <>
      <PageJsonLd
        type="CollectionPage"
        name="Projects"
        path="/projects"
        description={description}
        extraNodes={[
          {
            '@type': 'ItemList',
            itemListElement: PROJECT_SLUGS.map((slug, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: PROJECT_CARDS[slug].name,
              url: canonicalUrl(projectPath(slug)),
            })),
          },
        ]}
      />
      <HeroSection
        badge="Concept projects"
        heading="AI Automation Projects and Solution Designs"
        subheading="Explore practical AI automation concepts for sales, customer support, finance and appointments. Each one is designed around a clear business workflow, operational checks you can measure, and human oversight where it matters."
        primaryCta={{ text: 'Book a Free Audit', href: '/free-automation-audit' }}
        leadName="AI automation like our projects"
        textSize="xlarge"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Projects', href: '/projects' },
        ]}
      />

      <ConceptProjects
        slugs={PROJECT_SLUGS}
        marker="01"
        heading={['Four systems,', 'four problems']}
        intro={PROJECTS_DISCLAIMER}
        hubLink={false}
      />

      <section className="bg-ink py-16 text-white md:py-24">
        <div className="mx-auto max-w-[84vw] px-6">
          <SectionLabel label="What is inside" marker="02" dark />
          <div className="pl-sh">
            <h2 className="pl-h2 md:col-span-7">
              Designs you can <span className="display-italic text-brand">check</span>
            </h2>
            <p className="pl-sub text-white/70 md:col-span-5 md:pb-1">
              Every project page covers the same ground. For a design with its system prompt and test method, read the{' '}
              <Link href="/case-studies/ai-receptionist-lead-response-automation" className="pillar-link pillar-link-dark">
                AI receptionist reference design
              </Link>
              .
            </p>
          </div>
          <div className="grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {INSIDE.map(([title, text], i) => (
              <div key={title} className="bg-ink p-6 md:p-8">
                <span className="eyebrow mb-6 block text-xs text-brand">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="display mb-3 text-2xl">{title}</h3>
                <p className="text-sm leading-relaxed text-white/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        data={{
          heading: 'Have a similar problem?',
          subheading: 'Book a free 30-minute audit. We map one workflow with you and give a straight answer on whether it is worth building.',
          cta: { text: 'Discuss a Similar Automation', link: '/free-automation-audit' },
        }}
        ctaPosition="page-end"
      />
    </>
  );
}
