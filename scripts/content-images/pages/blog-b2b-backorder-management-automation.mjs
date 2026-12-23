// scripts/content-images/pages/blog-b2b-backorder-management-automation.mjs
// Diagrams for the B2B backorder management post (content/blog/b2b-backorder-management-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: sixteen steps from shortage to resolution, each tagged with who or what performs it; on the right, what
//    AI assists with (never allocates) and what people decide.
// 2. atp: illustrative available-to-promise calculation (same hypothetical figures as the article) and which incoming
//    supply counts toward a promise.
// No statistics, vendor or company claims. Keep the `height` values in the article file in sync (1920 * h / 1280).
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
  integration: ['Integration', C.paper],
  warehouse: ['Warehouse', C.secondary],
  person: ['People', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Backorder management',
    title: 'From stock shortage to resolution',
    subtitle: 'Rules allocate. Integrations move data. The warehouse ships. People decide exceptions.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Check the accepted order', 'Each line against current stock', 'rules'],
      ['Retrieve stock positions', 'On hand, reserved, committed, held, incoming', 'integration'],
      ['Calculate available-to-promise', 'Your configured rules', 'rules'],
      ['Evaluate the line', 'Item, warehouse, date, customer', 'rules'],
      ['Allocate by approved policy', 'Policy version recorded', 'rules'],
      ['Create backorder lines', 'Open quantity, decision, owner', 'rules'],
      ['Check alternatives', 'Other warehouses, approved substitutes', 'rules'],
      ['Retrieve replenishment dates', 'POs, transfers, production', 'integration'],
      ['Calculate a realistic date', 'Confirmed supply plus handling', 'rules'],
      ['Alert service and operations', 'Shortage, customers, dates', 'integration'],
      ['Send a verified status', 'Approved channel, supported date', 'integration'],
      ['Re-evaluate on change', 'Receipts, slips, cancellations', 'rules'],
      ['Reserve stock for lines', 'One run at a time', 'rules'],
      ['Ship partial or complete', 'Per customer and contract', 'warehouse'],
      ['Reconcile all records', 'ERP, OMS, WMS, reporting', 'integration'],
      ['Close only when resolved', 'Shipped, canceled or substituted', 'rules'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 80;
    const gap = 12;
    const tagW = 190;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 34, t, { size: 22, weight: 700 });
      svg += text(PAD + 84, y + 62, d, { size: 17, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 19, tagW, rowH - 38, { fill, stroke: fill === C.paper ? C.border : 'none', r: 22 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 6, label, { size: 16, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    const tH = 56;
    const kTop = rows[1].top + 40;
    const ai = ['Shortage patterns', 'Backorder cause summaries', 'Customer message categories', 'Lead-time anomalies', 'Draft reports'];
    svg += text(EX, kTop - 16, 'AI assists, never allocates', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    ai.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 16, ky + tH / 2 + 7, k, { size: 17, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[8].top + 10;
    const people = ['Priority exceptions', 'Substitutes outside the rules', 'Conflicting commitments', 'Contract disputes', 'Unreliable supplier dates'];
    svg += text(EX, oTop - 16, 'People decide', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    people.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 16, oy + tH / 2 + 7, o, { size: 17, weight: 700 });
      oy += tH + 8;
    });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'A backorder is a commitment, not a status.', 'Every open line has a quantity, a supply source, a date the customer was told and an owner.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const atp = compose(
  {
    kicker: 'Available-to-promise',
    title: 'An inventory count is not a promise',
    subtitle: 'An illustrative calculation for one item at one warehouse. All figures are hypothetical.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    // Waterfall: on hand down to ATP.
    const LW = 360;
    const BX = PAD + LW + 20;
    const BW = IW - LW - 20 - 110;
    const scale = BW / 580;
    const bars = [
      ['Physical on hand', 580, 0, C.secondary, '580'],
      ['Quality hold', 30, 550, C.brandSoft, '−30'],
      ['Reserved for released orders', 120, 430, C.brandSoft, '−120'],
      ['Committed to earlier orders', 80, 350, C.brandSoft, '−80'],
      ['Protected for a contract', 50, 300, C.brandSoft, '−50'],
      ['Available to promise now', 300, 0, C.okSoft, '300'],
    ];
    const bh = 54;
    bars.forEach(([label, q, start, fill, val]) => {
      const tb = textBlock(PAD, y + bh / 2 + 7, label, LW - 10, { size: 19, weight: 700 });
      svg += tb.svg;
      svg += rect(BX, y, BW, bh, { fill: C.paper, stroke: C.border, r: 10 });
      svg += rect(BX + start * scale, y, q * scale, bh, { fill, stroke: 'none', r: 10 });
      svg += text(BX + BW + 16, y + bh / 2 + 7, val, { size: 21, weight: 700 });
      y += bh + 16;
    });
    y += 30;
    svg += text(PAD, y, 'Incoming supply: does it count toward a promise?', { size: 24, weight: 700 });
    y += 26;
    const S = [
      ['Transfer in transit', '60 units · arrives March 13', 'Counts from March 14', C.okSoft],
      ['Supplier-confirmed purchase order', '400 units · expected March 18', 'Counts from March 19', C.okSoft],
      ['Purchase order, no confirmation', '300 units · buyer estimate March 30', 'Not promised', C.brandSoft],
    ];
    const sh = 150;
    const sg = 20;
    const sw = (IW - sg * 2) / 3;
    S.forEach(([t, d, v, fill], i) => {
      const x = PAD + i * (sw + sg);
      svg += rect(x, y, sw, sh, { fill: C.paper, stroke: C.border, r: 16 });
      const tt = textBlock(x + 20, y + 36, t, sw - 40, { size: 19, weight: 700 });
      svg += tt.svg;
      svg += text(x + 20, y + 36 + tt.height + 8, d, { size: 16, fill: C.muted });
      svg += rect(x + 20, y + sh - 52, sw - 40, 36, { fill, stroke: 'none', r: 18 });
      svg += text(x + sw / 2, y + sh - 28, v, { size: 16, weight: 700, anchor: 'middle' });
    });
    y += sh + 40;
    svg += box(PAD, y, IW, 170, 'Projected ATP: 300 now, 360 from March 14, 760 from March 19.', 'Each receipt counts from the day after it arrives, once received and put away. Unconfirmed supply never backs a customer date.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'B2B Backorder Management', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From stock shortage to resolution: ATP, approved allocation, supply-backed dates.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Calculate', C.secondary],
      ['Allocate', C.brandSoft],
      ['Commit', C.okSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 100, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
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
  'Backorder management workflow in sixteen steps: an accepted sales order is checked against inventory; on-hand, reserved, committed, unavailable and incoming stock are retrieved; available-to-promise is calculated by configured rules; the line is evaluated by product, warehouse, requested date and customer; available quantity is allocated by the approved policy; the remaining quantity becomes a tracked backorder line; alternative warehouses and approved substitutes are checked; replenishment dates are retrieved; a realistic date is calculated; customer service and operations are alerted; the customer receives a verified status; allocation is re-evaluated when supply or commitments change; stock is reserved for the right lines; partial or complete shipments follow policy; ERP, order management, warehouse and reporting records are reconciled; and the backorder is closed only when shipped, canceled or otherwise resolved. AI assists with patterns, summaries and reports but never allocates stock or sets priority. People decide priority exceptions, substitutions outside the rules, conflicting commitments and unreliable supplier dates.';

const ATP_ALT =
  'Illustrative available-to-promise calculation: 580 units physically on hand, minus 30 on quality hold, 120 reserved for released orders, 80 committed to earlier open orders and 50 protected for a contract customer, leaves 300 units available to promise now. Incoming supply: a warehouse transfer of 60 units in transit, arriving March 13, counts from March 14; a supplier-confirmed purchase order of 400 units, expected March 18, counts from March 19; a purchase order of 300 units with no supplier confirmation is not promised. Projected available-to-promise is 300 now, 360 from March 14 and 760 from March 19.';

const page = {
  slug: 'blog/b2b-backorder-management-automation',
  contentDir: 'content/seo-content/blog-b2b-backorder-management-automation-seo',
  images: [
    { file: 'atp.webp', heading: 'Illustrative available-to-promise calculation', w: W, h: atp.h, svg: atp.svg, alt: ATP_ALT },
    { file: 'workflow.webp', heading: 'Backorder management workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'B2B Backorder Management, a Clickmasters guide: calculate, allocate, commit.' },
  ],
};

export default page;
