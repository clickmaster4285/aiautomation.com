// app/projects/[slug]/page.tsx
// Concept project pages. Copy: content/projects/index.ts; layout: the pillar template used by /services.
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import PillarPage from '@/components/pillar/PillarPage';
import ConceptProjects, { SampleTestimonials } from '@/components/projects/ConceptProjects';
import { PageJsonLd } from '@/components/seo/PageJsonLd';
import { stripMarkup } from '@/components/solutions/sections/variants/RichText';
import { getProject, projectNames } from '@/content/projects';
import { PROJECT_LABEL, PROJECT_SLUGS, projectPath, type ProjectSlug } from '@/content/projects/data';
import { canonicalUrl } from '@/lib/canonical';
import { withSocialDefaults } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return withSocialDefaults({
    title: project.title,
    description: project.metaDescription,
    alternates: { canonical: canonicalUrl(`/projects/${slug}`) },
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const name = projectNames[slug];
  const path = projectPath(slug as ProjectSlug);
  const faqs = project.sections.find((s) => s.type === 'faq')?.items ?? [];

  return (
    <>
      {/* WebPage and FAQPage only: a concept design is not a Service, Product or Review. */}
      <PageJsonLd
        name={name}
        path={path}
        description={project.metaDescription ?? ''}
        parent={{ name: 'Projects', path: '/projects' }}
        extraNodes={[
          {
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.title,
              acceptedAnswer: { '@type': 'Answer', text: stripMarkup(f.description ?? '') },
            })),
          },
        ]}
      />
      <PillarPage
        data={project}
        badge={PROJECT_LABEL}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Projects', href: '/projects' },
          { label: name, href: path },
        ]}
      />
      <div className="mx-auto max-w-[84vw] px-6">
        <SampleTestimonials slugs={[slug as ProjectSlug]} />
      </div>
      <ConceptProjects
        slugs={PROJECT_SLUGS.filter((s) => s !== slug)}
        label="More projects"
        heading={['Other systems we have', 'designed']}
      />
    </>
  );
}
