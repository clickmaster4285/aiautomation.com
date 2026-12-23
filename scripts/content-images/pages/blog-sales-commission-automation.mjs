// scripts/content-images/pages/blog-sales-commission-automation.mjs
// Diagrams for the sales commission automation post (content/blog/sales-commission-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: the commission lifecycle in fifteen stages, each tagged with who does it; on the right, what is never
//    authorization to pay on its own and what authorized people decide. Footer: a calculation is not a verified payout.
// 2. trace: one hypothetical payout line traced back through payroll batch, approvals, reconciliation, split, rule,
//    plan version, earning trigger and source transaction.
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
  comp: ['Comp owner', C.secondary],
  rules: ['Rules', C.paper],
  integration: ['Integration', C.paper],
  reviewer: ['Reviewer', C.okSoft],
  finance: ['Finance', C.okSoft],
  payroll: ['Payroll', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Sales commission automation',
    title: 'From closed deal to verified payout',
    subtitle: 'Rules calculate and check. Integrations move records. Authorized people review, approve and pay.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Maintain approved plans', 'Versioned rules with effective dates', 'comp'],
      ['Assign plans to sellers', 'Employee ID, role, territory, dates', 'comp'],
      ['Capture closed deals', 'Stable CRM IDs, not names', 'integration'],
      ['Verify the earning trigger', 'Signed, invoiced, paid: per plan', 'integration'],
      ['Validate eligibility', 'Failures go to an exception queue', 'rules'],
      ['Calculate', 'Rates, tiers, quotas, accelerators', 'rules'],
      ['Apply splits and overrides', 'Total reconciles to the allocation', 'rules'],
      ['Process reversals', 'Refunds, credits, cancellations', 'rules'],
      ['Reconcile to source', 'Both directions, every line', 'rules'],
      ['Issue draft statements', 'Line by line, with references', 'rules'],
      ['Resolve disputes', 'Reason, evidence, decision', 'reviewer'],
      ['Approve the payout', 'Locked, approved version', 'finance'],
      ['Hand off to payroll', 'Once only, with a batch reference', 'integration'],
      ['Confirm payment', 'Status back from payroll', 'payroll'],
      ['Keep the audit trail', 'Reproducible from plan and data', 'integration'],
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
    const kTop = rows[2].top + 40;
    const notPay = ['A closed-won deal', 'A calculated amount', 'A draft statement', 'An AI explanation'];
    svg += text(EX, kTop - 16, 'Never authorization to pay', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    notPay.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[10].top + 10;
    const people = ['Plan changes', 'Disputed adjustments', 'Payout approval', 'Wage deductions'];
    svg += text(EX, oTop - 16, 'Decided by authorized people', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    people.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[11].mid, EX - 6, rows[11].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'A commission calculation is not a verified payout.', 'Each amount must trace to an eligible transaction, the right plan version and the required approvals.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const trace = compose(
  {
    kicker: 'Traceability',
    title: 'Tracing one payout line back to its source',
    subtitle: 'Hypothetical example. Each record points to the one below it by a stable ID.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const items = [
      ['Payment confirmed', 'Payroll status: paid in batch PR-0207', 'Payroll'],
      ['Payroll handoff', 'Batch PR-0207, sent once, retry-safe key', 'Integration'],
      ['Payout approved', 'Ledger version 3, locked; finance approver', 'Finance'],
      ['Reconciled', 'Deal, invoice and payment all matched', 'Rules'],
      ['Split applied', '60% primary, 40% secondary: totals 100%', 'Rules'],
      ['Rule applied', 'Flat 5% of paid invoice amount', 'Rules'],
      ['Plan version', 'Plan AE-STD v2, effective Jan 1', 'Comp owner'],
      ['Earning trigger met', 'Invoice INV-7731 paid in full', 'Integration'],
      ['Source transaction', 'Opportunity OPP-2041, closed-won', 'CRM'],
    ];
    const bh = 88;
    const gap = 16;
    items.forEach(([t, d, who], i) => {
      const first = i === 0;
      const human = /Finance|Payroll|Comp/.test(who);
      svg += rect(PAD, y, IW, bh, { fill: first ? C.okSoft : C.paper, stroke: first ? C.okSoft : C.border, r: 14 });
      svg += numCircle(PAD + 42, y + bh / 2, items.length - i, { r: 22 });
      svg += text(PAD + 86, y + 38, t, { size: 24, weight: 700 });
      svg += text(PAD + 86, y + 69, d, { size: 18, fill: C.muted });
      svg += rect(PAD + IW - 240, y + 22, 215, bh - 44, { fill: human ? C.okSoft : C.secondary, stroke: first ? C.paper : 'none', r: 22 });
      svg += text(PAD + IW - 132, y + bh / 2 + 7, who, { size: 17, weight: 700, anchor: 'middle' });
      y += bh;
      if (i < items.length - 1) {
        svg += arrow(PAD + 42, y + gap - 2, PAD + 42, y + 2);
        y += gap;
      }
    });
    y += 40;
    svg += box(PAD, y, IW, 170, 'Same plan version + same source data = same amount.', 'If a past payout cannot be recalculated from the records that applied at the time, the trail is broken.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Sales Commission Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From closed deal to verified payout: plans, calculation, reconciliation, disputes, approval and payroll.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Calculate', C.secondary],
      ['Reconcile', C.brandSoft],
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
  'Sales commission automation workflow in fifteen stages: the compensation owner maintains approved, versioned plans with effective dates and assigns plans to sellers by employee ID, role, territory and dates; integration captures closed deals by stable CRM IDs and verifies the earning trigger the plan requires, such as a signed contract, an invoice or a payment; rules validate eligibility and send failures to an exception queue, calculate rates, tiers, quotas and accelerators, apply splits and overrides so the total reconciles to the allocation, process refunds, credits and cancellations as reversals, reconcile every line to source records in both directions and issue line-by-line draft statements; a reviewer resolves disputes with a reason, evidence and decision; finance approves a locked payout version; integration hands it to payroll once with a batch reference; payroll confirms payment; and integration keeps an audit trail that can reproduce each payout. Never authorization to pay on its own: a closed-won deal, a calculated amount, a draft statement or an AI explanation. Decided by authorized people: plan changes, disputed adjustments, payout approval and wage deductions. A commission calculation is not a verified payout.';

const TRACE_ALT =
  'Tracing one hypothetical payout line back to its source: payment confirmed by payroll in batch PR-0207; the payroll handoff sent once with a retry-safe key; the payout approved by finance as locked ledger version 3; reconciliation showing the deal, invoice and payment matched; a 60 and 40 percent split totaling 100 percent; the rule applied, a flat 5 percent of the paid invoice amount; plan AE-STD version 2, effective January 1; the earning trigger met when invoice INV-7731 was paid in full; and the source transaction, opportunity OPP-2041, closed-won in the CRM. The same plan version and the same source data must give the same amount.';

const page = {
  slug: 'blog/sales-commission-automation',
  contentDir: 'content/seo-content/blog-sales-commission-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Sales commission workflow from closed deal to verified payout', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'trace.webp', heading: 'Tracing one payout line back to its source', w: W, h: trace.h, svg: trace.svg, alt: TRACE_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Sales Commission Automation, a Clickmasters guide: calculate, reconcile, approve.' },
  ],
};

export default page;
