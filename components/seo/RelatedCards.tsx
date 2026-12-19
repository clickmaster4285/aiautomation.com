// components/seo/RelatedCards.tsx
// The one "related pages" card grid used site-wide: products, solutions ("Explore other solutions"),
// industries, services and CMS/blog pages. Design comes from the product pages.
// Stays a client component on purpose: its props (title, description, href) serialize more compactly
// than the rendered card tree a server component would put in the RSC payload (measured 19 Dec: +5 to 9 KB
// HTML per page as a server component). Cards fade in through the CSS .reveal scroll animation
// (app/globals.css) instead of framer-motion, so hydration attaches no observers or animation state.
'use client';

import Link from 'next/link';
import { isNoindexHref } from '@/lib/solution-indexing';
import { SectionLabel, splitHeading } from '@/components/landingPage/Shared';

export type RelatedCardItem = { title: string; description?: string; href: string };

export function RelatedCards({
  eyebrow = 'Explore more',
  heading,
  intro,
  items,
  tone = 'paper',
}: {
  eyebrow?: string;
  heading: string;
  intro?: string;
  items: RelatedCardItem[];
  tone?: 'paper' | 'secondary';
}) {
  const unique = items.filter((it, i) => it.href && items.findIndex((x) => x.href === it.href) === i);
  if (unique.length === 0) return null;
  const { head, tail } = splitHeading(heading, 2);
  // Empty cells keep the bordered grid closed when the last row isn't full (2 columns on sm, 3 on lg).
  const padSm = (2 - (unique.length % 2)) % 2;
  const padLg = (3 - (unique.length % 3)) % 3;

  return (
    <section className={`${tone === 'secondary' ? 'bg-secondary' : 'bg-paper'} py-16 md:py-24`}>
      <div className="mx-auto max-w-[84vw] px-6">
        <SectionLabel label={eyebrow} />
        <div className="flex flex-col md:grid md:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-12">
          <h2 className="display text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
            {head}{head && ' '}
            <br className="hidden md:block" />
            <span className="display-italic text-brand">{tail}</span>
          </h2>
          {intro && <p className="text-sm md:text-base text-muted-foreground md:text-right md:self-end">{intro}</p>}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
          {unique.map((r) => (
            <div key={r.href} className="reveal">
              {isNoindexHref(r.href) ? (
                // Noindex pages (for-<industry>) are named but not linked, so no internal link points at them.
                <div className="block h-full bg-paper p-6 md:p-8">
                  <h3 className="display text-xl md:text-2xl mb-2">{r.title}</h3>
                  {r.description && <p className="text-sm text-muted-foreground leading-relaxed">{r.description}</p>}
                </div>
              ) : (
                <Link
                  href={r.href}
                  className="related-link related-card group"
                >
                  <h3 className="related-card-title">{r.title}</h3>
                  {r.description && <p className="related-card-desc">{r.description}</p>}
                  <span className="related-card-more">
                    Explore <span aria-hidden="true">→</span>
                  </span>
                </Link>
              )}
            </div>
          ))}
          {Array.from({ length: padSm }, (_, i) => (
            <div key={`sm${i}`} aria-hidden="true" className="hidden sm:block lg:hidden bg-paper" />
          ))}
          {Array.from({ length: padLg }, (_, i) => (
            <div key={`lg${i}`} aria-hidden="true" className="hidden lg:block bg-paper" />
          ))}
        </div>
      </div>
    </section>
  );
}
