// scripts/content-images/pages/blog-how-to-automate-business-reporting.mjs
// Diagrams for /blog/how-to-automate-business-reporting (content/blog/how-to-automate-business-reporting.ts).
// 1280px canvas for the article column. Every label repeats the article's own words; no prices, no statistics,
// no company claims. The Monday times are illustrative and labelled as such.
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

// 1. Timing chain ------------------------------------------------------------------------------
const timeline = compose(
  {
    kicker: 'Illustrative example, not a client case',
    title: 'Refresh, check, then send',
    subtitle: 'A weekly report due in inboxes by 08:00 Monday, scheduled backwards from the cut-off.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['02:00', 'Pull last week’s data', 'Into the store, with a dated snapshot', C.secondary],
      ['04:00', 'Refresh the model', 'Dashboard and calculations update', C.secondary],
      ['05:00', 'Run the checks', 'Freshness, totals, duplicates and fields', C.brandSoft],
      ['06:00', 'AI drafts the summary', 'From the checked table only; every number matched', C.secondary],
      ['07:00', 'A person reviews', 'Named reviewer approves the wording', C.secondary],
      ['08:00', 'Send', 'One subscription per audience', C.okSoft],
    ];
    const timeW = 130;
    const bx = PAD + timeW + 30;
    const bw = 620;
    const bh = 160;
    const gap = 34;
    let y = top;
    steps.forEach(([t, title, sub, fill], i) => {
      svg += text(PAD, y + 70, t, { size: 34, weight: 700, family: SERIF });
      svg += box(bx, y, bw, bh, title, sub, { titleSize: 27, subSize: 21, fill, stroke: fill });
      if (i < steps.length - 1) svg += arrow(bx + bw / 2, y + bh, bx + bw / 2, y + bh + gap - 4);
      y += bh + gap;
    });
    // hold branch from the checks step (index 2)
    const cy = top + 2 * (bh + gap) + bh / 2;
    const hx = bx + bw + 50;
    const hw = PAD + IW - hx;
    svg += arrow(bx + bw, cy, hx - 6, cy, { stroke: C.brand });
    svg += text(bx + bw + 25, cy - 14, 'FAIL', { size: 17, weight: 700, fill: C.brand, anchor: 'middle' });
    svg += box(hx, cy - 150, hw, 330, 'Hold the report', 'Alert the owner. Fix, re-run from the pull, then send marked late, with the reason.', { titleSize: 26, subSize: 21, fill: C.paper, stroke: C.brand });
    return { svg, height: y - gap - top };
  }
);

// 2. Blocking vs advisory checks ----------------------------------------------------------------
const checks = compose(
  {
    kicker: 'The checks before every send',
    title: 'Hold the report, or send it with a flag?',
    subtitle: 'Decide each check’s result before launch and write it into the spec.',
  },
  (top) => {
    let svg = '';
    const colW = (IW - 40) / 2;
    const lx = PAD;
    const rx = PAD + colW + 40;
    svg += box(lx, top, colW, 134, 'Blocking: hold the report', 'The data is wrong or incomplete', { titleSize: 27, subSize: 21, fill: C.brandSoft, stroke: C.brandSoft });
    svg += box(rx, top, colW, 134, 'Advisory: send with a flag', 'The data is complete; something moved', { titleSize: 27, subSize: 21, fill: C.okSoft, stroke: C.okSoft });
    const L = [
      ['Freshness', 'Every source synced after the period ended'],
      ['Completeness', 'Row counts match the source'],
      ['Reconciliation', 'Totals match each source within a tolerance'],
      ['Duplicates', 'Invoice and job numbers are unique'],
      ['Schema', 'Expected fields present, none renamed'],
    ];
    const R = [
      ['Movement', 'A metric far from its recent average'],
      ['Definition change', 'A formula changed since the last run'],
    ];
    let y = top + 164;
    L.forEach(([t, s]) => {
      svg += box(lx, y, colW, 132, t, s, { titleSize: 24, subSize: 20 });
      y += 148;
    });
    const endL = y;
    y = top + 164;
    R.forEach(([t, s]) => {
      svg += box(rx, y, colW, 132, t, s, { titleSize: 24, subSize: 20 });
      y += 148;
    });
    y += 10;
    svg += box(rx, y, colW, 230, 'What the reader sees', 'Blocking: “Late: accounting data did not sync. Expected by 10:00.” Advisory: the report on time, with the flag in the summary.', { titleSize: 24, subSize: 20, fill: C.secondary, stroke: C.secondary });
    return { svg, height: Math.max(endL, y + 230) - top - 16 };
  }
);

// Open Graph ---------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'How to Automate Business Reporting', 1060, { size: 60, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Sources, checks, delivery and AI summaries a person approves.', 1060, { size: 27, fill: C.muted });
    const y = 410;
    const items = [
      ['Refresh', 'Sources reached without a person', C.secondary],
      ['Check', 'Hold the report if data is wrong', C.brandSoft],
      ['Send', 'AI drafts, a person approves', C.okSoft],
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
  timeline: 'Refresh, check, then send: timing the schedule',
  checks: 'The checks that decide whether a report goes out',
};

const page = {
  slug: 'blog/how-to-automate-business-reporting',
  contentDir: 'content/seo-content/blog-automate-business-reporting-seo',
  images: [
    { file: 'timeline.webp', heading: H2.timeline, w: W, h: timeline.h, svg: timeline.svg,
      alt: 'Timing chain for a weekly report, illustrative: pull data at 02:00, refresh the model at 04:00, run checks at 05:00, AI drafts the summary at 06:00, a person reviews at 07:00 and the report is sent at 08:00. If a blocking check fails, the report is held, the owner is alerted, the run repeats after the fix and the report is sent marked late.' },
    { file: 'checks.webp', heading: H2.checks, w: W, h: checks.h, svg: checks.svg,
      alt: 'Blocking and advisory checks: freshness, completeness, reconciliation, duplicates and schema checks hold the report and alert the owner when they fail; movement and definition-change checks let the report go out on time with a flag or note for the reader.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'How to Automate Business Reporting, a Clickmasters guide: reach sources without a person, hold the report if the data is wrong, and send AI summaries a person approves.' },
  ],
};

export default page;
