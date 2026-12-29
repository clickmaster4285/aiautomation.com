'use client';
// components/pillar/PillarToc.tsx
// "On this page" contents for the pillar template.
//   variant="sidebar" (default): sticky card in the right gutter on xl screens, with active-section
//     highlight, a progress bar and the audit CTA. It switches to a dark style while the active
//     section is an ink (black) section, so it never sits as a white box on black.
//   variant="inline": collapsible list under the hero on smaller screens.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export type TocItem = { id: string; label: string; marker: string; dark?: boolean };

/** Id of the section currently in the reading band (20%–40% from the top of the viewport). */
function useActiveId(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: '-20% 0px -60% 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

export default function PillarToc({
  items,
  variant = 'sidebar',
  ctaText = 'Book a Free Audit',
}: {
  items: TocItem[];
  variant?: 'sidebar' | 'inline';
  /** Button text at the foot of the sidebar (ServiceContent.conversion.barText). */
  ctaText?: string;
}) {
  const [ids] = useState(() => items.map((i) => i.id));
  const active = useActiveId(ids);
  const index = Math.max(0, items.findIndex((i) => i.id === active));
  const pad = (n: number) => String(n).padStart(2, '0');

  if (variant === 'inline') {
    return (
      <details className="group border border-border bg-paper">
        <summary className="eyebrow flex cursor-pointer list-none items-center justify-between px-5 py-4 text-xs">
          On this page
          <span className="text-muted-foreground transition-transform group-open:rotate-45">+</span>
        </summary>
        <ol className="grid gap-x-8 border-t border-border px-5 py-4 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="pl-toc-i">
                <span className="pl-toc-m text-brand-strong">{item.marker}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </details>
    );
  }

  const dark = !!items[index]?.dark;
  return (
    <nav
      aria-label="On this page"
      className={`border transition-colors duration-500 ${
        dark ? 'border-white/15 bg-ink text-white' : 'border-border bg-paper text-ink'
      }`}
    >
      <div className="flex items-center justify-between px-5 pb-3 pt-4">
        <span className="eyebrow text-xs">On this page</span>
        <span className={`eyebrow text-xs tabular-nums ${dark ? 'text-white/60' : 'text-muted-foreground'}`}>
          {pad(index + 1)} / {pad(items.length)}
        </span>
      </div>
      <div className={`h-0.5 ${dark ? 'bg-white/10' : 'bg-border'}`}>
        <div className="h-full bg-brand transition-all duration-300" style={{ width: `${((index + 1) / items.length) * 100}%` }} />
      </div>
      <ol className="max-h-[calc(100svh-19rem)] overflow-y-auto py-1.5">
        {items.map((item, i) => {
          const on = i === index;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? 'location' : undefined}
                className={`pl-toc-a ${
                  on
                    ? `border-brand ${dark ? 'bg-white/[0.06] text-white' : 'bg-brand/[0.06] text-ink'}`
                    : `border-transparent ${dark ? 'text-white/60 hover:text-white' : 'text-ink/70 hover:text-ink'}`
                }`}
              >
                <span className={`pl-toc-m ${on ? (dark ? 'text-white' : 'text-brand-strong') : dark ? 'text-white/60' : 'text-muted-foreground'}`}>
                  {item.marker}
                </span>
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
      <div className={`border-t p-4 ${dark ? 'border-white/15' : 'border-border'}`}>
        <Link
          href="/free-automation-audit"
          className={`flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${
            dark ? 'bg-brand-strong text-white hover:bg-white hover:text-ink' : 'bg-ink text-white hover:bg-brand-strong'
          }`}
        >
          {ctaText}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </nav>
  );
}
