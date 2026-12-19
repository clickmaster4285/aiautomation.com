// scripts/content-images/pages/blog-corporate-card-reconciliation-automation.mjs
// Diagram for /blog/corporate-card-reconciliation-automation (content/blog/corporate-card-reconciliation-automation.ts).
// 1280px canvas for the article column. Main path on the left (verified matches); exception branches on the right
// (missing receipt, amount mismatch, possible duplicate, refund or reversal, unmatched transaction) feed one exception
// queue that returns to review. Nothing reaches accounting without a recorded decision. No statistics, vendor names,
// customer data or company claims. Keep the `height` in the article file in sync (1920 * h / 1280).
import { C, frame, box, text, rect, pill, textBlock, numCircle, arrow, SERIF } from '../lib.mjs';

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

const WHO = {
  rules: ['Rules', C.paper],
  ai: ['AI + rules', C.secondary],
  person: ['Person', C.okSoft],
  sync: ['Workflow', C.paper],
};

const workflow = compose(
  {
    kicker: 'Corporate card reconciliation automation',
    title: 'From card feed to reconciled records.',
    subtitle: 'Clear matches flow down. Every exception waits for a person and a recorded decision.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Card feed', 'Settled transactions, IDs kept', 'sync'],
      ['Normalize', 'Merchant, dates, currency', 'rules'],
      ['Collect receipts', 'Email, app, upload', 'sync'],
      ['Match', 'Amount, date, merchant, card', 'ai'],
      ['Classify', 'Exact, candidate or exception', 'rules'],
      ['Review', 'Confirm and record decision', 'person'],
      ['Prepare coding', 'Suggested; approved by finance', 'person'],
      ['Sync approved', 'Once, with source IDs', 'sync'],
      ['Reconcile', 'Totals agree; report kept', 'rules'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 92;
    const gap = 18;
    const tagW = 136;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 40, t, { size: 25, weight: 700 });
      svg += text(PAD + 84, y + 72, d, { size: 20, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 22, tagW, rowH - 44, { fill, stroke: fill === C.paper ? C.border : 'none', r: 24 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 19, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    // Exception branches: from Classify (row 5) to a stack of five exception types, then a queue, then back to Review.
    const exTop = rows[2].top;
    const exH = 62;
    const exGap = 10;
    const kinds = ['Missing receipt', 'Amount mismatch', 'Possible duplicate', 'Refund or reversal', 'Unmatched transaction'];
    svg += text(EX, exTop - 16, 'Exceptions', { size: 22, weight: 700, fill: C.brand });
    let ey = exTop;
    kinds.forEach((k) => {
      svg += rect(EX, ey, EW, exH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 22, ey + exH / 2 + 7, k, { size: 20, weight: 700 });
      ey += exH + exGap;
    });
    const qTop = ey + 8;
    const qH = 92;
    svg += rect(EX, qTop, EW, qH, { fill: C.secondary, stroke: 'none', r: 14 });
    svg += text(EX + 22, qTop + 38, 'Exception queue', { size: 22, weight: 700 });
    svg += text(EX + 22, qTop + 68, 'Owner, evidence, deadline', { size: 18 });
    // Classify -> exceptions
    svg += arrow(PAD + MW + 4, rows[4].mid, EX - 6, rows[4].mid, { stroke: C.brand });
    // stack -> queue
    svg += arrow(EX + EW / 2, ey - exGap + 2, EX + EW / 2, qTop - 2, { stroke: C.brand });
    // queue -> Review (row 6)
    svg += arrow(EX - 4, rows[5].mid, PAD + MW + 6, rows[5].mid, { stroke: C.brand });
    y += 40;
    svg += box(PAD, y, IW, 170, 'No decision, no posting.', 'A suggested match is not a verified match. Exceptions stay open until the right person resolves them, and only approved records are synced to accounting.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Corporate Card Reconciliation Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Match card transactions to receipts, resolve every exception, and post only what finance approved.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Match', C.secondary],
      ['Resolve', C.brandSoft],
      ['Record', C.okSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 110, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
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

const WORKFLOW_ALT =
  'The corporate card reconciliation automation workflow: import settled card transactions and keep their IDs; normalize merchant names, dates and currencies; collect receipts; match receipts to transactions on amount, date, merchant and card; classify each result; a person reviews and records a decision; finance approves suggested coding; sync approved records once with their source IDs; reconcile totals and keep the report. Exceptions (missing receipt, amount mismatch, possible duplicate, refund or reversal, unmatched transaction) go to an exception queue with an owner, evidence and a deadline, then back to review. Nothing is posted without a recorded decision.';

const page = {
  slug: 'blog/corporate-card-reconciliation-automation',
  contentDir: 'content/seo-content/blog-corporate-card-reconciliation-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The corporate card reconciliation automation workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Corporate Card Reconciliation Automation, a Clickmasters guide: match, resolve, record.' },
  ],
};

export default page;
