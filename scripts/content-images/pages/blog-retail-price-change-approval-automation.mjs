// scripts/content-images/pages/blog-retail-price-change-approval-automation.mjs
// Diagrams for the retail price change approval post (content/blog/retail-price-change-approval-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: the price change in fifteen stages, each tagged with who does it; on the right, what does not prove a
//    price is live and what authorized people decide. Footer: complete only when live and verified everywhere.
// 2. rollout: a hypothetical status board for one approved change across ERP, POS, ecommerce and shelf labels.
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
  requester: ['Requester', C.okSoft],
  rules: ['Rules', C.paper],
  integration: ['Integration', C.paper],
  approver: ['Approver', C.okSoft],
  ops: ['Operations', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Retail price change approval',
    title: 'From request to verified rollout',
    subtitle: 'Rules validate and route. Integrations publish and read back. Authorized people request, approve and fix.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Submit the request', 'SKU, scope, channels, price, reason', 'requester'],
      ['Identify product and scope', 'SKU, store groups, channels', 'integration'],
      ['Retrieve current prices', 'Per store group and channel', 'integration'],
      ['Check cost and rules', 'Fresh cost, status, tax, eligibility', 'rules'],
      ['Calculate margin impact', 'Documented formula, both prices', 'rules'],
      ['Check conflicts', 'Promotions, dates, duplicates', 'rules'],
      ['Set the approval level', 'Type, size and margin effect', 'rules'],
      ['Route to the approver', 'Deadline and backup approver', 'rules'],
      ['Review the evidence', 'Request, checks and history', 'approver'],
      ['Approve, reject or return', 'Records the version approved', 'approver'],
      ['Schedule publication', 'Effective date, store time zone', 'integration'],
      ['Publish to each system', 'ERP, POS, ecommerce, labels', 'integration'],
      ['Collect acknowledgments', 'And read back the live price', 'integration'],
      ['Resolve failed updates', 'Retry safely, then escalate', 'ops'],
      ['Record and close', 'Only when every target is verified', 'integration'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 84;
    const gap = 14;
    const tagW = 190;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 36, t, { size: 22, weight: 700 });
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
    const people = ['Changes outside guardrails', 'Policy exceptions', 'Emergency corrections', 'Manual overrides'];
    const oTop = rows[7].top + 10;
    svg += text(EX, oTop - 16, 'Decided by authorized people', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    people.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[9].mid, EX - 6, rows[9].mid, { stroke: C.ok });
    const kTop = rows[11].top + 40;
    const notLive = ['A click on Approve', 'An update sent', 'An unverified acknowledgment'];
    svg += text(EX, kTop - 16, 'Approved is not live', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    notLive.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    y = Math.max(y, ky) + 40;
    svg += box(PAD, y, IW, 170, 'Complete only when the price is live and verified everywhere.', 'Every intended store and channel, at the right time, checked against the approved version.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const rollout = compose(
  {
    kicker: 'Hypothetical example',
    title: 'One approved change, four systems',
    subtitle: 'SKU 448120 at $139.99, effective Monday 6:00 a.m. local time, 32 stores and the website.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const rowsData = [
      ['ERP price list', 'Updated and read back: $139.99', 'Verified', C.okSoft],
      ['Store POS', '28 of 32 stores live and verified; 4 not acknowledged', 'Exception open', C.brandSoft],
      ['Ecommerce product page', 'Update accepted; read-back still shows $129.99', 'Not verified', C.brandSoft],
      ['Shelf labels', 'Files sent to 32 stores; print confirmed in 30', 'Pending', C.secondary],
    ];
    const bh = 120;
    const gap = 18;
    const stW = 230;
    rowsData.forEach(([sys, detail, status, fill]) => {
      svg += rect(PAD, y, IW, bh, { fill: C.paper, stroke: C.border, r: 14 });
      svg += text(PAD + 30, y + 50, sys, { size: 24, weight: 700 });
      svg += text(PAD + 30, y + 88, detail, { size: 19, fill: C.muted });
      svg += rect(PAD + IW - stW - 24, y + 32, stW, bh - 64, { fill, stroke: fill === C.secondary ? C.border : 'none', r: 26 });
      svg += text(PAD + IW - stW / 2 - 24, y + bh / 2 + 7, status, { size: 18, weight: 700, anchor: 'middle' });
      y += bh + gap;
    });
    y += 12;
    svg += box(PAD, y, IW, 150, 'Overall status: partially deployed, not complete.', 'The change stays open, with named owners, until every target is verified.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 25, subSize: 21 });
    y += 150 + 24;
    const third = (IW - 40) / 3;
    [['Sent', 'is not live'], ['Acknowledged', 'is not verified'], ['Verified', 'means read back']].forEach(([a, b], i) => {
      svg += box(PAD + i * (third + 20), y, third, 130, a, b, { fill: i === 2 ? C.okSoft : C.paper, stroke: i === 2 ? C.okSoft : C.border, titleSize: 23, subSize: 19, center: true });
    });
    y += 130;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Retail Price Change Approval Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From pricing request to verified rollout: requests, margin checks, approval, publishing and verification.', 1060, { size: 26, fill: C.muted });
    const y = 470;
    const items = [
      ['Request', C.secondary],
      ['Approve', C.brandSoft],
      ['Verify', C.okSoft],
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
  'Retail price change approval workflow in fifteen stages: a requester submits a price change request; integration identifies the product and scope and retrieves current prices; rules check cost and business rules, calculate margin impact, check promotion and effective-date conflicts and determine the approval level, then route the request; an approver reviews the evidence and approves, rejects or returns it; integration schedules the approved price, publishes it to downstream systems and collects acknowledgments; operations resolves failed updates; and the completed, verified change is recorded in the audit history. Approved is not live: a click on Approve, an update sent and an unverified acknowledgment do not prove the price is correct in stores. Decided by authorized people: price changes outside guardrails, policy exceptions, emergency corrections and manual overrides. A price change is complete only when the price is live and verified in every intended system.';

const ROLLOUT_ALT =
  'Hypothetical rollout status for one approved price change, SKU 448120 at $139.99 effective Monday 6:00 a.m.: the ERP price list is updated and read back; the POS is live and verified in 28 of 32 stores, with 4 stores not acknowledged and an exception open; the ecommerce product page update was accepted but the read-back still shows $129.99, so it is not verified; shelf label files are sent to 32 stores with print confirmed in 30. Overall status: partially deployed, not complete. Sent is not live, acknowledged is not verified, and the change closes only when every target is verified.';

const page = {
  slug: 'blog/retail-price-change-approval-automation',
  contentDir: 'content/seo-content/blog-retail-price-change-approval-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'How a retail price change approval workflow works', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'rollout.webp', heading: 'How to synchronize approved prices across POS, ERP and ecommerce', w: W, h: rollout.h, svg: rollout.svg, alt: ROLLOUT_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Retail Price Change Approval Automation, a ClickMasters guide: request, approve, verify.' },
  ],
};

export default page;
