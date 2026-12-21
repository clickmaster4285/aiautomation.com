// scripts/content-images/pages/blog-returned-inventory-management.mjs
// Diagram for the returned inventory management blog post (content/blog/<slug>.ts).
// 1280px canvas for the article column. Eight stages from dock to books on the left, each tagged with who does it. On
// the right, the inventory states a returned unit can end in, and the records each system needs to agree.
// No statistics, vendor or company claims. Keep the `height` in the article file in sync (1920 * h / 1280).
import { C, frame, box, text, rect, pill, textBlock, numCircle, arrow, path, SERIF } from '../lib.mjs';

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
  system: ['System', C.paper],
  rules: ['Rules', C.paper],
  warehouse: ['Warehouse', C.okSoft],
  finance: ['Finance', C.brandSoft],
};

const workflow = compose(
  {
    kicker: 'Returned inventory management',
    title: 'A delivered parcel is not sellable stock.',
    subtitle: 'Each returned unit moves through states, and only an inspection decision makes it available again.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Receive at the dock', 'Scan the parcel at one location', 'warehouse'],
      ['Match to the return', 'Order line, SKU and quantity', 'rules'],
      ['Hold as uninspected', 'On hand, not available to sell', 'system'],
      ['Inspect each unit', 'Condition, parts, serial number', 'warehouse'],
      ['Set the disposition', 'Once per unit, with a reason', 'warehouse'],
      ['Update stock', 'One location, one adjustment', 'system'],
      ['Post ERP records', 'Return order, credit memo', 'system'],
      ['Match the refund', 'Store, processor and books', 'finance'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 88;
    const gap = 16;
    const tagW = 136;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 38, t, { size: 25, weight: 700 });
      svg += text(PAD + 84, y + 69, d, { size: 20, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 21, tagW, rowH - 42, { fill, stroke: fill === C.paper ? C.border : 'none', r: 24 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 19, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    // Review triggers (right, top), fed by row 4, feeding row 5.
    const tTop = rows[2].top + 30;
    const tH = 56;
    const triggers = ['Sellable: back to available', 'Refurbish or repair', 'Quarantine or damaged', 'Return to vendor or write off'];
    svg += text(EX, tTop - 16, 'Where a unit can end up', { size: 22, weight: 700, fill: C.brand });
    let ty = tTop;
    triggers.forEach((k) => {
      svg += rect(EX, ty, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ty + tH / 2 + 7, k, { size: 19, weight: 700 });
      ty += tH + 8;
    });
    const gx = PAD + MW + 35;
    svg += arrow(PAD + MW + 4, rows[4].mid, EX - 6, rows[4].mid, { stroke: C.brand });
    void gx; void path;
    // Fix owners (right, bottom), fed by row 7.
    const oTop = rows[6].top - 60;
    const owners = ['Storefront availability', 'Warehouse or 3PL stock', 'ERP and accounting', 'Payment processor'];
    svg += text(EX, oTop - 16, 'Records that must agree', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    owners.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[6].mid, EX - 6, rows[6].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 200, 'Received, inspected, then sellable. In that order.', 'Stock becomes available only after a person records the condition. Each unit is disposed once, at one location, and a daily check confirms that stock, ERP and refund records still match.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 200;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Returned Inventory Management', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From the dock to sellable stock, the ERP and the refund: keep every system in step.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Receive', C.secondary],
      ['Inspect', C.brandSoft],
      ['Reconcile', C.okSoft],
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
  'Returned inventory management in eight stages: the warehouse receives the parcel at the dock and scans it at one location; rules match it to the return by order line, SKU and quantity; the system holds it as uninspected stock, on hand but not available to sell; the warehouse inspects each unit for condition, parts and serial number; the warehouse sets the disposition once per unit with a reason; the system updates stock at one location with one adjustment; the system posts ERP records such as a return order and credit memo; and finance matches the refund across the store, payment processor and books. A unit can end up sellable and back in available stock, sent for refurbishment or repair, held in quarantine or marked damaged, or returned to the vendor or written off. Storefront availability, warehouse or 3PL stock, ERP and accounting, and the payment processor must agree. Received, inspected, then sellable, in that order.';

const page = {
  slug: 'blog/returned-inventory-management',
  contentDir: 'content/seo-content/blog-returned-inventory-management-seo',
  images: [
    { file: 'lifecycle.webp', heading: 'A returned unit from dock to books, stage by stage', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Returned Inventory Management, a Clickmasters guide: receive, inspect, reconcile.' },
  ],
};

export default page;
