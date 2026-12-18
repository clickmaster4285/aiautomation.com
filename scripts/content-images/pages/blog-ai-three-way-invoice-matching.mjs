// scripts/content-images/pages/blog-ai-three-way-invoice-matching.mjs
// Diagrams for /blog/ai-three-way-invoice-matching (content/blog/ai-three-way-invoice-matching.ts).
// 1280px canvas for the article column. No statistics, no weights or thresholds, no vendor names, no customer data, no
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

// 1. The three-way matching gates: main path on the left, the exit paths on the right ----------------
const flow = compose(
  {
    kicker: 'Three-way invoice matching',
    title: 'From supplier invoice to an approved, matched invoice, gate by gate.',
    subtitle: 'The main path runs down the left. Each gate has a defined way out on the right.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Invoice read and checked', 'Fields extracted; line amounts and totals recalculated by rule', 'Fields missing or totals wrong', 'Queued for AP review; nothing is guessed'],
      ['Supplier and PO found', 'Exact match on the supplier record and the PO number', 'No PO, or PO not found', 'Non-PO route, or AP asks the buyer'],
      ['Lines paired', 'Invoice lines paired with PO lines by item code; AI suggests the rest', 'Pairing uncertain', 'A person confirms; never paired silently'],
      ['Quantities checked', 'Invoiced quantity within received, not-yet-invoiced quantity', 'Billed for more than was received', 'Held until a receipt or credit note'],
      ['Prices and charges checked', 'Unit price, freight and tax within the approved tolerance', 'Outside tolerance or unexpected charge', 'The buyer or budget owner decides'],
      ['Approved for posting', 'Approval follows policy; the match evidence is stored', 'Possible duplicate', 'Held for review; not posted'],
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
    svg += box(PAD, y, IW, 132, 'A match is evidence, not permission to pay.', 'Rules do the arithmetic, AI suggests, authorized people approve and release payment.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 132;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Three-Way Invoice Matching', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Match purchase orders, receipts and supplier invoices line by line.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Ordered', C.secondary],
      ['Received', C.okSoft],
      ['Invoiced', C.brandSoft],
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
  'Three-way invoice matching workflow: six gates from a supplier invoice to an invoice approved for posting, each with its exit path: missing fields or wrong totals go to AP review, an invoice with no PO goes to the non-PO route, uncertain line pairings go to a person, quantities billed above what was received are held, prices or charges outside tolerance go to the buyer or budget owner, and possible duplicates are held instead of posted.';

const page = {
  slug: 'blog/ai-three-way-invoice-matching',
  contentDir: 'content/seo-content/blog-ai-three-way-invoice-matching-seo',
  images: [
    { file: 'three-way-match-flow.webp', heading: 'How automated three-way matching works', w: W, h: flow.h, svg: flow.svg, alt: FLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Three-Way Invoice Matching, a Clickmasters guide: ordered, received, invoiced.' },
  ],
};

export default page;
