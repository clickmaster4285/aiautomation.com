// components/projects/ConceptProjects.tsx
// Concept project cards, shown wherever a page needs evidence of how we design systems. Every card carries the
// "Concept project" label: these are designs, not client work (content/projects/data.ts).
import Link from 'next/link';
import { SectionLabel } from '@/components/landingPage/Shared';
import { PROJECT_CARDS, PROJECT_LABEL, projectPath, type ProjectSlug } from '@/content/projects/data';
import { COMPANY_FACTS } from '@/lib/company-facts';
import { SAMPLE_TESTIMONIALS } from '@/content/projects/sample-testimonials';

export default function ConceptProjects({
  slugs,
  label = 'Projects',
  marker,
  heading = ['Systems we have', 'designed'],
  intro = 'Each one sets out the workflow, architecture, data rules and human approvals in full. They are concept projects, not client case studies.',
  hubLink = true,
}: {
  slugs: ProjectSlug[];
  label?: string;
  marker?: string;
  /** Plain part and italic brand part. */
  heading?: [string, string];
  intro?: string;
  hubLink?: boolean;
}) {
  if (slugs.length === 0) return null;
  return (
    <section id="concept-projects" className="scroll-mt-24 border-t border-border bg-paper py-16 text-ink md:py-24">
      <div className="mx-auto max-w-[84vw] px-6">
        <SectionLabel label={label} marker={marker} />
        <div className="pl-sh">
          <h2 className="pl-h2 md:col-span-7">
            {heading[0]} <span className="display-italic text-brand">{heading[1]}</span>
          </h2>
          <p className="pl-sub text-muted-foreground md:col-span-5 md:pb-1">{intro}</p>
        </div>

        <div className={`grid grid-cols-1 gap-px border border-border bg-border ${slugs.length > 1 ? 'md:grid-cols-2' : ''}`}>
          {slugs.map((slug) => {
            const p = PROJECT_CARDS[slug];
            return (
              <article key={slug} className="group relative flex flex-col bg-paper p-6 md:p-10">
                <p className="mb-5 flex flex-wrap items-center gap-3 text-xs">
                  <span className="eyebrow border border-brand px-3 py-1 text-brand-strong">{PROJECT_LABEL}</span>
                  <span className="text-muted-foreground">{p.kind}</span>
                </p>
                <h3 className="pl-ctitle">
                  <Link href={projectPath(slug)} className="after:absolute after:inset-0">
                    {p.name}
                  </Link>
                </h3>
                <p className="text-base leading-relaxed text-ink/80">{p.problem}</p>
                <p className="mt-3 text-base leading-relaxed text-ink/80">{p.design}</p>
                <ol className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm" aria-label={`${p.name} workflow`}>
                  {p.flow.map((f, i) => (
                    <li key={f} className="flex items-center gap-2">
                      {i > 0 && <span aria-hidden="true" className="text-brand">→</span>}
                      <span className="border border-border px-2.5 py-1">{f}</span>
                    </li>
                  ))}
                </ol>
                <p className="mb-6 mt-6 text-sm leading-relaxed text-muted-foreground">{p.control}</p>
                <span aria-hidden="true" className="eyebrow mt-auto text-xs transition-colors group-hover:text-brand-strong md:text-sm">
                  View the design →
                </span>
              </article>
            );
          })}
        </div>

        <p className="mt-8 max-w-3xl text-base leading-relaxed text-ink/80">
          <strong className="font-medium text-ink">Who designs them:</strong> Clickmasters, a {COMPANY_FACTS.agencyType} founded by{' '}
          <Link href={COMPANY_FACTS.founder.profilePath} className="pillar-link">{COMPANY_FACTS.founder.name}</Link> in{' '}
          {COMPANY_FACTS.foundingYear}, with {COMPANY_FACTS.projectsDeliveredText} across the company.
        </p>

        <SampleTestimonials slugs={slugs} />

        {hubLink && (
          <p className="mt-8">
            <Link href="/projects" className="eyebrow text-xs text-brand-strong hover:underline md:text-sm">
              See all projects <span aria-hidden="true">→</span>
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}

/** Local preview only: SAMPLE_TESTIMONIALS is empty in production builds, so this renders nothing there. */
export function SampleTestimonials({ slugs }: { slugs: ProjectSlug[] }) {
  const items = slugs.flatMap((s) => SAMPLE_TESTIMONIALS[s] ?? []);
  if (items.length === 0) return null;
  return (
    <div className={`mt-10 grid grid-cols-1 gap-px border border-border bg-border ${items.length > 1 ? 'md:grid-cols-2' : ''}`}>
      {items.map((t) => (
        <figure key={t.name} className="flex flex-col bg-paper p-6 md:p-10">
          <p className="eyebrow mb-5 text-xs text-muted-foreground">Sample testimonial · Not a verified customer review</p>
          <blockquote>
            <p className="display mb-4 text-xl md:text-2xl">{t.headline}</p>
            <p className="text-base leading-relaxed text-ink/80">{t.quote}</p>
          </blockquote>
          <figcaption className="mt-6 text-sm">
            <span className="font-medium">{t.name}</span>
            <span className="block text-muted-foreground">{t.role}, {t.company}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
