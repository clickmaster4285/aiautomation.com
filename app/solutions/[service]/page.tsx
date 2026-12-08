// app/solutions/[service]/page.tsx
// Every solution type page, e.g. /solutions/ai-agents.
// Content and layout come from content/Solutions/<service>.ts; the template is components/solutions/SolutionPage.
// Rewritten hubs set `pillar` and render with the pillar template used by the /services pages instead.
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { SolutionPage, solutionMetadata, ChildPages, RelatedProducts } from '@/components/solutions/SolutionPage';
import PillarPage from '@/components/pillar/PillarPage';
import { HubJsonLd } from '@/components/seo/HubJsonLd';
import { stripMarkup } from '@/components/solutions/sections/variants/RichText';
import { solutionBreadcrumbs } from '@/lib/link-graph';
import { SOLUTION_HUBS, getSolutionHub } from '@/content/Solutions/pages';

type Props = { params: Promise<{ service: string }> };

// Only registered services exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(SOLUTION_HUBS).map((service) => ({ service }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service } = await params;
  const content = getSolutionHub(service);
  return content ? solutionMetadata(content) : {};
}

export default async function SolutionHubPage({ params }: Props) {
  const { service } = await params;
  const content = getSolutionHub(service);
  if (!content) notFound();
  const pillar = content.pillar;
  if (!pillar) return <SolutionPage content={content} />;

  const crumbs = solutionBreadcrumbs(content.url);
  const name = crumbs[crumbs.length - 1]?.name ?? content.page.schema.name;
  // FAQPage markup mirrors the visible FAQ, only on pages that opt in.
  const faqs = pillar.faqSchema
    ? (pillar.sections.find((s) => s.type === 'faq')?.items ?? []).map((i) => ({
        question: i.title ?? '',
        answer: stripMarkup(i.description ?? ''),
      }))
    : undefined;
  return (
    <>
      {/* app/solutions/layout.tsx already emits the BreadcrumbList. */}
      <HubJsonLd
        faqs={faqs}
        breadcrumbs={false}
        hub={{ name, title: content.titleTag, description: content.metaDescription, path: content.url, crumbs }}
      />
      <PillarPage
        data={pillar}
        badge="Solutions"
        crumbs={crumbs.map((c) => ({ label: c.name, href: c.path }))}
      />
      <ChildPages url={content.url} />
      <RelatedProducts url={content.url} />
    </>
  );
}
