// scripts/content-images/pages/blog-duplicate-invoice-detection-automation.mjs
// Diagrams for /blog/duplicate-invoice-detection-automation (content/blog/duplicate-invoice-detection-automation.ts).
// 1280px canvas for the article column. No statistics, no thresholds, no platform or vendor names, no customer data, no
// company claims. Keep the `height` value in the article file in sync (1920 * h / 1280; generate.mjs prints the files).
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

// Text block centred vertically in a row of height h starting at top.
function midText(x, top, h, str, maxW, opts) {
  const probe = textBlock(x, 0, str, maxW, opts);
  const first = top + (h - probe.height) / 2 + opts.size * 0.95;
  return textBlock(x, first, str, maxW, opts).svg;
}

// 1. The duplicate invoice check flow: main path on the left, the exit paths on the right ---------------------------
const flow = compose(
  {
    kicker: 'Duplicate invoice detection automation',
    title: 'From received invoice to a cleared payment, stage by stage.',
    subtitle: 'The main path runs down the left. Each stage has a defined way out on the right.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Invoice received and preserved', 'Source and time logged; original file and hash stored', 'Same file already received', 'Linked to the first copy and held for review'],
      ['Fields extracted and normalized', 'Numbers, names, dates and amounts cleaned; originals kept', 'Low-confidence or missing fields', 'Sent to a person to confirm before matching'],
      ['Supplier identity resolved', 'Matched to one supplier master record', 'Unknown supplier or two possible records', 'Routed to the supplier master owner'],
      ['Exact rules checked', 'Same supplier, invoice reference and amount', 'Exact match found', 'Held; reviewer confirms and links it to the original'],
      ['Near matches scored', 'Similar number, name, amount, date, PO and lines', 'Similar pair above the review threshold', 'Held with matching and differing fields shown'],
      ['Decision recorded; released', 'Cleared invoices go to approval, then a final batch check', 'Payment details differ or a flag is open', 'Not paid until verified and resolved'],
    ];
    const leftW = 560;
    const gap = 30;
    const rightW = IW - leftW - gap;
    const rowH = 132;
    const rowGap = 40;
    const xR = PAD + leftW + gap;
    svg += text(PAD, top + 22, 'MAIN PATH', { size: 19, weight: 700, fill: C.ok });
    svg += text(xR, top + 22, 'WHEN THIS HAPPENS', { size: 19, weight: 700, fill: C.brand });
    let y = top + 44;
    steps.forEach(([title, detail, when, then], i) => {
      svg += rect(PAD, y, leftW, rowH, { fill: C.okSoft, stroke: 'none', r: 14 });
      svg += numCircle(PAD + 40, y + 44, i + 1, { r: 22 });
      svg += text(PAD + 78, y + 52, title, { size: 25, weight: 700 });
      svg += textBlock(PAD + 78, y + 86, detail, leftW - 100, { size: 20, fill: C.muted }).svg;
      svg += `<line x1="${PAD + leftW}" y1="${y + rowH / 2}" x2="${xR}" y2="${y + rowH / 2}" stroke="${C.brand}" stroke-width="3" stroke-dasharray="6 6"/>`;
      svg += rect(xR, y, rightW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += textBlock(xR + 24, y + 42, when, rightW - 48, { size: 21, weight: 700, fill: C.brand }).svg;
      svg += midText(xR + 24, y + 56, rowH - 64, then, rightW - 48, { size: 20, fill: C.ink });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + leftW / 2, y + 4, PAD + leftW / 2, y + rowGap - 6);
        y += rowGap;
      }
    });
    y += 34;
    svg += box(PAD, y, IW, 160, 'A flag is a reason to look, not proof of a duplicate or of fraud.', 'Every decision is logged with the matched pair, the reason, the reviewer and the time.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Duplicate Invoice Detection Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Normalize, resolve the supplier, match exact and near duplicates, review, then check again before the payment run.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Match', C.secondary],
      ['Review', C.okSoft],
      ['Then pay', C.brandSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 120, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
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

const FLOW_ALT =
  'Duplicate invoice check in six stages, each with an exit path: the invoice is received and its original file and hash are stored, and a file already received is linked to the first copy and held; fields are extracted and normalized, and low-confidence or missing fields go to a person before matching; the supplier is resolved to one master record, and an unknown or ambiguous supplier goes to the supplier master owner; exact rules check supplier, invoice reference and amount, and an exact match is held for a reviewer to confirm; near matches are scored on number, name, amount, date, purchase order and lines, and a similar pair above the threshold is held with its matching and differing fields; the decision is recorded and cleared invoices go to approval and a final batch check, while an invoice with changed payment details or an open flag is not paid until resolved.';

const page = {
  slug: 'blog/duplicate-invoice-detection-automation',
  contentDir: 'content/seo-content/blog-duplicate-invoice-detection-automation-seo',
  images: [
    { file: 'duplicate-check-flow.webp', heading: 'How to design a duplicate invoice detection automation workflow', w: W, h: flow.h, svg: flow.svg, alt: FLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Duplicate Invoice Detection Automation, a Clickmasters guide: match, review, then pay.' },
  ],
};

export default page;
