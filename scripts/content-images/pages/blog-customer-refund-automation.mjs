// scripts/content-images/pages/blog-customer-refund-automation.mjs
// Diagram for the customer refund automation blog post (content/blog/customer-refund-automation.ts).
// 1280px canvas for the article column. Eight refund stages on the left, each tagged with who does it. On the right,
// the checks before any money moves and the cases that stop for a person.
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
  channel: ['Any channel', C.paper],
  integration: ['Integration', C.paper],
  ai: ['AI drafts', C.brandSoft],
  rules: ['Rules', C.paper],
  person: ['Person', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Customer refund automation',
    title: 'Refund once, confirm, then tell',
    subtitle: 'Rules decide routine refunds. People approve exceptions. The provider confirms.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Capture and match', 'Order, payment, reason, evidence', 'channel'],
      ['Check the ledger', 'Already refunded, disputed, open', 'rules'],
      ['Eligibility and amount', 'Policy rules, line, tax, method', 'rules'],
      ['Authority limits', 'Auto under limit, else approver', 'person'],
      ['Check disputes', 'No refund on a disputed payment', 'rules'],
      ['Issue once', 'In the system that owns the order', 'integration'],
      ['Confirm status', 'Pending, succeeded or failed', 'integration'],
      ['Notify and sync', 'Customer, help desk, accounting', 'integration'],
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
    const kept = ['Order and payment matched', 'Refundable balance', 'No open dispute', 'Refund ID for retries'];
    svg += text(EX, kTop - 16, 'Before money moves', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    kept.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[3].top + 40;
    const stops = ['Over the authority limit', 'Outside written policy', 'Low AI confidence', 'Risk or repeat claims'];
    svg += text(EX, oTop - 16, 'Stops for a person', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    stops.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[3].mid, EX - 6, rows[3].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 200, 'Issued is not completed.', 'Tell the customer a refund is complete only after the payment provider confirms it. Failed refunds go to a named owner, and AI never approves a refund on its own.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 200;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Customer Refund Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From refund request to confirmed refund, with one ledger and clear limits.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Match', C.secondary],
      ['Approve', C.brandSoft],
      ['Confirm', C.okSoft],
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
  'Customer refund workflow in eight stages: a request from any channel is captured and matched to the order, payment, reason and evidence; rules check the refund ledger for amounts already refunded, disputed or open; rules decide eligibility and the amount, including line, tax and method; authority limits approve routine refunds automatically and send others to an approver; rules check for disputes so a disputed payment is not refunded; integration issues the refund once in the system that owns the order; integration confirms the status as pending, succeeded or failed; and integration notifies the customer and syncs the help desk and accounting. Before money moves: order and payment matched, refundable balance, no open dispute, and a refund ID for retries. Stops for a person: over the authority limit, outside written policy, low AI confidence, and risk or repeat claims. Issued is not completed.';

const page = {
  slug: 'blog/customer-refund-automation',
  contentDir: 'content/seo-content/blog-customer-refund-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Customer refund workflow from request to confirmed refund', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Customer Refund Automation, a Clickmasters guide: match, approve, confirm.' },
  ],
};

export default page;
