// components/pillar/PillarMobileCta.tsx
// Below lg, service pages are long and the sticky contents bar (with its audit button) is hidden, so a
// visitor can scroll for a long way without a call to action. This bar slides up from the bottom once
// the hero (and its own buttons) has scrolled away, and hides again when the FAQ and closing CTA band
// come into view, so it never sits next to another visible audit button.
// Markers: #pillar-hero-end and #pillar-cta-zone, rendered by PillarPage.
'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function PillarMobileCta({
  href,
  text,
  note = 'Free 30-minute audit of one workflow',
}: {
  href: string;
  text: string;
  /** Line beside the button (ServiceContent.conversion.barNote). */
  note?: string;
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const heroEnd = document.getElementById('pillar-hero-end');
    const ctaZone = document.getElementById('pillar-cta-zone');
    if (!heroEnd || !ctaZone) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const pastHero = heroEnd.getBoundingClientRect().top < 0;
      const beforeEnd = ctaZone.getBoundingClientRect().top > window.innerHeight;
      setShow(pastHero && beforeEnd);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 motion-reduce:transition-none lg:hidden ${
        show ? 'translate-y-0' : 'pointer-events-none translate-y-full'
      }`}
      aria-hidden={!show}
    >
      <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
        <p className="text-[13px] leading-snug text-white/70">
          {note}
        </p>
        <Link
          href={href}
          tabIndex={show ? undefined : -1}
          data-cta-position="sticky-mobile"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 bg-white px-4 text-sm font-medium text-ink transition-colors hover:bg-brand-strong hover:text-white"
        >
          {text}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
