// scripts/content-images/pages/blog-ai-supplier-quote-comparison-automation.mjs
// Diagram for /blog/ai-supplier-quote-comparison-automation (content/blog/ai-supplier-quote-comparison-automation.ts).
// 1280px canvas for the article column. Twelve steps from an approved RFQ to the purchasing hand-off on the left, each
// tagged with who does it (rules, AI with rules, a person, or the workflow). Exceptions branch to the right into one
// queue that returns to human review. No statistics, vendor names, prices or company claims.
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
    kicker: 'Supplier quote comparison automation',
    title: 'From approved RFQ to a decision you can defend.',
    subtitle: 'The system collects, extracts and normalizes. Exceptions and the award stay with people.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Approved RFQ', 'Structured requirements, deadline', 'person'],
      ['Distribute', 'To the selected suppliers', 'flow'],
      ['Collect responses', 'Email, forms, portals, files', 'flow'],
      ['Link to RFQ', 'Right RFQ, right supplier', 'rules'],
      ['Extract fields', 'PDFs, spreadsheets, emails', 'ai'],
      ['Match lines', 'Quoted item to requested item', 'ai'],
      ['Normalize', 'Units, currency, freight, tax', 'rules'],
      ['Flag gaps', 'Missing, late, expired, deviating', 'rules'],
      ['Apply criteria', 'Mandatory first, then scores', 'rules'],
      ['Build the matrix', 'Every value linked to its source', 'flow'],
      ['Review and award', 'Exceptions resolved, decision made', 'person'],
      ['Record and hand off', 'Decision kept, PO or contract', 'flow'],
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
    // Exceptions: from "Flag gaps" (row 8) to a stack of exception types, a queue, then back to "Review and award" (row 11).
    const exTop = rows[4].top;
    const exH = 62;
    const exGap = 10;
    const kinds = ['Missing field', 'Low-confidence value', 'Spec deviation', 'Late or expired quote', 'Unit or currency doubt', 'Bank-detail change'];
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
    svg += text(EX + 22, qTop + 38, 'Exception queue', { size: 22, weight: 700 });
    svg += text(EX + 22, qTop + 68, 'Owner, evidence, deadline', { size: 18 });
    // Flag gaps -> exceptions
    svg += arrow(PAD + MW + 4, rows[7].mid, EX - 6, rows[7].mid, { stroke: C.brand });
    // stack -> queue
    svg += arrow(EX + EW / 2, ey - exGap + 2, EX + EW / 2, qTop - 2, { stroke: C.brand });
    // queue -> Review and award (row 11)
    const qBottom = qTop + qH;
    const backY = rows[10].mid;
    // One path with a single arrowhead (lib path() always adds marker-end).
    svg += path(`M ${EX + EW / 2} ${qBottom + 2} L ${EX + EW / 2} ${backY} L ${PAD + MW + 6} ${backY}`, { stroke: C.brand });
    y += 40;
    svg += box(PAD, y, IW, 170, 'No award without a person.', 'The system prepares a comparison with evidence for every value. A named buyer resolves the exceptions, awards the business and the decision is recorded.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Supplier Quote Comparison Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Collect RFQ responses, compare like with like, and keep the award decision with your buyers.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Extract', C.secondary],
      ['Normalize', C.brandSoft],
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
  'The supplier quote comparison automation workflow in twelve steps: a person approves an RFQ with structured requirements; the workflow distributes it to selected suppliers and collects responses from email, forms, portals and files; rules link each response to the right RFQ and supplier; AI with rules extracts fields and matches quoted lines to requested items; rules normalize units, currency, freight and tax, flag gaps and apply mandatory criteria before scoring; the workflow builds a comparison matrix that links every value to its source; a person resolves exceptions and awards the business; the decision is recorded and handed off for the purchase order or contract. Exceptions (missing field, low-confidence value, specification deviation, late or expired quote, unit or currency doubt, bank-detail change) go to an exception queue with an owner, evidence and a deadline, then back to human review. No award is made without a person.';

const page = {
  slug: 'blog/ai-supplier-quote-comparison-automation',
  contentDir: 'content/seo-content/blog-ai-supplier-quote-comparison-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The automated RFQ workflow, step by step', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Supplier Quote Comparison Automation, a Clickmasters guide: extract, normalize, decide.' },
  ],
};

export default page;
