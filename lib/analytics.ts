// lib/analytics.ts
// Google Tag Manager container and the dataLayer events the site sends (SEO ticket PF-04).
// GA4 is configured inside the GTM container, not in code, so it is never loaded twice.
// See README.md "Analytics" for the event list and how to map them in GTM.

/** Set NEXT_PUBLIC_GTM_ID to switch containers. Falls back to the container the site already uses. */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-5KDWQXP7';

export type AnalyticsEvent =
  | 'generate_lead'
  | 'click_to_call'
  | 'click_to_email'
  | 'whatsapp_click'
  | 'chat_start'
  | 'calendar_booking'
  // Click on any link to the free automation audit page (18 Dec 2026, ticket AIA-06). cta_position comes from
  // the link's data-cta-position attribute (header, nav-menu, hero, faq, page-end, sticky-mobile) or 'content'.
  | 'audit_cta_click';

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

/**
 * Push one event to the dataLayer. Safe before GTM has loaded: the queue is picked up when it arrives.
 * Never pass what a visitor typed (name, email, phone, message) as a parameter.
 */
export function trackEvent(event: AnalyticsEvent, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === 'undefined') return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, page_path: window.location.pathname, ...params });
}

const CALENDAR_HOSTS = /(^|\.)(calendly\.com|cal\.com|calendar\.google\.com|outlook\.office\.com\/bookings|zcal\.co|tidycal\.com)/i;
const WHATSAPP_HOSTS = /(^|\.)(wa\.me|whatsapp\.com)$/i;

/** The event a clicked link (or element with data-analytics-event) stands for, if any. */
export function eventForLink(a: HTMLElement): { event: AnalyticsEvent; params: Record<string, string> } | null {
  const custom = a.dataset.analyticsEvent as AnalyticsEvent | undefined;
  if (custom) return { event: custom, params: { link_text: a.textContent?.trim().slice(0, 80) ?? '' } };
  if (a.tagName !== 'A') return null;
  const href = a.getAttribute('href') || '';
  if (href.startsWith('tel:')) return { event: 'click_to_call', params: { phone_number: href.slice(4) } };
  if (href.startsWith('mailto:')) return { event: 'click_to_email', params: { email_address: href.slice(7).split('?')[0] } };
  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return null;
  }
  if (WHATSAPP_HOSTS.test(url.hostname)) return { event: 'whatsapp_click', params: { link_url: url.href } };
  if (CALENDAR_HOSTS.test(url.hostname + url.pathname)) return { event: 'calendar_booking', params: { link_url: url.href } };
  if (url.origin === window.location.origin && url.pathname.replace(/\/$/, '') === '/free-automation-audit')
    return { event: 'audit_cta_click', params: { cta_position: a.dataset.ctaPosition || 'content', link_text: a.textContent?.trim().slice(0, 80) ?? '' } };
  return null;
}
