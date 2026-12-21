// scripts/content-images/pages/blog-quote-approval-workflow.mjs
// Diagram for the seller-side quote approval blog post (content/blog/<slug>.ts).
// 1280px canvas for the article column. Ten stages of one customer quote from creation to the order handoff on the
// left, each tagged with who does it (rules, the workflow, an approver or the customer). Quotes that cannot be released
// branch to the right into a revision path that returns to the pricing stage as a new version. No statistics, vendor or
// company claims. Keep the `height` in the article file in sync (1920 * h / 1280).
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
  rules: ['Rules', C.paper],
  person: ['Approver', C.okSoft],
  rep: ['Rep', C.secondary],
  customer: ['Customer', C.secondary],
  flow: ['Workflow', C.paper],
};

const workflow = compose(
  {
    kicker: 'Seller-side quote approval',
    title: 'Approve the exact quote the customer will see.',
    subtitle: 'Rules check every quote. People decide only the exceptions.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Create the quote', 'From the deal, catalog and price list', 'rep'],
      ['Validate the quote data', 'Codes, quantities, currency, tax, expiry', 'rules'],
      ['Calculate price and margin', 'Discount %, net price, finance cost basis', 'rules'],
      ['Check the approval policy', 'Discount, margin, value, terms, legal', 'rules'],
      ['Route only the exceptions', 'One request per required approver', 'flow'],
      ['Decide with full context', 'Approve, reject or return for revision', 'person'],
      ['Lock the approved version', 'Snapshot; any change needs reapproval', 'rules'],
      ['Release to the customer', 'Only the approved version can be sent', 'flow'],
      ['Record the customer decision', 'Accepted version and timestamp', 'customer'],
      ['Hand off the order', 'CRM, contract, ERP and billing', 'flow'],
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
    // Not releasable: from "Decide with full context" (row 6) to a stack of reasons, a revision box, then back to
    // "Calculate price and margin" (row 3) as a new version.
    const exTop = rows[3].top;
    const exH = 62;
    const exGap = 10;
    const kinds = ['Returned for revision', 'Rejected: stays blocked', 'Changed after approval', 'Approval expired'];
    svg += text(EX, exTop - 16, 'Cannot be released', { size: 22, weight: 700, fill: C.brand });
    let ey = exTop;
    kinds.forEach((k) => {
      svg += rect(EX, ey, EW, exH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 22, ey + exH / 2 + 7, k, { size: 20, weight: 700 });
      ey += exH + exGap;
    });
    const qTop = ey + 8;
    const qH = 92;
    svg += rect(EX, qTop, EW, qH, { fill: C.secondary, stroke: 'none', r: 14 });
    svg += text(EX + 22, qTop + 38, 'New quote version', { size: 22, weight: 700 });
    svg += text(EX + 22, qTop + 68, 'Old version and decision kept', { size: 18 });
    // Decide (row 6) -> reason stack
    svg += arrow(PAD + MW + 4, rows[5].mid, EX - 6, rows[5].mid, { stroke: C.brand });
    // stack -> new version
    svg += arrow(EX + EW / 2, ey - exGap + 2, EX + EW / 2, qTop - 2, { stroke: C.brand });
    // new version -> Calculate price and margin (row 3), routed up the right edge. One path, one arrowhead.
    const rx = PAD + IW + 30;
    svg += path(`M ${EX + EW} ${qTop + qH / 2} L ${rx} ${qTop + qH / 2} L ${rx} ${rows[2].mid} L ${PAD + MW + 6} ${rows[2].mid}`, { stroke: C.brand });
    y += 40;
    svg += box(PAD, y, IW, 200, 'An approval belongs to one version.', 'Rules calculate, check and route. Approvers decide discounts, margin, terms and legal exceptions. If the price, terms or lines change after approval, the quote goes back for a new decision.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 200;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Quote Approval Workflow', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Control discounts and terms on customer quotes without sending every deal to a manager.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Validate', C.secondary],
      ['Route', C.brandSoft],
      ['Lock', C.okSoft],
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
  'The seller-side quote approval workflow in ten stages: the sales rep creates the quote from the deal, product catalog and price list; rules validate product codes, quantities, currency, tax and the expiry date; rules calculate the discount percentage, net price and margin on the cost basis set by finance; rules check the approval policy for discount, margin, deal value, payment terms and legal conditions; the workflow routes only the exceptions, with one request per required approver; approvers decide with full context and approve, reject or return the quote for revision; rules lock the approved version as a snapshot, so any change needs reapproval; the workflow releases only the approved version to the customer; the customer decision is recorded against the accepted version with a timestamp; the workflow hands the order off to the CRM, contract, ERP and billing. Quotes returned for revision, rejected, changed after approval or whose approval expired cannot be released; they become a new quote version, with the old version and decision kept, and return to the pricing stage. An approval belongs to one version.';

const page = {
  slug: 'blog/quote-approval-workflow',
  contentDir: 'content/seo-content/blog-quote-approval-workflow-seo',
  images: [
    { file: 'lifecycle.webp', heading: 'The quote approval workflow, stage by stage', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Quote Approval Workflow, a Clickmasters guide: validate, route, lock.' },
  ],
};

export default page;
