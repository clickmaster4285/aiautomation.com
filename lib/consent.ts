// lib/consent.ts
// Cookie consent for the analytics tags that GTM-5KDWQXP7 loads: GA4 (G-4YTCQ78SGH) and
// Microsoft Clarity (project x7enx9y8ta). Ticket PF-04, 18 Dec 2026.
//
// How it works
// - CONSENT_DEFAULT_SCRIPT runs inline in <head>, before GTM. It sets Google Consent Mode defaults:
//   denied for visitors in the UK, the EEA and Switzerland (Google applies the region list by the
//   visitor's location), granted elsewhere, which is how the site behaved before. A stored choice
//   is re-applied on every page.
// - Google tags (GA4, the conversion linker) read Consent Mode themselves. Clarity is told through
//   its own Consent API v2: window.clarity('consentv2', { ad_Storage, analytics_Storage }). The keys
//   are case-sensitive (Microsoft Learn, "Clarity Consent API v2").
// - The banner (components/analytics/ConsentBanner.tsx) is shown to visitors whose browser time zone
//   is in Europe, and to anyone who opens "Cookie settings" in the footer. The browser has no reliable
//   country signal, so the time zone only decides who is asked; the legal default is Google's
//   region list above. A UK visitor with a non-European time zone is not asked, and keeps the denied
//   default, which is the safe direction.

export const CONSENT_STORAGE_KEY = 'cm-consent-v1';
export const OPEN_CONSENT_EVENT = 'cm:open-consent';

/** UK, the 30 EEA countries and Switzerland (ISO 3166-1 alpha-2). */
export const CONSENT_REGIONS = [
  'GB',
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT',
  'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
  'IS', 'LI', 'NO',
  'CH',
];

export type ConsentChoice = 'granted' | 'denied';

export const CONSENT_DEFAULT_SCRIPT = `
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500,region:${JSON.stringify(CONSENT_REGIONS)}});
gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});
try{var c=JSON.parse(localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)})||'null');
if(c&&(c.analytics==='granted'||c.analytics==='denied')){var v=c.analytics;
gtag('consent','update',{ad_storage:v,ad_user_data:v,ad_personalization:v,analytics_storage:v});
window.clarity('consentv2',{ad_Storage:v,analytics_Storage:v});}}catch(e){}
`;

type ConsentWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
  clarity?: (...args: unknown[]) => void;
};

/** The stored choice, or null when the visitor has not chosen. */
export function readConsent(): ConsentChoice | null {
  try {
    const raw = JSON.parse(localStorage.getItem(CONSENT_STORAGE_KEY) || 'null') as { analytics?: unknown } | null;
    return raw?.analytics === 'granted' || raw?.analytics === 'denied' ? raw.analytics : null;
  } catch {
    return null;
  }
}

/** Saves the choice and tells Google tags and Clarity. On "denied", removes their first-party cookies. */
export function applyConsent(choice: ConsentChoice) {
  const w = window as ConsentWindow;
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify({ analytics: choice, at: new Date().toISOString() }));
  } catch {
    // Storage blocked: the choice still applies to this page view.
  }
  const gtag = w.gtag ?? ((...args: unknown[]) => { (w.dataLayer = w.dataLayer || []).push(args); });
  gtag('consent', 'update', {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
  w.clarity?.('consentv2', { ad_Storage: choice, analytics_Storage: choice });
  if (choice === 'denied') removeAnalyticsCookies();
}

/** True when the browser's time zone is in Europe (see the note at the top). */
export function inConsentTimeZone(): boolean {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    return tz.startsWith('Europe/') || /^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)$/.test(tz);
  } catch {
    return false;
  }
}

function removeAnalyticsCookies() {
  const names = document.cookie.split(';').map((c) => c.split('=')[0].trim());
  const host = location.hostname;
  const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`];
  for (const name of names) {
    if (!/^(_ga|_gid|_gcl_|_clck|_clsk|CLID)/.test(name)) continue;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`;
    }
  }
}
