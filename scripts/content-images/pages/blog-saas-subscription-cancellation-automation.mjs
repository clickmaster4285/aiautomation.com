// scripts/content-images/pages/blog-saas-subscription-cancellation-automation.mjs
// Diagrams for the subscription cancellation post (content/blog/saas-subscription-cancellation-automation.ts), 1280px canvas.
// 1. lifecycle: nine steps with the branch beside each. 2. architecture: channels, workflow, case, owner systems.
// No statistics or company facts. Keep the `height` values in the article file in sync (1920-wide derivative).
import fs from 'node:fs';
import { C, frame, box, text, rect, pill, textBlock, numCircle, arrow, SERIF, stageBanner } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

// Alt text lives in the article so the two never drift.
const article = fs.readFileSync(new URL('../../../content/blog/saas-subscription-cancellation-automation.ts', import.meta.url), 'utf8');
const altOf = (name) => article.match(new RegExp(`srcSet\\('${name}'\\),\\s+alt: '([^']+)'`))[1];

function compose(head, body) {
  const { top } = frame({ w: W, ...head, h: 1000 });
  const b = body(top);
  const h = Math.ceil(top + b.height + 130);
  const f = frame({ w: W, ...head, h });
  return { h, svg: () => f.svg(b.svg) };
}

const lifecycle = compose(
  {
    kicker: 'Cancellation workflow',
    title: 'From cancellation request to closure',
    subtitle: 'The main path runs down the left. Branches sit beside it.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const lw = 620;
    const ax = 56;
    const rx = PAD + lw + ax;
    const rw = IW - lw - ax;
    svg += text(PAD, y + 26, 'Main path', { size: 23, weight: 700, fill: C.ok });
    svg += text(rx, y + 26, 'Branch', { size: 23, weight: 700, fill: C.brand });
    y += 44;
    const rows = [
      ['Capture', 'One case per request', 'Repeat request: join the open case'],
      ['Verify', 'Requester and subscription', 'Authority unclear: a person checks'],
      ['Check terms', 'Contract and policy', 'Terms conflict: human review'],
      ['Offer once', 'Optional, only if relevant', 'Declined: continue at once'],
      ['Schedule', 'Set the effective date', 'Mind changed: withdraw before the date'],
      ['Close billing', 'Final invoice, credits, usage', 'Refund exception: send to finance'],
      ['End access', 'On the confirmed end date', 'Still active: retry and alert'],
      ['Handle data', 'Export, retain, delete', 'Legal hold: stop deletion'],
      ['Confirm and close', 'Every system confirmed', 'Anything missing: case stays open'],
    ];
    const rowH = 104;
    const gap = 28;
    rows.forEach(([name, d, ex], i) => {
      svg += rect(PAD, y, lw, rowH, { fill: C.okSoft, stroke: C.okSoft, r: 14 });
      svg += numCircle(PAD + 46, y + rowH / 2, i + 1, { r: 24 });
      svg += text(PAD + 92, y + 46, name, { size: 27, weight: 700 });
      svg += text(PAD + 92, y + 78, d, { size: 21, fill: C.muted });
      svg += arrow(PAD + lw + 4, y + rowH / 2, rx - 6, y + rowH / 2, { stroke: C.brand });
      svg += rect(rx, y, rw, rowH, { fill: C.brandSoft, stroke: C.brandSoft, r: 14 });
      const m = textBlock(0, 0, ex, rw - 48, { size: 22 });
      svg += textBlock(rx + 24, y + (rowH - m.height) / 2 + 21, ex, rw - 48, { size: 22 }).svg;
      y += rowH;
      if (i < rows.length - 1) svg += arrow(PAD + 46, y + 2, PAD + 46, y + gap - 2);
      y += i < rows.length - 1 ? gap : 0;
    });
    return { svg, height: y - top };
  }
);

const architecture = compose(
  {
    kicker: 'Integration architecture',
    title: 'One case, many owner systems',
    subtitle: 'The case coordinates. Each system confirms its own part.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const g = 18;
    const label = (t) => {
      svg += text(PAD, y + 24, t, { size: 23, weight: 700, fill: C.brand });
      y += 40;
    };
    const down = (t) => {
      svg += arrow(PAD + 370, y + 4, PAD + 370, y + 44);
      svg += text(PAD + 392, y + 32, t, { size: 20, fill: C.muted });
      y += 50;
    };
    const sw = (IW - g * 2) / 3;
    const chips = (list, h) => {
      list.forEach((t, i) => {
        const x = PAD + (i % 3) * (sw + g);
        const cy = y + Math.floor(i / 3) * (h + g);
        svg += rect(x, cy, sw, h, { fill: C.paper, stroke: C.border, r: 14 });
        svg += text(x + sw / 2, cy + h / 2 + 8, t, { size: 23, weight: 700, anchor: 'middle' });
      });
      y += Math.ceil(list.length / 3) * (h + g) - g;
    };
    label('Request channels');
    chips(['Customer portal', 'In-app settings', 'Email and tickets', 'Phone', 'Account managers', 'API'], 80);
    down('Events and messages');
    label('Workflow layer');
    const ww = 760;
    svg += rect(PAD, y, ww, 200, { fill: C.brandSoft, stroke: C.brandSoft, r: 18 });
    ['Verify the requester', 'Check the terms', 'Set the state', 'Retry safely', 'Reconcile systems', 'Write the audit log'].forEach((t, i) => {
      const jx = PAD + 24 + (i % 2) * 364;
      const jy = y + 22 + Math.floor(i / 2) * 54;
      svg += rect(jx, jy, 348, 46, { fill: C.paper, stroke: 'none', r: 10 });
      svg += text(jx + 18, jy + 31, t, { size: 22, weight: 700 });
    });
    svg += arrow(PAD + ww + 4, y + 100, PAD + ww + 56, y + 100, { stroke: C.brand });
    svg += box(PAD + ww + 62, y, IW - ww - 62, 200, 'Human review', 'Unclear authority, terms or refunds', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 200;
    down('Checked data');
    label('Shared record');
    svg += box(PAD, y, IW, 132, 'Cancellation case', 'Dates, state, decisions and proof', { fill: C.okSoft, stroke: C.okSoft, titleSize: 28, subSize: 22 });
    y += 132;
    svg += arrow(PAD + 200, y + 4, PAD + 200, y + 54);
    svg += text(PAD + 222, y + 37, 'Approved action', { size: 20, fill: C.muted });
    svg += arrow(PAD + 560, y + 54, PAD + 560, y + 4, { stroke: C.ok });
    svg += text(PAD + 582, y + 37, 'Confirmation', { size: 20, fill: C.ok, weight: 700 });
    y += 62;
    label('Owner systems');
    chips(['Billing platform', 'Payment processor', 'Product access', 'CRM and support', 'Accounting', 'Export, deletion'], 80);
    return { svg, height: y - top };
  }
);

const og = {
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'SaaS Subscription Cancellation Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From customer request to billing closure and win-back.', 1060, { size: 28, fill: C.muted });
    const gap = 20;
    const bw = (1060 - gap * 3) / 4;
    const boxes = [['Verify', C.secondary], ['Schedule', C.brandSoft], ['Billing', C.okSoft], ['Access', C.secondary]]
      .map(([t, f], i) => box(70 + i * (bw + gap), 470, bw, 100, t, '', { titleSize: 28, fill: f, stroke: f, center: true }))
      .join('');
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) +
      `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + sub.svg + boxes + `</svg>`
    );
  },
};

// Top-of-article image (BlogArticle.banner): no title, large words so it reads on a phone.
const banner = stageBanner(['Verify', 'Schedule', 'Close billing', 'End access']);

const page = {
  slug: 'blog/saas-subscription-cancellation-automation',
  contentDir: 'content/seo-content/blog-saas-subscription-cancellation-automation-seo',
  images: [
    { file: 'lifecycle.webp', heading: 'The subscription cancellation workflow at a glance', w: W, h: lifecycle.h, svg: lifecycle.svg, alt: altOf('lifecycle') },
    { file: 'architecture.webp', heading: 'Integration architecture and system ownership', w: W, h: architecture.h, svg: architecture.svg, alt: altOf('architecture') },
    { file: 'banner.webp', heading: 'Top of the article', w: banner.w, h: banner.h, svg: banner.svg, alt: altOf('banner') },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'SaaS Subscription Cancellation Automation, a Clickmasters guide: verify, schedule, billing, access.' },
  ],
};

export default page;
