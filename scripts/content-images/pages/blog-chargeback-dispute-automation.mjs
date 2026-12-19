// scripts/content-images/pages/blog-chargeback-dispute-automation.mjs
// Diagram for /blog/chargeback-dispute-automation (content/blog/chargeback-dispute-automation.ts).
// 1280px canvas for the article column. Twelve steps from a dispute notification to a tracked outcome on the left, each
// tagged with who does it (rules, AI with rules, a person, or the workflow). Exceptions branch to the right into one queue
// that returns to human review. No statistics, fees, vendor claims or company claims.
// Keep the `height` in the article file in sync (1920 * h / 1280).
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
  ai: ['AI + rules', C.secondary],
  person: ['Person', C.okSoft],
  flow: ['Workflow', C.paper],
};

const workflow = compose(
  {
    kicker: 'Chargeback dispute automation',
    title: 'From a dispute notice to a reviewed response.',
    subtitle: 'The system tracks deadlines and gathers evidence. People decide whether to contest.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Dispute notice arrives', 'Webhook or email from the processor', 'flow'],
      ['Record the deadline', 'Processor due time, internal cutoff', 'rules'],
      ['Check stage and status', 'Inquiry, chargeback, refund issued?', 'rules'],
      ['Pull order evidence', 'Order, payment, shipping, delivery', 'rules'],
      ['Pull the conversation', 'Tickets, emails, chat, policy shown', 'flow'],
      ['Summarize the case', 'Claim and messages, with sources', 'ai'],
      ['Map reason to evidence', 'Checklist for the dispute reason', 'rules'],
      ['Recommend accept or contest', 'Evidence found, amount, stage', 'rules'],
      ['Draft the response', 'Every statement cites an attachment', 'ai'],
      ['Review and decide', 'Accept, contest or refund', 'person'],
      ['Submit before the cutoff', 'Approved package, sent once', 'flow'],
      ['Track the outcome', 'Result, reason and lessons', 'rules'],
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
    // Exceptions: from "Recommend accept or contest" (row 8) to a stack of exception types, a queue, then back to "Review and decide" (row 10).
    const exTop = rows[4].top;
    const exH = 62;
    const exGap = 10;
    const kinds = ['Deadline too close', 'Refund already issued', 'Evidence missing', 'Unclear reason', 'High amount', 'Looks like real fraud'];
    svg += text(EX, exTop - 16, 'Exceptions', { size: 22, weight: 700, fill: C.brand });
    let ey = exTop;
    kinds.forEach((k) => {
      svg += rect(EX, ey, EW, exH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 22, ey + exH / 2 + 7, k, { size: 20, weight: 700 });
      ey += exH + exGap;
    });
    const qTop = ey + 8;
    const qH = 92;
    svg += rect(EX, qTop, EW, qH, { fill: C.secondary, stroke: 'none', r: 14 });
    svg += text(EX + 22, qTop + 38, 'Review queue', { size: 22, weight: 700 });
    svg += text(EX + 22, qTop + 68, 'Owner, evidence, deadline', { size: 18 });
    // Recommend (row 8) -> exception stack
    svg += arrow(PAD + MW + 4, rows[7].mid, EX - 6, rows[7].mid, { stroke: C.brand });
    // stack -> queue
    svg += arrow(EX + EW / 2, ey - exGap + 2, EX + EW / 2, qTop - 2, { stroke: C.brand });
    // queue -> Review and decide (row 10). One path, one arrowhead (lib path() always adds marker-end).
    const qBottom = qTop + qH;
    const backY = rows[9].mid;
    svg += path(`M ${EX + EW / 2} ${qBottom + 2} L ${EX + EW / 2} ${backY} L ${PAD + MW + 6} ${backY}`, { stroke: C.brand });
    y += 40;
    svg += box(PAD, y, IW, 170, 'No response goes out unchecked.', 'The system prepares the case and the draft. A named person checks every statement against its evidence and decides whether to accept, contest or refund.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Chargeback Dispute Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Track every deadline, gather the right evidence, and keep the decision to contest with people.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Gather', C.secondary],
      ['Draft', C.brandSoft],
      ['Decide', C.okSoft],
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
  'The chargeback dispute automation workflow in twelve steps: the workflow receives the dispute notice from the payment processor by webhook or email; rules record the processor deadline and an earlier internal cutoff, check the dispute stage and whether a refund was already issued, and pull order, payment, shipping and delivery evidence; the workflow collects the customer conversation and the policy the customer saw; AI with rules summarizes the claim and messages with their sources; rules map the dispute reason to an evidence checklist and recommend accepting or contesting; AI with rules drafts a response in which every statement cites an attachment; a person reviews it and decides to accept, contest or refund; the workflow submits the approved package once, before the cutoff; rules track the outcome. Exceptions (deadline too close, refund already issued, evidence missing, unclear reason, high amount, looks like real fraud) go to a review queue with an owner, evidence and a deadline, then back to human review. No response goes out unchecked.';

const page = {
  slug: 'blog/chargeback-dispute-automation',
  contentDir: 'content/seo-content/blog-chargeback-dispute-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The chargeback dispute workflow, step by step', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Chargeback Dispute Automation, a Clickmasters guide: gather, draft, decide.' },
  ],
};

export default page;
