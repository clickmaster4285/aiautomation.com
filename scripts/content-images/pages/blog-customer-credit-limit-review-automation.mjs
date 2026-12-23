// scripts/content-images/pages/blog-customer-credit-limit-review-automation.mjs
// Diagrams for the customer credit limit review post (content/blog/customer-credit-limit-review-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: the review in fifteen stages, each tagged with who does it; on the right, what is never a credit
//    decision on its own and what authorized people decide. Footer: preparing a recommendation is not approving.
// 2. exposure: the hypothetical distributor account from the article, as a waterfall from open receivables to
//    exposure, against the $250,000 limit, with the receivables-only view for contrast.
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
  analyst: ['Credit analyst', C.okSoft],
  approver: ['Approver', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Customer credit limit review',
    title: 'From risk signal to approved limit',
    subtitle: 'Rules detect and check. Integrations collect and write. Authorized people evaluate and decide.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Detect a review trigger', 'One open case per account', 'rules'],
      ['Identify the account', 'Stable ID, parent and group', 'integration'],
      ['Retrieve ERP and accounting data', 'Limit, AR, aging, orders, credits', 'integration'],
      ['Collect CRM and documents', 'Owner, request, approved records', 'integration'],
      ['Calculate exposure', 'Documented definition only', 'rules'],
      ['Summarize trends', 'Payments and aging, fixed windows', 'rules'],
      ['Flag gaps and conflicts', 'Missing, stale or disagreeing data', 'rules'],
      ['Check policy rules', 'Each rule: pass, fail, exception', 'rules'],
      ['Build the review packet', 'Or stop: cannot proceed yet', 'rules'],
      ['Evaluate the case', 'Proposes a decision with reasons', 'analyst'],
      ['Approve, reject or defer', 'Authority set by band and role', 'approver'],
      ['Record the decision', 'Reason, dates, conditions, approver', 'integration'],
      ['Update the ERP once', 'Effective date, expiry, read-back', 'integration'],
      ['Notify sales and finance', 'Customer notice where required', 'integration'],
      ['Set the next review', 'Date and watch conditions', 'rules'],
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
    const kTop = rows[2].top + 40;
    const notDecision = ['A triggered rule', 'A calculated exposure', 'A review packet', 'An AI summary'];
    svg += text(EX, kTop - 16, 'Never a credit decision', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    notDecision.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[9].top + 10;
    const people = ['Increases and reductions', 'Payment terms changes', 'Holds and releases', 'Policy exceptions'];
    svg += text(EX, oTop - 16, 'Decided by authorized people', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    people.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[10].mid, EX - 6, rows[10].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'Preparing a recommendation is not approving a credit decision.', 'Automation builds the case. A person with the right authority decides, and the decision is recorded.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const exposure = compose(
  {
    kicker: 'Hypothetical example',
    title: 'One account, two answers',
    subtitle: 'A distributor customer with a $250,000 approved limit. Exposure depends on what you count.',
  },
  (top) => {
    let svg = '';
    const LABW = 330;
    const CX = PAD + LABW;
    const CW = IW - LABW - 150;
    const MAX = 280000;
    const sx = (v) => CX + (v / MAX) * CW;
    const bh = 64;
    const gap = 26;
    let y = top + 30;
    const fmt = (v) => (v < 0 ? '−$' : '$') + Math.abs(v).toLocaleString('en-US');
    const bars = [
      ['Open receivables', 0, 182400, C.secondary, '$182,400'],
      ['Unapplied cash', 170400, 182400, C.okSoft, '−$12,000'],
      ['Shipped, not invoiced', 170400, 189000, C.brandSoft, '+$18,600'],
      ['Open orders', 189000, 253000, C.brandSoft, '+$64,000'],
      ['Exposure', 0, 253000, C.brand, '$253,000'],
    ];
    const chartTop = y;
    bars.forEach(([label, a, b, fill, val], i) => {
      svg += text(PAD, y + bh / 2 + 8, label, { size: 22, weight: 700 });
      const strong = i === bars.length - 1;
      svg += rect(sx(a), y, sx(b) - sx(a), bh, { fill, stroke: strong ? 'none' : C.border, r: 8 });
      svg += text(sx(b) + 14, y + bh / 2 + 8, val, { size: 21, weight: 700, fill: strong ? C.brand : C.ink });
      y += bh + gap;
    });
    const lx = sx(250000);
    svg += `<line x1="${lx}" y1="${chartTop - 24}" x2="${lx}" y2="${y - gap + 10}" stroke="${C.ink}" stroke-width="3" stroke-dasharray="10 8"/>`;
    svg += text(lx, chartTop - 34, 'Approved limit $250,000', { size: 18, weight: 700, anchor: 'middle' });
    y += 20;
    const half = (IW - 30) / 2;
    svg += box(PAD, y, half, 190, 'Receivables only', `${fmt(250000 - 182400)} appears available. The account looks safe.`, { fill: C.paper, stroke: C.border, titleSize: 24, subSize: 20 });
    svg += box(PAD + half + 30, y, half, 190, 'Documented definition', `${fmt(250000 - 253000)} available. A new $20,000 order goes to credit hold.`, { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 24, subSize: 20 });
    y += 190 + 30;
    svg += box(PAD, y, IW, 150, 'The definition is a policy choice, not a universal formula.', 'Write it down, give it an owner in finance and use it everywhere. The $6,500 disputed invoice stays in, on its own line.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 23, subSize: 20 });
    y += 150;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Customer Credit Limit Review Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From risk signal to approved limit: triggers, exposure, review packets, approval and dated ERP updates.', 1060, { size: 26, fill: C.muted });
    const y = 470;
    const items = [
      ['Detect', C.secondary],
      ['Prepare', C.brandSoft],
      ['Approve', C.okSoft],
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
  'Customer credit limit review workflow in fifteen stages: rules detect a review trigger; integration identifies the correct customer account by stable ID and retrieves ERP and accounting data, then CRM context and approved documents; rules calculate exposure under the documented definition, summarize payment and receivables trends, flag missing, stale or conflicting data, check credit policy rules and build a review packet; a credit analyst evaluates the case and proposes a decision; an approver with the right authority approves, rejects or defers it; the decision is recorded with its reason, effective date and approver; integration writes the approved change to the ERP once; sales and finance are notified; and the next review date and monitoring conditions are set. Never a credit decision on its own: a triggered rule, a calculated exposure, a review packet or an AI summary. Decided by authorized people: limit increases and reductions, terms changes, holds and releases, and policy exceptions. Preparing a recommendation is not approving a credit decision.';

const EXPOSURE_ALT =
  'Hypothetical exposure calculation for one distributor account with a $250,000 approved limit: open receivables of $182,400, minus $12,000 of unapplied cash, plus $18,600 shipped but not invoiced, plus $64,000 of open orders, gives exposure of $253,000, which is $3,000 over the limit. Measured on open receivables alone, the same account appears to have $67,600 of available credit. A new $20,000 order would raise exposure to $273,000 and go to a credit hold for review. The exposure definition is a documented policy choice, not a universal formula.';

const page = {
  slug: 'blog/customer-credit-limit-review-automation',
  contentDir: 'content/seo-content/blog-customer-credit-limit-review-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'How an automated customer credit limit review works', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'exposure.webp', heading: 'How to calculate and monitor customer credit exposure', w: W, h: exposure.h, svg: exposure.svg, alt: EXPOSURE_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Customer Credit Limit Review Automation, a ClickMasters guide: detect, prepare, approve.' },
  ],
};

export default page;
