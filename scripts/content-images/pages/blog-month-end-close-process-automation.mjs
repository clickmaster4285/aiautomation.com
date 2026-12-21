// scripts/content-images/pages/blog-month-end-close-process-automation.mjs
// Diagram for the month-end close process automation blog post (content/blog/<slug>.ts).
// 1280px canvas for the article column. Nine stages of one month-end close on the left, each tagged with who does it
// (system, rules, AI, preparer, approver or controller). On the right, the gates that must be met before sign-off, and
// the exception queue that feeds back into the stages. No statistics, vendor or company claims. Keep the `height` in the
// article file in sync (1920 * h / 1280).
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
  ai: ['AI drafts', C.brandSoft],
  preparer: ['Preparer', C.secondary],
  approver: ['Approver', C.okSoft],
  controller: ['Controller', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Month-end close process automation',
    title: 'Automation prepares the close. People approve it.',
    subtitle: 'Each stage hands over to the next only when its checks pass.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Collect the period’s data', 'Bank, sub-ledgers, payroll, billing', 'system'],
      ['Validate and categorize', 'Accounts, dates, required fields', 'rules'],
      ['Reconcile accounts', 'Match, list differences, attach evidence', 'rules'],
      ['Prepare journal entries', 'Accruals, reversals, recurring', 'preparer'],
      ['Gather supporting documents', 'Find what is missing and ask', 'ai'],
      ['Review and approve', 'Approver is not the preparer', 'approver'],
      ['Resolve exceptions', 'Owner, reason, due date', 'preparer'],
      ['Prepare the reports', 'From the trial balance; draft notes', 'ai'],
      ['Sign off and lock', 'Close the period to changes', 'controller'],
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
    // Exception queue (right, top): fed by reconcile (row 3), feeds resolve (row 7).
    const qTop = rows[1].top;
    const qH = 62;
    const qGap = 10;
    const kinds = ['Unmatched transaction', 'Missing support', 'Variance over threshold', 'Late or blocked task'];
    svg += text(EX, qTop - 16, 'Exception queue', { size: 22, weight: 700, fill: C.brand });
    let qy = qTop;
    kinds.forEach((k) => {
      svg += rect(EX, qy, EW, qH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 22, qy + qH / 2 + 7, k, { size: 20, weight: 700 });
      qy += qH + qGap;
    });
    // reconcile (row 3) -> queue
    svg += arrow(PAD + MW + 4, rows[2].mid, EX - 6, rows[2].mid, { stroke: C.brand });
    // queue -> resolve exceptions (row 7), routed down the gutter. One path, one arrowhead.
    const gx = PAD + MW + 35;
    const qBottom = qy - qGap;
    const lastMid = qBottom - qH / 2;
    svg += path(`M ${EX - 4} ${lastMid} L ${gx} ${lastMid} L ${gx} ${rows[6].mid} L ${PAD + MW + 6} ${rows[6].mid}`, { stroke: C.brand });
    void qBottom;
    // Gates before sign-off (right, bottom), feeding sign off (row 9).
    const gTop = rows[7].top + 20;
    const gH = 48;
    const gates = ['Accounts reconciled', 'Journals approved', 'Exceptions closed', 'Reports tie to the TB'];
    svg += text(EX, gTop - 16, 'Gates before sign-off', { size: 22, weight: 700, fill: C.ok });
    let gy = gTop;
    gates.forEach((g) => {
      svg += rect(EX, gy, EW, gH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 22, gy + gH / 2 + 7, g, { size: 19, weight: 700 });
      gy += gH + 6;
    });
    svg += arrow(EX - 6, rows[8].mid, PAD + MW + 6, rows[8].mid, { stroke: C.ok });
    y = Math.max(y, gy) + 40;
    svg += box(PAD, y, IW, 200, 'The close moves forward only when each gate is met.', 'Rules match, check and route. AI reads documents and drafts notes. Preparers fix exceptions, a different person approves each journal, and the controller signs off before the period is locked.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 200;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Month-End Close Process Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Reconciliations, approvals, exceptions and reporting in one coordinated close.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Reconcile', C.secondary],
      ['Approve', C.brandSoft],
      ['Report', C.okSoft],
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
  'Month-end close process automation in nine stages: the system collects the period’s data from bank feeds, sub-ledgers, payroll and billing; rules validate and categorize transactions, checking accounts, dates and required fields; rules reconcile accounts, matching transactions, listing differences and attaching evidence; a preparer prepares journal entries for accruals, reversals and recurring items; AI gathers supporting documents, finding what is missing and asking for it; an approver who is not the preparer reviews and approves; a preparer resolves exceptions, each with an owner, reason and due date; AI drafts notes for reports prepared from the trial balance; the controller signs off and locks the period to changes. Unmatched transactions, missing support, variances over threshold and late or blocked tasks go from reconciliation to an exception queue, which feeds the resolve exceptions stage. Four gates must be met before sign-off: accounts reconciled, journals approved, exceptions closed and reports tie to the trial balance. The close moves forward only when each gate is met.';

const page = {
  slug: 'blog/month-end-close-process-automation',
  contentDir: 'content/seo-content/blog-month-end-close-process-automation-seo',
  images: [
    { file: 'lifecycle.webp', heading: 'The month-end close, stage by stage', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Month-End Close Process Automation, a Clickmasters guide: reconcile, approve, report.' },
  ],
};

export default page;
