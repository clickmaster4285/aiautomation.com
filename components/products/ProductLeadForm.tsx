'use client';

// Glass-style lead form used on product pages (hero + mid-page).
// Visual style follows the case-study hero form (app/case-studies/[slug]/page.tsx):
// eyebrow labels, transparent rounded inputs, brand submit button — adapted to the light product theme.
// Posts to the same lead route and payload shape as the contact page (components/contact/pageContact.tsx);
// app/api/leads/route.ts relays it to the Clickmasters ERP with the server-side website key.

import { useId, useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

const LEAD_ENDPOINT = '/api/leads';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ProductLeadForm({
  product,
  variant = 'section',
  id,
  offer = 'automation audit',
  formLocation = 'product',
  intro,
  messagePlaceholder = 'Slow follow-up, manual entry... (optional)',
}: {
  product: string;
  /** 'hero' = compact card beside the H1; 'section' = mid-page card with brand glow. */
  variant?: 'hero' | 'section';
  /** Optional anchor id for the wrapper. */
  id?: string;
  /** Name of the free offer in the hero heading. */
  offer?: string;
  /** Sent with generate_lead as form_location (e.g. 'homepage'). */
  formLocation?: string;
  /** Hero only: line under the heading. Default: the generic "No pitch…" line. */
  intro?: string;
  /** Placeholder for the message box. */
  messagePlaceholder?: string;
}) {
  const uid = useId();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const hero = variant === 'hero';

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError('Please add your name, work email and phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please check your email address.');
      return;
    }
    // Any international format: optional +, digits, spaces, dots, dashes, brackets; 7 to 15 digits (E.164 maximum).
    const digits = form.phone.replace(/\D/g, '');
    if (!/^\+?[\d\s().-]+$/.test(form.phone.trim()) || digits.length < 7 || digits.length > 15) {
      setError('Please check your phone number and include the country code, such as +1, +44 or +92.');
      return;
    }
    setStatus('sending');
    const params = new URLSearchParams(window.location.search);
    try {
      const res = await fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          message: `[${product}] ${form.message.trim() || 'Requested a free audit from the product page.'}`,
          website: 'clickmastersaiautomation.com',
          service: 'Automation',
          landingPage: window.location.href,
          referrer: document.referrer || '',
          utm_source: params.get('utm_source') || '',
          utm_medium: params.get('utm_medium') || '',
          utm_campaign: params.get('utm_campaign') || '',
          utm_term: params.get('utm_term') || '',
          utm_content: params.get('utm_content') || '',
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent');
      trackEvent('generate_lead', { form_location: formLocation });
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch {
      setStatus('error');
      setError('Something went wrong sending your request. Please try again or use the contact page.');
    }
  };

  const label = 'eyebrow text-muted-foreground block mb-2 text-[11px]';
  const field =
    'w-full bg-white/30 border border-ink/15 rounded-lg px-4 py-3 text-sm text-ink placeholder:text-ink/60 focus:border-brand focus:bg-white/60 focus:outline-none transition-colors';

  return (
    <div id={id} className={`relative scroll-mt-28 ${hero ? 'w-full md:max-w-xl' : 'mt-10'}`}>
      {/* soft brand glow behind the glass */}
      <div
        aria-hidden="true"
        className={`absolute -z-10 rounded-4xl blur-2xl bg-linear-to-br from-brand/25 via-brand/5 to-transparent ${
          hero ? '-inset-4' : '-inset-6'
        }`}
      />
      <div className="relative rounded-2xl border border-white/70 bg-white/40 backdrop-blur-xl shadow-xl shadow-black/5 p-6 md:p-8">
        <div className="mb-6">
          <p className="eyebrow text-[11px] text-brand-strong mb-2">Free audit</p>
          {/* The hero card sits beside the H1 on 300+ pages. Its title is a form label, not a content section, so it is
              a styled paragraph: as an H2 it became every page's first H2 and repeated the same string site-wide. The
              mid-page card is a real section of the page and keeps its H2. */}
          {hero ? (
            <p className="display leading-tight text-ink text-xl md:text-2xl">
              Get your free <span className="display-italic text-brand">{offer}</span>
            </p>
          ) : (
            <h2 className="display leading-tight text-ink text-2xl md:text-3xl">
              See what {product} could <span className="display-italic text-brand">do for you</span>
            </h2>
          )}
          <p className="mt-1 text-xs md:text-sm text-muted-foreground">
            {hero
              ? intro || 'No pitch. We contact you to arrange a free 30-minute call about one process.'
              : 'Tell us about your process. We reply with which steps are worth automating first. No obligation.'}
          </p>
        </div>

        {status === 'sent' ? (
          <div className="flex items-start gap-3 rounded-lg border border-brand/30 bg-brand/10 p-4" role="status">
            <CheckCircle2 className="h-5 w-5 text-brand shrink-0 mt-0.5" />
            <p className="text-sm text-ink">Thank you. Your request is in, and our team will contact you shortly.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`${uid}-name`} className={label}>Name</label>
                  <input id={`${uid}-name`} name="name" className={field} placeholder="Jane Doe" autoComplete="name" value={form.name} onChange={update('name')} required />
                </div>
                <div>
                  <label htmlFor={`${uid}-email`} className={label}>Work email</label>
                  <input id={`${uid}-email`} name="email" type="email" className={field} placeholder="jane@company.com" autoComplete="email" value={form.email} onChange={update('email')} required />
                </div>
              </div>
              <div>
                <label htmlFor={`${uid}-phone`} className={label}>Phone, with country code</label>
                <input id={`${uid}-phone`} name="phone" type="tel" className={field} placeholder="+1, +44 or +92 and your number" autoComplete="tel" value={form.phone} onChange={update('phone')} required />
              </div>
              <div>
                <label htmlFor={`${uid}-msg`} className={label}>What are you trying to fix?</label>
                <textarea
                  id={`${uid}-msg`}
                  name="message"
                  rows={hero ? 2 : 3}
                  className={`${field} resize-none`}
                  placeholder={messagePlaceholder}
                  value={form.message}
                  onChange={update('message')}
                />
              </div>
            </div>

            {error && <p className="mt-4 text-sm text-brand-strong" role="alert">{error}</p>}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="group mt-6 w-full inline-flex items-center justify-center gap-2 bg-brand-strong text-white text-sm px-6 py-3.5 rounded-lg hover:bg-ink disabled:opacity-60 transition-colors"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                </>
              ) : (
                <>
                  Book my free audit <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
            <p className="mt-4 text-[11px] text-center text-muted-foreground">
              We use your details only to reply to this request.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
