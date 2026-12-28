// app/api/leads/route.ts
// Server-side relay for website inquiries -> Clickmasters ERP (POST /public/web-leads).
// The website key stays on the server: set it in the environment as ERP_WEBSITE_KEY (preferred) or
// Email_Configuration (the name used in .env on 28 Dec 2026). The browser forms post here, never to the ERP directly.
// ERP validation (checked 28 Dec 2026 with an empty payload): name, email and website are required; missing key = 401.

const ERP_LEADS_URL = process.env.ERP_LEADS_URL || 'https://apierp.clickmasters.pk/public/web-leads';
const WEBSITE = 'clickmastersaiautomation.com';

const FIELDS = [
  'name',
  'email',
  'phone',
  'company',
  'message',
  'service',
  'landingPage',
  'referrer',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
] as const;

const MAX_LEN: Partial<Record<(typeof FIELDS)[number], number>> = { message: 5000, landingPage: 2000, referrer: 2000 };

function clean(value: unknown, max = 500): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export async function POST(request: Request) {
  const key = process.env.ERP_WEBSITE_KEY || process.env.Email_Configuration;
  if (!key) {
    console.error('[leads] ERP website key is not configured (ERP_WEBSITE_KEY or Email_Configuration).');
    return Response.json({ success: false, message: 'Lead service is not configured.' }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, message: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (clean(body.company_website)) {
    return Response.json({ success: true });
  }

  const lead: Record<string, string> = { website: WEBSITE };
  for (const field of FIELDS) lead[field] = clean(body[field], MAX_LEN[field] ?? 500);

  const details: Record<string, string> = {};
  if (!lead.name) details.name = 'name is required';
  if (!lead.email) details.email = 'email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) details.email = 'email is invalid';
  if (Object.keys(details).length) {
    return Response.json({ success: false, message: 'Validation failed', details }, { status: 400 });
  }

  try {
    const res = await fetch(ERP_LEADS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Website-Key': key },
      body: JSON.stringify(lead),
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    });
    const text = await res.text();
    let data: unknown;
    try {
      data = JSON.parse(text);
    } catch {
      data = { success: res.ok, message: res.ok ? 'Lead received.' : 'Unexpected response from lead service.' };
    }
    if (!res.ok) console.error('[leads] ERP rejected lead', res.status, text.slice(0, 500));
    // Never pass an auth failure through as-is: it is a server configuration problem, not the visitor's.
    if (res.status === 401 || res.status === 403) {
      return Response.json({ success: false, message: 'Lead service is not available right now.' }, { status: 502 });
    }
    return Response.json(data, { status: res.status });
  } catch (error) {
    console.error('[leads] ERP request failed', error);
    return Response.json({ success: false, message: 'Lead service is not available right now.' }, { status: 502 });
  }
}
