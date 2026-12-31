// scripts/content-images/pages/blog-inbound-lead-funnel-audit.mjs
// Diagrams for /blog/inbound-lead-funnel-audit (content/blog/inbound-lead-funnel-audit.ts).
// 1280px canvas for the article column. The response grid uses the article's illustrative events venue example and is
// labelled illustrative; the metrics diagram repeats the article's own definitions. No statistics, no company claims.
// Keep the `height` values in the article file in sync (generate.mjs prints them).
import { C, frame, box, text, rect, pill, textBlock, arrow, SERIF } from '../lib.mjs';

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

// 1. Response time by hour of arrival (illustrative) -------------------------------------------
const responseGrid = compose(
  {
    kicker: 'Illustrative example, not client data',
    title: 'When a lead arrives decides how long it waits',
    subtitle: 'Median time to a first meaningful reply, by day and time of arrival, for the events venue example.',
  },
  (top) => {
    let svg = '';
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const bands = ['00-08', '08-12', '12-17', '17-21', '21-24'];
    // hours of wait (illustrative), rows = days, cols = bands
    const v = [
      [14, 1.5, 2, 16, 13],
      [14, 1.5, 2, 16, 13],
      [14, 1.5, 2, 16, 13],
      [14, 1.5, 2, 16, 13],
      [14, 1.5, 2, 40, 38],
      [36, 30, 26, 24, 22],
      [20, 17, 15, 14, 12],
    ];
    const labelW = 110;
    const cw = (IW - labelW) / bands.length;
    const ch = 78;
    let y = top;
    bands.forEach((b, i) => {
      svg += text(PAD + labelW + cw * i + cw / 2, y + 30, b, { size: 20, weight: 700, anchor: 'middle' });
    });
    y += 50;
    const color = (h) => (h <= 2.5 ? C.okSoft : h <= 16 ? C.brandSoft : C.brand);
    const ink = (h) => (h > 16 ? C.paper : C.ink);
    days.forEach((d, r) => {
      svg += text(PAD, y + ch / 2 + 8, d, { size: 22, weight: 700 });
      v[r].forEach((h, i) => {
        const x = PAD + labelW + cw * i;
        svg += rect(x + 4, y + 4, cw - 8, ch - 8, { fill: color(h), stroke: 'none', r: 10 });
        const label = h < 10 ? `${h} h` : `${Math.round(h)} h`;
        svg += text(x + cw / 2, y + ch / 2 + 8, label, { size: 21, weight: 600, anchor: 'middle', fill: ink(h) });
      });
      y += ch;
    });
    y += 30;
    svg += box(PAD, y, IW, 128, 'The automatic acknowledgement went out within a minute every time', 'It is not a response. Counting it would hide every wait shown above.', { titleSize: 23, subSize: 20, fill: C.secondary, stroke: C.secondary });
    y += 128;
    return { svg, height: y - top };
  }
);

// 2. Where each metric sits ------------------------------------------------------------------
const metrics = compose(
  {
    kicker: 'Conversion stages: exact metric definitions',
    title: 'Where each metric sits in the funnel',
    subtitle: 'Each rate is written out with its own denominator. Leaks are marked on the right.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Genuine enquiries in source logs', '', ''],
      ['Leads in the CRM', 'Arrival rate = in CRM ÷ in source logs', 'Missing'],
      ['Unique leads', 'Duplicate rate = matched ÷ reached the CRM', 'Duplicate'],
      ['First meaningful response', 'Time to first meaningful response, per lead', 'No reply'],
      ['Active owner within one business hour', 'Ownership gap = no active owner ÷ unique leads', 'No owner'],
      ['Two-way contact', 'Contact rate = two-way ÷ unique leads', 'One attempt only'],
      ['Qualified', 'Qualified rate = qualified ÷ contacted', ''],
      ['Meeting or visit booked', 'Booked rate = booked ÷ qualified', ''],
      ['Won or lost by the cut-off', 'Win rate = won ÷ (won + lost)', ''],
    ];
    const leakW = 240;
    const bw = IW - leakW - 30;
    const bh = 128;
    const gap = 22;
    let y = top;
    steps.forEach(([t, sub, leak], i) => {
      const inset = Math.min(i, 6) * 14;
      svg += box(PAD + inset, y, bw - inset * 2, bh, t, sub, { titleSize: 23, subSize: 19, fill: i === steps.length - 1 ? C.okSoft : C.secondary, stroke: 'none' });
      if (leak) {
        svg += arrow(PAD + bw - inset, y + bh / 2, PAD + bw + 20, y + bh / 2, { stroke: C.brand });
        svg += rect(PAD + bw + 30, y + 26, leakW, bh - 52, { fill: C.brandSoft, stroke: 'none', r: 30 });
        svg += text(PAD + bw + 30 + leakW / 2, y + bh / 2 + 7, leak, { size: 20, weight: 700, anchor: 'middle', fill: C.brand });
      }
      if (i < steps.length - 1) svg += arrow(PAD + bw / 2, y + bh, PAD + bw / 2, y + bh + gap - 4);
      y += bh + gap;
    });
    return { svg, height: y - gap - top };
  }
);

// Open Graph ---------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Inbound Lead Funnel Audit', 1060, { size: 60, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Find lost leads, slow replies and broken hand-offs, with evidence.', 1060, { size: 27, fill: C.muted });
    const y = 410;
    const items = [
      ['Arrival', 'Source log vs CRM', C.secondary],
      ['Response', 'First useful reply', C.brandSoft],
      ['Scorecard', 'Check, evidence, owner', C.okSoft],
    ];
    const bw = 340;
    const gap = (1060 - bw * 3) / 2;
    let boxes = '';
    items.forEach(([t, s, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 170, t, s, { titleSize: 28, subSize: 21, fill: f, stroke: f });
    });
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) +
      `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + sub.svg + boxes +
      `</svg>`
    );
  },
};

const H2 = {
  responseGrid: 'Measure response time: the lead response time audit',
  metrics: 'Conversion stages: exact metric definitions',
};

const page = {
  slug: 'blog/inbound-lead-funnel-audit',
  contentDir: 'content/seo-content/blog-inbound-lead-funnel-audit-seo',
  images: [
    { file: 'response-grid.webp', heading: H2.responseGrid, w: W, h: responseGrid.h, svg: responseGrid.svg,
      alt: 'Response time by day and time of arrival, from the illustrative events venue example: enquiries arriving in weekday office hours get a first useful reply in about two hours at the median, while evening, overnight and weekend enquiries wait from 12 hours to more than a day and a half. An automatic acknowledgement goes out within a minute either way, which is why it must not be counted as a response.' },
    { file: 'metrics.webp', heading: H2.metrics, w: W, h: metrics.h, svg: metrics.svg,
      alt: 'Where each metric sits in the funnel: genuine enquiries in the source logs, then leads that reached the CRM (arrival rate), unique leads after duplicates, leads with a first meaningful response, leads with an active owner, leads with two-way contact (contact rate), qualified leads (qualified rate, over contacted leads), booked meetings or visits (booked rate, over qualified leads), and won or lost deals (win rate, over closed deals). Leaks are marked at each step: missing, duplicate, no reply, no owner and one attempt only.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Inbound Lead Funnel Audit, a Clickmasters guide: compare source logs with the CRM, measure the first useful reply, and score each check with evidence and an owner.' },
  ],
};

export default page;
