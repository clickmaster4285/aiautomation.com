// scripts/content-images/pages/blog-purchase-requisition-approval-workflow.mjs
// Diagrams for /blog/purchase-requisition-approval-workflow (content/blog/purchase-requisition-approval-workflow.ts).
// 1280px canvas for the article column. No statistics, no thresholds, no vendor names, no company claims. Keep the
// `height` value in the article file in sync (1920 * h / 1280; generate.mjs prints the files).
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

// Text block centred vertically in a row of height h starting at top.
function midText(x, top, h, str, maxW, opts) {
  const probe = textBlock(x, 0, str, maxW, opts);
  const first = top + (h - probe.height) / 2 + opts.size * 0.95;
  return textBlock(x, first, str, maxW, opts).svg;
}

// 1. The requisition approval flow: main path on the left, the exit paths on the right --------------
const flow = compose(
  {
    kicker: 'Purchase requisition approval workflow',
    title: 'From request to purchase order, with every exit path.',
    subtitle: 'The main path runs down the left. Each step has a defined way out on the right.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Request submitted', 'One intake form: purpose, item, cost, date, cost center, supplier, quote', 'Request sent by email or chat', 'Redirect to the form; nothing is approved outside it'],
      ['Required fields checked', 'Rules check that every mandatory field is complete and valid', 'Something missing or invalid', 'Returned to the requester with the reason'],
      ['Policy and budget checked', 'Budget available, supplier status, category rules, possible duplicate', 'Over budget, new supplier or duplicate', 'Flagged, and the extra approver is added'],
      ['Route chosen from the matrix', 'Approvers set by value, cost center, category and risk; never the requester', 'Approver absent', 'Delegate or backup named in advance'],
      ['Approver decides', 'Approve, reject or return for information, with a reason', 'No answer by the deadline', 'Reminder, then escalation to the next level'],
      ['Handed off for the purchase order', 'Only fully approved requests reach the buyer or ERP', 'Rejected', 'Closed with the reason; requester told'],
    ];
    const leftW = 560;
    const gap = 30;
    const rightW = IW - leftW - gap;
    const rowH = 132;
    const rowGap = 40;
    const xR = PAD + leftW + gap;
    svg += text(PAD, top + 22, 'MAIN PATH', { size: 19, weight: 700, fill: C.ok });
    svg += text(xR, top + 22, 'WHEN THIS HAPPENS', { size: 19, weight: 700, fill: C.brand });
    let y = top + 44;
    steps.forEach(([title, detail, when, then], i) => {
      svg += rect(PAD, y, leftW, rowH, { fill: C.okSoft, stroke: 'none', r: 14 });
      svg += numCircle(PAD + 40, y + 44, i + 1, { r: 22 });
      svg += text(PAD + 78, y + 52, title, { size: 25, weight: 700 });
      svg += textBlock(PAD + 78, y + 86, detail, leftW - 100, { size: 20, fill: C.muted }).svg;
      // dashed connector to the exit card
      svg += `<line x1="${PAD + leftW}" y1="${y + rowH / 2}" x2="${xR}" y2="${y + rowH / 2}" stroke="${C.brand}" stroke-width="3" stroke-dasharray="6 6"/>`;
      svg += rect(xR, y, rightW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += textBlock(xR + 24, y + 42, when, rightW - 48, { size: 21, weight: 700, fill: C.brand }).svg;
      svg += midText(xR + 24, y + 56, rowH - 64, then, rightW - 48, { size: 20, fill: C.ink });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + leftW / 2, y + 4, PAD + leftW / 2, y + rowGap - 6);
        y += rowGap;
      }
    });
    y += 34;
    svg += box(PAD, y, IW, 132, 'Every decision is kept with the request.', 'Who asked, who approved or returned it, when, under which rule, and what changed.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 132;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Purchase Requisition Approval Workflow', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Rules, routing and visibility before a purchase order is issued.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Request', C.secondary],
      ['Check and route', C.okSoft],
      ['Approve, then PO', C.brandSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 120, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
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

const page = {
  slug: 'blog/purchase-requisition-approval-workflow',
  contentDir: 'content/seo-content/blog-purchase-requisition-approval-workflow-seo',
  images: [
    { file: 'approval-flow.webp', heading: 'What is a purchase requisition approval workflow?', w: W, h: flow.h, svg: flow.svg,
      alt: 'Purchase requisition approval flow: six steps from a submitted request to a purchase order hand-off, each with its exit path, such as returning incomplete requests, adding approvers for budget or supplier risk, backup approvers, escalation of overdue requests and closing rejected ones.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Purchase Requisition Approval Workflow, a Clickmasters guide: request, check and route, approve then purchase order.' },
  ],
};

export default page;
