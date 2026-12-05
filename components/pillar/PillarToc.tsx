'use client';

// "On this page" for the pillar template.
// - Desktop (xl+): sticky panel in the right gutter, highlights the section in view and shows progress.
// - Below xl: a collapsible <details> list (rendered by PillarPage under the hero, variant="inline").
// Active section tracking uses IntersectionObserver on the section ids PillarPage renders.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export type TocItem = { id: string; label: string; marker: string };

function useActiveId(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.set(e.target.id, e.boundingClientRect.top);
          else visible.delete(e.target.id);
        }
        // The topmost section in the reading band wins.
        const first = ids.find((id) => visible.has(id));
        if (first) setActive(first);
      },
      { rootMargin: '-20% 0px -60% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

export default function PillarToc({ items, variant = 'sidebar' }: { items: TocItem[]; variant?: 'sidebar' | 'inline' }) {
  const ids = items.map((i) => i.id);
  const active = useActiveId(ids);
  const activeIndex = Math.max(0, ids.indexOf(active));

  if (variant === 'inline') {
    return (
      <details className="group border border-border bg-paper">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 [&::-webkit-details-marker]:hidden">
          <span className="eyebrow text-xs text-ink">On this page</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <ol className="grid grid-cols-1 gap-px border-t border-border bg-border sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.id} className="bg-paper">
              <a href={`#${item.id}`} className="flex gap-3 px-5 py-3 text-sm text-ink/80 transition-colors hover:text-brand">
                <span className="eyebrow pt-0.5 text-[11px] text-brand tabular-nums">{item.marker}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </details>
    );
  }

  return (
    <nav aria-label="On this page" className="border border-border bg-paper/95 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <span className="eyebrow text-xs text-ink">On this page</span>
        <span className="eyebrow text-xs text-muted-foreground tabular-nums">
          {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>
      </div>
      {/* Reading progress through the sections */}
      <div className="h-0.5 bg-border" aria-hidden="true">
        <div
          className="h-full bg-brand transition-[width] duration-300"
          style={{ width: `${((activeIndex + 1) / items.length) * 100}%` }}
        />
      </div>
      <ol className="max-h-[calc(100svh-19rem)] overflow-y-auto py-1.5">
        {items.map((item) => {
          const on = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? 'location' : undefined}
                className={`flex gap-3 border-l-2 px-5 py-1.5 text-sm leading-snug transition-colors ${
                  on ? 'border-brand bg-brand/5 text-ink' : 'border-transparent text-muted-foreground hover:text-ink'
                }`}
              >
                <span className={`eyebrow pt-0.5 text-[11px] tabular-nums ${on ? 'text-brand' : ''}`}>{item.marker}</span>
                <span>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
      <div className="border-t border-border p-4">
        <Link
          href="/free-automation-audit"
          data-cta-position="toc"
          className="flex items-center justify-center gap-2 bg-ink px-4 py-3 text-sm text-white transition-colors hover:bg-brand"
        >
          Book a Free Audit <span aria-hidden="true">→</span>
        </Link>
      </div>
    </nav>
  );
}
