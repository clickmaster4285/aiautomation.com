// scripts/content-images/pages/blog-employee-expense-reimbursement-automation.mjs
// Diagram for the employee expense reimbursement automation post (content/blog/employee-expense-reimbursement-automation.ts).
// 1280px canvas for the article column. Eight claim stages on the left, each tagged with who does it. On the right,
// the conditions before approval and the cases that stop for a person. Footer: approved is not paid.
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
  rulesai: ['AI + rules', C.brandSoft],
  rules: ['Rules', C.paper],
  person: ['Person', C.okSoft],
  payment: ['Payment system', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Employee expense reimbursement automation',
    title: 'Check, approve, post, then confirm payment',
    subtitle: 'Rules check every claim. People with authority approve. The payment system says paid.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Collect claim', 'Employee, cost center, purpose, receipts', 'integration'],
      ['Extract receipts', 'Merchant, date, total, tax, currency', 'ai'],
      ['Categorize', 'Suggested category, mapped GL code', 'rulesai'],
      ['Check policy', 'Limits, deadlines, evidence, eligibility', 'rules'],
      ['Check duplicates', 'Files, receipts, claims, card charges', 'rules'],
      ['Approve', 'By amount, category, cost center', 'person'],
      ['Post and pay', 'Accounting record, authorized payment run', 'integration'],
      ['Confirm status', 'Paid only when payment confirms', 'payment'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 88;
    const gap = 16;
    const tagW = 170;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 38, t, { size: 25, weight: 700 });
      svg += text(PAD + 84, y + 69, d, { size: 18, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 21, tagW, rowH - 42, { fill, stroke: fill === C.paper ? C.border : 'none', r: 24 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 17, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    const tH = 56;
    const kTop = rows[0].top + 40;
    const kept = ['Required fields present', 'Receipts match the lines', 'Policy result recorded', 'No open duplicate hold'];
    svg += text(EX, kTop - 16, 'Before approval', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    kept.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[4].top + 40;
    const stops = ['Low extraction confidence', 'Policy exception', 'Possible duplicate', 'Over approver’s limit'];
    svg += text(EX, oTop - 16, 'Stops for a person', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    stops.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[5].mid, EX - 6, rows[5].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'Approved is not paid.', 'Approval makes a claim payable. A person with payment authority releases the payment, and the employee hears “paid” only after the payment or payroll system confirms it.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Employee Expense Reimbursement Automation', 1060, { size: 54, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Check each claim, route it to the right approver, and confirm payment before saying paid.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Check', C.secondary],
      ['Approve', C.brandSoft],
      ['Confirm paid', C.okSoft],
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
  'Employee expense reimbursement workflow in eight stages: a form and integration capture the claim with the employee, cost center, purpose and receipts and refuse incomplete submissions; OCR and AI extract the merchant, date, total, tax and currency from each receipt; AI suggests a category and rules map it to a general ledger code; rules check the claim against limits, deadlines, required evidence and non-reimbursable items; rules hold possible duplicates, including charges already paid on a company card; rules route the claim to approvers by amount, category and cost center and a person approves, rejects or asks for evidence; integration posts the approved claim to accounting and hands it to the payment or payroll run; and the employee is told paid only after the payment system confirms it. Before approval: required fields present, receipts match the lines, policy result recorded, and no open duplicate hold. Stops for a person: low extraction confidence, a policy exception, a possible duplicate, and an amount over the approver’s limit. Approved is not paid.';

const page = {
  slug: 'blog/employee-expense-reimbursement-automation',
  contentDir: 'content/seo-content/blog-employee-expense-reimbursement-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Employee expense reimbursement workflow from claim to confirmed payment', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Employee Expense Reimbursement Automation, a Clickmasters guide: check, approve, confirm paid.' },
  ],
};

export default page;
