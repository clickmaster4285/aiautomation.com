'use client';
// components/analytics/AnalyticsEvents.tsx
// One delegated click listener for the whole site (mounted in the root layout). It sends click_to_call,
// click_to_email, whatsapp_click and calendar_booking for any matching link, including links in CMS and
// ERP-edited content, and chat_start / any event named in a link's data-analytics-event attribute.
// Lead form submissions send generate_lead from the forms themselves (lib/analytics.ts trackEvent).
import { useEffect } from 'react';
import { eventForLink, trackEvent } from '@/lib/analytics';

export default function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a, [data-analytics-event]');
      if (!a) return;
      const hit = eventForLink(a as HTMLElement);
      if (hit) trackEvent(hit.event, hit.params);
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);
  return null;
}
