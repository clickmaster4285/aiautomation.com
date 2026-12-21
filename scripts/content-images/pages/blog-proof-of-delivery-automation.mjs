// scripts/content-images/pages/blog-proof-of-delivery-automation.mjs
// Diagram for the proof of delivery automation blog post (content/blog/proof-of-delivery-automation.ts).
// 1280px canvas for the article column. Eight POD stages on the left, each tagged with who does it. On the right,
// the checks before any system is updated and the cases that stop for a person.
// No statistics, vendor or company claims. Keep the `height` in the article file in sync (1920 * h / 1280).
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
  integration: ['Integration', C.paper],
  ai: ['OCR and AI', C.brandSoft],
  rulesai: ['Rules + AI', C.brandSoft],
  rules: ['Rules', C.paper],
  person: ['Person', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Proof of delivery automation',
    title: 'Extract, match, verify, then update',
    subtitle: 'Rules verify clean PODs. People resolve exceptions. Systems get verified data.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Capture', 'Apps, portals, email, scans, APIs', 'integration'],
      ['Classify', 'POD, receipt, BOL or attachment', 'rulesai'],
      ['Extract', 'Load, order, date, qty, remarks', 'ai'],
      ['Match', 'Exactly one shipment, stable IDs', 'rules'],
      ['Validate', 'Date, location, quantity, remarks', 'rules'],
      ['Review exceptions', 'Document and shipment side by side', 'person'],
      ['Update systems', 'TMS, ERP, WMS, billing, support', 'integration'],
      ['Store and notify', 'By shipment ID, to the right team', 'integration'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 88;
    const gap = 16;
    const tagW = 150;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 38, t, { size: 25, weight: 700 });
      svg += text(PAD + 84, y + 69, d, { size: 19, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 21, tagW, rowH - 42, { fill, stroke: fill === C.paper ? C.border : 'none', r: 24 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 18, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    const tH = 56;
    const kTop = rows[0].top + 40;
    const kept = ['One shipment matched', 'Required fields present', 'Quantities agree', 'No open remark'];
    svg += text(EX, kTop - 16, 'Before the record updates', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    kept.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[4].top + 40;
    const stops = ['No match, or several', 'Low extraction confidence', 'Short, over or damaged', 'Missing signature or page'];
    svg += text(EX, oTop - 16, 'Stops for a person', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    stops.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[5].mid, EX - 6, rows[5].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 200, 'Extracted is not verified.', 'A POD updates the TMS and ERP only after it matches one shipment and passes validation. A detected signature is not proof that every item arrived in good condition.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 200;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Proof of Delivery Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Capture every POD, match it to one shipment, verify it, then update your systems.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Capture', C.secondary],
      ['Match', C.brandSoft],
      ['Verify', C.okSoft],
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
  'Proof of delivery workflow in eight stages: integration captures each POD from driver apps, carrier portals, email, scans and APIs into one intake with its own document ID; rules and AI classify it as a POD, delivery receipt, bill of lading or attachment; OCR and AI extract the load, order, date, consignee, quantity, signature and remarks; rules match it to exactly one shipment on stable IDs; rules validate it against the shipment record for date, location, quantity and remarks; a person reviews the exceptions with the document and the shipment side by side; integration updates the TMS, ERP, WMS, billing and support; and integration stores the document by shipment ID and notifies the right team. Before the record updates: one shipment matched, required fields present, quantities agree, and no open remark. Stops for a person: no match or several, low extraction confidence, a short, over or damaged note, and a missing signature or page. Extracted is not verified.';

const page = {
  slug: 'blog/proof-of-delivery-automation',
  contentDir: 'content/seo-content/blog-proof-of-delivery-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Proof of delivery workflow from capture to verified record', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Proof of Delivery Automation, a Clickmasters guide: capture, match, verify.' },
  ],
};

export default page;
