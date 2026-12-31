// scripts/content-images/pages/blog-crm-erp-integration.mjs
// Diagrams for /blog/crm-erp-integration (content/blog/crm-erp-integration.ts).
// 1280px canvas for the ~768px article column. Every box repeats the article's own words; no company claims.
// Keep the `height` values in the article file in sync (generate.mjs prints them).
import { C, frame, box, arrow, text, rect, pill, textBlock, numCircle, decisionChain, SERIF } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

function compose(head, body) {
  const { top } = frame({ w: W, ...head, h: 1000 });
  const b = body(top);
  const h = Math.ceil(top + b.height + 130);
  const f = frame({ w: W, ...head, h });
  return { h, svg: () => f.svg(b.svg) };
}

// 1. Who owns what ------------------------------------------------------------------------
const ownership = compose(
  {
    kicker: 'Who owns what',
    title: 'One owner for each piece of data',
    subtitle: 'The owner is where the data is created and kept right. The other system gets a copy.',
  },
  (top) => {
    let svg = '';
    const colW = 410;
    const midW = IW - colW * 2;
    const xL = PAD;
    const xM = PAD + colW;
    const xR = PAD + colW + midW;
    let y = top;
    const p1 = pill(xL, y, 'CRM OWNS', { size: 20 });
    const p2 = pill(xR + colW - 160, y, 'ERP OWNS', { size: 20, fill: C.secondary, color: C.ink });
    svg += p1.svg + p2.svg;
    y += 70;
    const rows = [
      ['Leads and contacts', 'Contact details, consent', 'R', 'Customer accounts', 'Created when the deal is won'],
      ['Deals and quotes', 'Stage, value, owner', 'R', 'Sales orders', 'A won deal becomes an order'],
      ['Price lists', 'Read-only in the CRM', 'L', 'Products and prices', 'Kept right by finance'],
      ['Stock in the CRM', 'Shown to sales, not edited', 'L', 'Stock levels', 'Changed by goods in and out'],
      ['Account summary', 'Balance, overdue flag', 'L', 'Invoices and payments', 'The books stay the record'],
    ];
    const rh = 165;
    const gap = 22;
    rows.forEach(([lt, ls, dir, rt, rs], i) => {
      const ry = y + i * (rh + gap);
      const crmOwns = dir === 'R';
      svg += box(xL, ry, colW, rh, lt, ls, { titleSize: 25, subSize: 20, ...(crmOwns ? { fill: C.brandSoft, stroke: C.brandSoft } : {}) });
      svg += box(xR, ry, colW, rh, rt, rs, { titleSize: 25, subSize: 20, ...(!crmOwns ? { fill: C.secondary, stroke: C.secondary } : {}) });
      const cy = ry + rh / 2;
      if (crmOwns) svg += arrow(xM + 20, cy, xR - 14, cy, { stroke: C.brand, sw: 4 });
      else svg += arrow(xR - 20, cy, xM + 14, cy, { stroke: C.ink, sw: 4 });
      svg += text(xM + midW / 2, cy - 14, crmOwns ? 'CRM → ERP' : 'ERP → CRM', { size: 20, weight: 700, fill: crmOwns ? C.brand : C.ink, anchor: 'middle' });
    });
    y += rows.length * (rh + gap) - gap + 40;
    const note = textBlock(PAD, y + 24, 'Each row is one-way. Two-way sync is the exception, kept to the few fields both teams really edit.', IW, { size: 24, weight: 700, fill: C.brand });
    svg += note.svg;
    y += 24 + note.height;
    return { svg, height: y - top };
  }
);

// 2. Step by step -------------------------------------------------------------------------
const steps = compose(
  {
    kicker: 'Step by step',
    title: 'How to integrate CRM and ERP, in seven steps',
    subtitle: 'Most of the work happens before anything is switched on.',
  },
  (top) => {
    const rows = [
      ['List the records that must match', 'Customers, products, orders, invoices. Leave out what nobody needs in both places.'],
      ['Name an owner for each field', 'Write it in a field map: owner, direction, format, who fixes it.'],
      ['Clean and match existing records', 'Merge duplicates and store each system’s ID on the other side.'],
      ['Pick the method and the timing', 'Native connector, integration platform, the ERP’s own link, or code.'],
      ['Build with failure in mind', 'Retries, duplicate checks, rate limits, and alerts to a named person.'],
      ['Test on copies, then load history', 'Test real cases in sandboxes, then do the first full load once.'],
      ['Switch on in stages and watch', 'One record type at a time, with a daily check that both sides agree.'],
    ];
    const rh = 172;
    const gap = 18;
    let svg = '';
    rows.forEach(([t, s], i) => {
      const y = top + i * (rh + gap);
      svg += rect(PAD, y, IW, rh, { fill: i % 2 ? C.secondary : C.paper });
      svg += numCircle(PAD + 60, y + rh / 2, i + 1, { r: 28 });
      svg += text(PAD + 120, y + 56, t, { size: 28, weight: 700 });
      const sub = textBlock(PAD + 120, y + 96, s, IW - 160, { size: 22, fill: C.muted });
      if (96 + sub.height + 6 > rh) throw new Error(`steps overflow: ${t}`);
      svg += sub.svg;
    });
    return { svg, height: rows.length * (rh + gap) - gap };
  }
);

// 3. One-way, two-way, how often ------------------------------------------------------------
const decide = compose(
  {
    kicker: 'Choosing the sync',
    title: 'One-way or two-way? Instant or scheduled?',
    subtitle: 'Ask in this order for each record type. Choose the simplest answer that works.',
  },
  (top) => {
    const items = [
      { q: 'Does only one team ever change this data?', yes: 'One-way sync', yesNote: 'From the owner to the copy' },
      { q: 'Do both teams edit a few of the same fields?', yes: 'Two-way for those fields', yesNote: 'With a rule for who wins' },
      { q: 'Would a delay cost a sale or upset a customer?', yes: 'Event-driven', yesNote: 'Webhooks, seconds to minutes' },
      { q: 'Is it fine if the copy is a few hours old?', yes: 'Scheduled sync', yesNote: 'Hourly or nightly batches' },
    ];
    const rowH = 170;
    const gap = 44;
    return { svg: decisionChain({ x: PAD, y: top, w: IW, items, rowH, gap, qW: 540 }), height: items.length * (rowH + gap) - gap };
  }
);

// Open Graph ---------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'CRM and ERP Integration', 1060, { size: 66, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Who owns which data, one-way or two-way sync, and how to plan for failures.', 1060, { size: 28, fill: C.muted });
    const y = 400;
    const cw = 500;
    const a = box(70, y, cw, 175, 'CRM', 'Leads, contacts, deals and quotes.', { titleSize: 34, subSize: 22, fill: C.brandSoft, stroke: C.brandSoft });
    const g = box(70 + cw + 60, y, cw, 175, 'ERP', 'Orders, products, stock, invoices and payments.', { titleSize: 34, subSize: 22, fill: C.secondary, stroke: C.secondary });
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      `<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C.muted}"/></marker></defs>` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) +
      `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + sub.svg + a + g +
      `<line x1="${70 + cw + 8}" y1="${y + 70}" x2="${70 + cw + 52}" y2="${y + 70}" stroke="${C.muted}" stroke-width="3" marker-end="url(#arrow)"/>` +
      `<line x1="${70 + cw + 52}" y1="${y + 110}" x2="${70 + cw + 8}" y2="${y + 110}" stroke="${C.muted}" stroke-width="3" marker-end="url(#arrow)"/>` +
      `</svg>`
    );
  },
};

const H2 = {
  own: 'What each system should own',
  steps: 'How to integrate CRM and ERP, step by step',
  decide: 'One-way or two-way sync?',
};

const page = {
  slug: 'blog/crm-erp-integration',
  contentDir: 'content/seo-content/blog-crm-erp-integration-seo',
  images: [
    { file: 'ownership.webp', heading: H2.own, w: W, h: ownership.h, svg: ownership.svg,
      alt: 'One owner for each piece of data in a CRM and ERP integration: the CRM owns leads, contacts, deals and quotes, which flow to the ERP as customer accounts and sales orders when a deal is won; the ERP owns products and prices, stock levels, invoices and payments, which flow to the CRM as read-only price lists, stock and an account summary; each row is one-way, and two-way sync is kept to the few fields both teams edit.' },
    { file: 'decide.webp', heading: H2.decide, w: W, h: decide.h, svg: decide.svg,
      alt: 'Choosing the sync for each record type: if only one team changes the data, one-way sync from the owner; if both teams edit a few of the same fields, two-way sync for those fields with a rule for who wins; if a delay would cost a sale or upset a customer, event-driven sync with webhooks; if a copy a few hours old is fine, a scheduled hourly or nightly sync.' },
    { file: 'steps.webp', heading: H2.steps, w: W, h: steps.h, svg: steps.svg,
      alt: 'How to integrate CRM and ERP in seven steps: list the records that must match; name an owner for each field in a field map; clean and match existing records and store each system’s ID on the other side; pick the method and timing; build with retries, duplicate checks, rate limits and alerts; test on copies then load history once; switch on one record type at a time with a daily check that both sides agree.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'CRM and ERP Integration, a Clickmasters guide: the CRM holds leads, contacts, deals and quotes; the ERP holds orders, products, stock, invoices and payments.' },
  ],
};

export default page;
