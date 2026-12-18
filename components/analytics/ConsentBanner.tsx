'use client';
// components/analytics/ConsentBanner.tsx
// Analytics cookie choice (ticket PF-04). Logic and defaults: lib/consent.ts.
// Shown to visitors with a European time zone who have not chosen yet, and to anyone who clicks
// "Cookie settings" in the footer. It does not cover the page or block scrolling.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  OPEN_CONSENT_EVENT,
  applyConsent,
  inConsentTimeZone,
  readConsent,
  type ConsentChoice,
} from '@/lib/consent';

export default function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Reads localStorage and the time zone, so it can only run after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (readConsent() === null && inConsentTimeZone()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (choice: ConsentChoice) => {
    applyConsent(choice);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Analytics cookies"
      className="fixed inset-x-3 bottom-3 z-[90] mx-auto max-w-2xl border border-border bg-paper p-5 text-sm text-ink shadow-2xl md:inset-x-6 md:bottom-6 md:p-6"
    >
      <p className="leading-relaxed text-muted-foreground">
        We use Google Analytics and Microsoft Clarity to see how visitors use this site, so we can improve it.
        They set cookies only if you agree. You can change your choice at any time under Cookie settings at the
        bottom of every page. See our{' '}
        <Link href="/privacy-policy#cookies" className="ctx-link ctx-link-default">
          privacy policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => choose('granted')}
          className="bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand"
        >
          Accept analytics cookies
        </button>
        <button
          type="button"
          onClick={() => choose('denied')}
          className="border border-ink px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
        >
          Reject
        </button>
      </div>
    </div>
  );
}

/** Footer link that reopens the banner. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
      className={className}
    >
      Cookie settings
    </button>
  );
}
