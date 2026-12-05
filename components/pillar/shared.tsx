// components/pillar/shared.tsx
// Helpers for the pillar template (components/pillar): background tones, heading ids and the
// homepage-style section header (label row + display heading with italic brand tail + subheading).
import type { Section } from '@/content/type';
import { SectionLabel, splitHeading } from '@/components/landingPage/Shared';

export type Tone = 'paper' | 'secondary' | 'ink';

export const toneBg: Record<Tone, string> = {
  paper: 'bg-paper text-ink',
  secondary: 'bg-secondary text-ink',
  ink: 'bg-ink text-white',
};

/** Colour tokens per tone, so every block reads correctly on paper, grey or ink. */
export function toneText(tone: Tone) {
  const dark = tone === 'ink';
  return {
    dark,
    body: dark ? 'text-white/75' : 'text-ink/80',
    muted: dark ? 'text-white/60' : 'text-muted-foreground',
    border: dark ? 'border-white/10' : 'border-border',
    divide: dark ? 'divide-white/10' : 'divide-border',
    gridBg: dark ? 'bg-white/10' : 'bg-border',
    cell: dark ? 'bg-ink' : tone === 'secondary' ? 'bg-secondary' : 'bg-paper',
    hover: dark ? 'hover:bg-white/[0.04]' : 'hover:bg-ink/[0.03]',
  };
}

export const headingId = (heading = '') =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Label row + two-column heading/subheading, as on the homepage and industry pages. */
export function SectionHeader({
  section,
  marker,
  tone,
  stacked = false,
}: {
  section: Section;
  marker: string;
  tone: Tone;
  /** Heading above the subheading (prose sections), instead of side by side. */
  stacked?: boolean;
}) {
  const t = toneText(tone);
  const { head, tail } = splitHeading(section.heading || '', 2);
  return (
    <>
      <SectionLabel label={section.eyebrow || 'In practice'} marker={marker} dark={t.dark} />
      <div className={stacked ? 'mb-8' : 'mb-8 flex flex-col gap-6 md:mb-12 md:grid md:grid-cols-2 md:gap-10'}>
        <h2 className="display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
          {head}
          {head && ' '}
          <span className="display-italic text-brand">{tail}</span>
        </h2>
        {section.subheading && (
          <p
            className={`text-base leading-relaxed md:text-lg ${t.muted} ${
              stacked ? 'mt-5 max-w-xl' : 'md:self-end md:text-right'
            }`}
          >
            {section.subheading}
          </p>
        )}
      </div>
    </>
  );
}

/** Full-width diagram. Served as-is (no next/image re-encoding) so its text stays sharp. */
export function Figure({ figure, tone }: { figure: NonNullable<Section['figure']>; tone: Tone }) {
  const t = toneText(tone);
  return (
    <figure className="mt-12 md:mt-16">
      <div className={`border ${t.border} bg-white p-2 md:p-3`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={figure.src}
          srcSet={figure.srcSet}
          sizes="(min-width: 768px) 84vw, 92vw"
          alt={figure.alt}
          width={figure.width}
          height={figure.height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </div>
      {figure.caption && <figcaption className={`eyebrow mt-3 text-xs ${t.muted}`}>{figure.caption}</figcaption>}
    </figure>
  );
}
