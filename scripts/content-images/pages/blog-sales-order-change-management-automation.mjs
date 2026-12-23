// scripts/content-images/pages/blog-sales-order-change-management-automation.mjs
// Diagrams for the sales order change management post (content/blog/sales-order-change-management-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: fourteen steps from customer request to confirmed change, each tagged with who does it; on the right,
//    the two absolute rules for AI and what people decide.
// 2. state-window: how the change window narrows from submitted to invoiced, with how a change is handled at each state.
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
  ai: ['AI', C.secondary],
  rules: ['Rules', C.paper],
  integration: ['Integration', C.paper],
  person: ['Person', C.okSoft],
  queue: ['Exception queue', C.brandSoft],
};

const workflow = compose(
  {
    kicker: 'Sales order change management',
    title: 'From customer request to confirmed change',
    subtitle: 'AI reads. Rules check. Integrations apply once. People decide the exceptions.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Capture the request', 'Email, portal, rep, support, EDI 860', 'integration'],
      ['Classify it', 'New order, amendment, cancel, other', 'ai'],
      ['Extract the details', 'Order, PO, lines, quantities, dates', 'ai'],
      ['Match the order', 'Stable order ID and customer record', 'rules'],
      ['Read current version', 'Order version and every line state', 'integration'],
      ['Compare line by line', 'Current value vs requested value', 'rules'],
      ['Check the state allows it', 'Change type x fulfillment state', 'rules'],
      ['Check the impact', 'Stock, warehouse, price, credit, freight', 'rules'],
      ['Approve exceptions', 'Named owner, full context', 'person'],
      ['Apply to the ERP once', 'Request ID and version check', 'integration'],
      ['Update other systems', 'Warehouse, CRM, carrier, portal', 'integration'],
      ['Record the new version', 'Request, difference, decision', 'integration'],
      ['Confirm to the customer', 'Only after systems confirm', 'person'],
      ['Keep what is left open', 'Owner, reason, due time', 'queue'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 84;
    const gap = 14;
    const tagW = 200;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 36, t, { size: 23, weight: 700 });
      svg += text(PAD + 84, y + 66, d, { size: 18, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 20, tagW, rowH - 40, { fill, stroke: fill === C.paper ? C.border : 'none', r: 24 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 16, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    const tH = 56;
    const kTop = rows[1].top + 40;
    const never = ['Override a fulfillment rule', 'Say "changed" before the ERP does', 'Pick an order silently', 'Merge conflicting requests'];
    svg += text(EX, kTop - 16, 'AI never', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    never.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 16, ky + tH / 2 + 7, k, { size: 17, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[8].top - 40;
    const people = ['Price and discount', 'Credit over the limit', 'Late or unusual changes', 'Customer commitments'];
    svg += text(EX, oTop - 16, 'People decide', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    people.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 16, oy + tH / 2 + 7, o, { size: 17, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[8].mid, EX - 6, rows[8].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'A drafted change is not a changed order.', 'The order changes when the ERP and warehouse confirm it, once, against the current version.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const stateWindow = compose(
  {
    kicker: 'Change window',
    title: 'What a change means at each fulfillment state',
    subtitle: 'A typical policy. Your ERP, warehouse and contracts set the real limits.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const states = [
      ['Submitted', 'Edit and re-validate', 'open'],
      ['Accepted', 'Apply with checks; revised acknowledgment', 'open'],
      ['Allocated', 'Recheck stock; release or reallocate', 'open'],
      ['Released', 'Hold; warehouse confirms what it can stop', 'mid'],
      ['Picked', 'Approval; putaway or new pick', 'mid'],
      ['Packed', 'Physical stop; repack or relabel; approval', 'mid'],
      ['Shipped', 'No edit: return, replacement, credit or new order', 'closed'],
      ['Delivered', 'No edit: return or claim; new order for more', 'closed'],
      ['Invoiced', 'No edit: credit memo or corrective document', 'closed'],
    ];
    const FILL = { open: C.okSoft, mid: C.secondary, closed: C.brandSoft };
    const LABEL = { open: 'Edit', mid: 'Coordinate', closed: 'New document' };
    const bh = 92;
    const gap = 14;
    const barMax = 300;
    states.forEach(([s, how, k], i) => {
      svg += rect(PAD, y, IW, bh, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + bh / 2, i + 1, { r: 22 });
      svg += text(PAD + 86, y + 40, s, { size: 24, weight: 700 });
      svg += text(PAD + 86, y + 72, how, { size: 18, fill: C.muted });
      const bw = Math.max(60, Math.round(barMax * (1 - i / (states.length - 1)) * 0.85 + 45));
      const bx = PAD + IW - barMax - 30;
      svg += rect(bx, y + 22, barMax, bh - 44, { fill: C.paper, stroke: C.border, r: 22 });
      svg += rect(bx, y + 22, bw, bh - 44, { fill: FILL[k], stroke: 'none', r: 22 });
      svg += text(bx + 18, y + bh / 2 + 7, LABEL[k], { size: 16, weight: 700 });
      y += bh;
      if (i < states.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    y += 40;
    svg += box(PAD, y, IW, 170, 'The later the state, the fewer changes are possible.', 'After shipment a change is no longer an edit. It becomes a return, a credit or a new order.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Sales Order Change Management', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Amend accepted orders without fulfillment errors: match, check the state, approve, apply once, confirm.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Match', C.secondary],
      ['Check', C.brandSoft],
      ['Apply once', C.okSoft],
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
  'Sales order change management workflow in fourteen steps: a customer sends a change by email, portal, sales rep, support or EDI 860; AI and rules classify it as a new order, amendment, cancellation or unrelated message; AI extracts the order number, customer reference, items, quantities and dates; rules match the order by stable ID and customer record; integration fetches the current order version and line states; rules compare requested values with current values line by line; rules check whether each change is allowed in the current state; rules and integration check inventory, warehouse work, price, credit and freight; a person approves exceptions and commercial decisions; integration applies the approved change once to the ERP with a request ID and version check; integration updates the warehouse, CRM and carrier; the new order version is recorded with the request and decision; the customer is confirmed only after the systems confirm; and anything rejected or incomplete stays in an exception queue with an owner and a reason. AI never overrides fulfillment rules and never says an order changed before the ERP confirms it.';

const STATE_ALT =
  'Sales order change window by fulfillment state: submitted and accepted orders can usually be edited with rules and validation; allocated or reserved orders need inventory rechecks and reallocation; once released to the warehouse, a change needs the warehouse to confirm it can stop or adjust the work; picked and packed orders need a hold, a physical stop and a putaway or repack, with approval; shipped and delivered orders cannot be edited and become a return, replacement, credit or new order; invoiced orders are corrected with a credit memo or corrective document, not by editing the invoice. The later the state, the fewer changes are possible and the more approval is needed.';

const page = {
  slug: 'blog/sales-order-change-management-automation',
  contentDir: 'content/seo-content/blog-sales-order-change-management-automation-seo',
  images: [
    { file: 'state-window.webp', heading: 'Sales order change window by fulfillment state', w: W, h: stateWindow.h, svg: stateWindow.svg, alt: STATE_ALT },
    { file: 'workflow.webp', heading: 'Sales order change management workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Sales Order Change Management, a Clickmasters guide: match, check, apply once.' },
  ],
};

export default page;
