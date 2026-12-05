// components/pillar/PillarPage.tsx
// Pillar template (ServiceContent.template === 'pillar'), built from the homepage / industry design system:
// dot-pattern hero with audit form + marquee, numbered label rows, display headings with an italic brand
// tail, paper / secondary / ink rhythm, homepage FAQ (answers in the HTML) and the ink CTA band.
// A sticky "On this page" bar sits in the right gutter on xl screens; below xl it is a collapsible list.
import type { ServiceContent, Section } from '@/content/type';
import FAQ from '@/components/landingPage/FAQ';
import CtaBand from '@/components/landingPage/CtaBand';
import PillarHero from './PillarHero';
import PillarProse from './PillarProse';
import PillarTable from './PillarTable';
import PillarCards from './PillarCards';
import PillarToc, { type TocItem } from './PillarToc';
import { headingId, toneBg, type Tone } from './shared';

const pad = (n: number) => String(n).padStart(2, '0');

function Body({ section, marker, tone }: { section: Section; marker: string; tone: Tone }) {
  if (section.type === 'grid' && section.columns?.length) return <PillarTable section={section} marker={marker} tone={tone} />;
  if (section.type === 'features' || section.type === 'grid') return <PillarCards section={section} marker={marker} tone={tone} />;
  return <PillarProse section={section} marker={marker} tone={tone} />;
}

export default function PillarPage({
  data,
  crumbs,
  badge = 'AI Services',
}: {
  data: ServiceContent;
  crumbs: { label: string; href: string }[];
  badge?: string;
}) {
  const hero = data.sections.find((s) => s.type === 'hero');
  const faq = data.sections.find((s) => s.type === 'faq');
  const cta = data.sections.find((s) => s.type === 'cta');
  const body = data.sections.filter((s) => !['hero', 'faq', 'cta'].includes(s.type));

  const toc: TocItem[] = body.map((s, i) => ({
    id: headingId(s.heading),
    label: s.eyebrow || s.heading || '',
    marker: pad(i + 1),
  }));
  if (faq) toc.push({ id: 'faq', label: 'FAQ', marker: pad(toc.length + 1) });

  return (
    <div className="bg-paper text-ink">
      {hero && (
        <PillarHero
          section={hero}
          crumbs={crumbs}
          badge={badge}
          formLabel={crumbs[crumbs.length - 1]?.label || 'AI automation'}
        />
      )}

      <div className="relative">
        {/* Below xl: collapsible contents under the hero */}
        <div className="border-b border-border bg-paper py-6 xl:hidden">
          <div className="mx-auto max-w-[84vw] px-6">
            <PillarToc items={toc} variant="inline" />
          </div>
        </div>

        {body.map((section, i) => {
          const tone: Tone = section.tone ?? (i % 2 === 0 ? 'paper' : 'secondary');
          return (
            <section
              key={i}
              id={headingId(section.heading)}
              className={`scroll-mt-24 py-16 md:py-24 ${toneBg[tone]}`}
            >
              <div className="mx-auto max-w-[84vw] px-6">
                {/* Leave the right gutter free for the contents bar on xl screens */}
                <div className="xl:pr-[calc(20rem+3rem)]">
                  <Body section={section} marker={pad(i + 1)} tone={tone} />
                </div>
              </div>
            </section>
          );
        })}

        {/* xl+: sticky contents bar in the right gutter, aligned with the content container's edge */}
        <aside className="pointer-events-none absolute inset-y-0 right-[calc(8vw+1.5rem)] hidden w-80 xl:block">
          <div className="pointer-events-auto sticky top-24 pt-8">
            <PillarToc items={toc} />
          </div>
        </aside>
      </div>

      {faq && (
        <FAQ
          data={{
            heading: faq.heading || 'Frequently asked questions',
            items: (faq.items || [])
              .filter((i) => i.title && i.description)
              .map((i) => ({ question: i.title as string, answer: i.description as string })),
          }}
          ctaPosition="faq"
        />
      )}

      {cta && (
        <CtaBand
          data={{
            heading: cta.heading || 'Find out what you can automate',
            subheading: cta.subheading || 'Book a free automation audit.',
            cta: { text: cta.cta?.text || 'Book a Free Automation Audit', link: cta.cta?.link || '/free-automation-audit' },
          }}
          ctaPosition="page-end"
        />
      )}
    </div>
  );
}
