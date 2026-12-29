// components/pillar/PillarPage.tsx
// Pillar template (ServiceContent.template === 'pillar'), built from the homepage / industry design system:
// dot-pattern hero with audit form + marquee, numbered label rows, display headings with an italic brand
// tail, paper / secondary / ink rhythm, homepage FAQ (answers in the HTML) and the ink CTA band.
// A sticky "On this page" bar sits in the right gutter from lg (1024px; narrower until xl), dark over
// ink sections; below lg it is a collapsible list under the hero.
import type { ServiceContent, Section } from '@/content/type';
import FAQ from '@/components/landingPage/FAQ';
import CtaBand from '@/components/landingPage/CtaBand';
import ConceptProjects from '@/components/projects/ConceptProjects';
import { projectsForPath } from '@/content/projects/data';
import PillarHero from './PillarHero';
import PillarProse from './PillarProse';
import PillarTable from './PillarTable';
import PillarCards from './PillarCards';
import PillarToc, { type TocItem } from './PillarToc';
import PillarMobileCta from './PillarMobileCta';
import { headingId, toneBg, type Tone } from './shared';

const pad = (n: number) => String(n).padStart(2, '0');

function Body({ section, marker, tone, single }: { section: Section; marker: string; tone: Tone; single?: boolean }) {
  if (section.type === 'grid' && section.columns?.length)
    return <PillarTable section={section} marker={marker} tone={tone} single={single} />;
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
    dark: s.tone === 'ink',
  }));
  // Concept projects that match this page (content/projects/data.ts); empty on the project pages themselves.
  const projects = projectsForPath(crumbs[crumbs.length - 1]?.href ?? '');
  if (projects.length) toc.push({ id: 'concept-projects', label: 'Projects', marker: pad(toc.length + 1) });
  if (faq) toc.push({ id: 'faq', label: 'FAQ', marker: pad(toc.length + 1) });

  return (
    <div className="bg-paper text-ink">
      {hero && (
        <PillarHero
          section={hero}
          crumbs={crumbs}
          badge={badge}
          formLabel={crumbs[crumbs.length - 1]?.label || 'AI automation'}
          offer={data.leadOffer}
          formIntro={data.conversion?.formIntro}
          messagePlaceholder={data.conversion?.messagePlaceholder}
          lastReviewed={data.lastReviewed}
        />
      )}

      {/* Marker for PillarMobileCta: the bottom bar appears once this has scrolled above the screen. */}
      <div id="pillar-hero-end" aria-hidden="true" />

      <div className="relative">
        {/* Below lg: collapsible contents under the hero */}
        <div className="border-b border-border bg-paper py-6 lg:hidden">
          <div className="mx-auto max-w-[84vw] px-6">
            <PillarToc items={toc} variant="inline" />
          </div>
        </div>

        {body.map((section, i) => {
          const tone: Tone = section.tone ?? 'paper';
          const prev = body[i - 1]?.tone ?? 'paper';
          // White sections next to each other are separated by a hairline inside the container.
          const rule = i > 0 && tone !== 'ink' && prev !== 'ink';
          return (
            <section
              key={i}
              id={headingId(section.heading)}
              className={`pl-sec ${toneBg[tone]}`}
            >
              {rule && (
                <div className="mx-auto -mt-16 mb-16 max-w-[84vw] px-6 md:-mt-24 md:mb-24" aria-hidden="true">
                  <div className="border-t border-border lg:mr-[calc(16rem+2rem)] xl:mr-[calc(20rem+3rem)]" />
                </div>
              )}
              <div className="pl-wrap">
                {/* Leave the right gutter free for the contents bar from lg */}
                <div className="pl-gutter">
                  <Body section={section} marker={pad(i + 1)} tone={tone} single={data.singleTables ?? true} />
                </div>
              </div>
            </section>
          );
        })}

        {/* lg+: sticky contents bar in the right gutter, aligned with the content container's edge */}
        <aside className="pointer-events-none absolute inset-y-0 right-[calc(8vw+1.5rem)] hidden w-64 lg:block xl:w-80">
          <div className="pointer-events-auto sticky top-24 pt-8">
            <PillarToc items={toc} ctaText={data.conversion?.barText} />
          </div>
        </aside>
      </div>

      <ConceptProjects slugs={projects} marker={pad(body.length + 1)} />

      {/* Marker for PillarMobileCta: the bar hides once the FAQ and closing CTA come into view. */}
      <div id="pillar-cta-zone" aria-hidden="true" />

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

      <PillarMobileCta
        href={cta?.cta?.link || '/free-automation-audit'}
        text={data.conversion?.barText || 'Book a Free Audit'}
        note={data.conversion?.barNote}
      />
    </div>
  );
}
