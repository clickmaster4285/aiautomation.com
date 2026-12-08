// app/platforms/[slug]/page.tsx
import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';
import type { Section } from '@/content/type';
import { platformContent, platformSlugs } from '@/content/Platforms';
import CmsRoute, { cmsRouteMetadata } from '@/components/cms/CmsRoute';
import { canonicalUrl } from '@/lib/canonical';
import { withSocialDefaults } from '@/lib/seo';
import { withPlatformLinks, platformRelatedLinks } from '@/lib/inline-links';
import { RelatedLinks } from '@/components/seo/RelatedLinks';
import { PLATFORMS } from '@/lib/link-graph';
import { HubJsonLd } from '@/components/seo/HubJsonLd';
import PillarPage from '@/components/pillar/PillarPage';
import { stripMarkup } from '@/components/solutions/sections/variants/RichText';

const Hero = dynamic(() => import('@/components/platforms/Hero').then((mod) => mod.default));
const TextSec = dynamic(() => import('@/components/platforms/TextSec').then((mod) => mod.default));
const FeatureSec = dynamic(() => import('@/components/platforms/FeatureSec').then((mod) => mod.default));
const GridSec = dynamic(() => import('@/components/platforms/GridSec').then((mod) => mod.default));
const FaqSec = dynamic(() => import('@/components/platforms/FAQSec').then((mod) => mod.default));
const CTASec = dynamic(() => import('@/components/platforms/CTASec').then((mod) => mod.default));
const StepSec = dynamic(() => import('@/components/platforms/StepSec').then((mod) => mod.default));
const PainPoint = dynamic(() => import('@/components/platforms/PainPoint').then((mod) => mod.default));
// ✅ NEW
const IndustriesSec = dynamic(() => import('@/components/platforms/IndustriesSec').then((mod) => mod.default));
const CaseStudiesSec = dynamic(() => import('@/components/platforms/CaseStudiesSec').then((mod) => mod.default));
const ReviewsSec = dynamic(() => import('@/components/platforms/ReviewsSec').then((mod) => mod.default));

// Map section type to component
const sectionMap: Record<string, ComponentType<{ section: Section; bg?: string }>> = {
  hero: Hero,
  text: TextSec,
  features: FeatureSec,
  grid: GridSec,
  faq: FaqSec,
  cta: CTASec,
  steps: StepSec,
  painpoint: PainPoint,
  // ✅ NEW
  industries: IndustriesSec,
  casestudies: CaseStudiesSec,
  reviews: ReviewsSec,
};

// Section backgrounds follow the landing page's paper / ink / secondary rhythm (same as industries).
const BG_RHYTHM = ['bg-paper', 'bg-ink', 'bg-secondary'];

// Generate static paths for all platforms
export async function generateStaticParams() {
  return platformSlugs.map((slug) => ({ slug }));
}

// Generate metadata – await params
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; // ✅ unwrap the Promise
  const content = platformContent[slug];
  // Not a code-owned platform → a Nexus CMS page may live here.
  if (!content) return cmsRouteMetadata(`/platforms/${slug}`);
  return withSocialDefaults({
    title: content.title,
    description: content.metaDescription,
    keywords: content.keywords,
    alternates: {
      canonical: canonicalUrl(`/platforms/${slug}`),
    },
    // Rewritten (pillar) pages carry their own share image.
    ...(content.ogImage
      ? {
          openGraph: {
            title: content.title,
            description: content.metaDescription,
            type: 'website',
            images: [{ url: content.ogImage, width: 1200, height: 630 }],
          },
        }
      : {}),
  });
}

// Render the page – await params
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; // ✅ unwrap the Promise
  const content = platformContent[slug];
  if (!content) return <CmsRoute path={`/platforms/${slug}`} />;

  const path = `/platforms/${slug}`;
  const platform = Object.values(PLATFORMS).find((p) => p.page === slug);
  const name = platform ? `${platform.name} Automation Services` : content.title.split('|')[0].trim();
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Platforms', path: '/platforms' },
    { name, path },
  ];
  // FAQPage markup mirrors the visible FAQ, only on pages that opt in (rewritten pillar pages).
  const faqs = content.faqSchema
    ? (content.sections.find((s) => s.type === 'faq')?.items ?? []).map((i) => ({
        question: i.title ?? '',
        answer: stripMarkup(i.description ?? ''),
      }))
    : undefined;
  const related = (
    <RelatedLinks
      title={platform ? `What we build on ${platform.name}` : 'Related automation solutions'}
      eyebrow="Solutions"
      links={platformRelatedLinks(slug)}
    />
  );

  // Rewritten platform pages use the pillar template from /services; their copy carries its own links,
  // so the automatic inline linker is skipped. app/platforms/layout.tsx emits no BreadcrumbList, so HubJsonLd does.
  if (content.template === 'pillar') {
    return (
      <>
        <HubJsonLd faqs={faqs} hub={{ name, title: content.title, description: content.metaDescription ?? '', path, crumbs }} />
        <PillarPage data={content} badge="Platforms" crumbs={crumbs.map((c) => ({ label: c.name, href: c.path }))} />
        {related}
      </>
    );
  }

  return (
    <div className="bg-paper text-ink">
      <HubJsonLd hub={{ name, title: content.title, description: content.metaDescription ?? '', path, crumbs }} />
      {withPlatformLinks(slug, content.sections).map((section, idx) => {
        const Component = sectionMap[section.type];
        if (!Component) return null;
        return <Component key={idx} section={section} bg={BG_RHYTHM[idx % BG_RHYTHM.length]} />;
      })}
      {related}
    </div>
  );
}