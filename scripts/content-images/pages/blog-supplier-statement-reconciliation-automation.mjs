// scripts/content-images/pages/blog-supplier-statement-reconciliation-automation.mjs
// Diagram for /blog/supplier-statement-reconciliation-automation (content/blog/supplier-statement-reconciliation-automation.ts).
// 1280px canvas for the article column. Twelve steps from a received supplier statement to a signed-off reconciliation
// on the left, each tagged with who does it (rules, AI with rules, a person, or the workflow). Differences branch to
// the right into one queue that returns to human review. No statistics, vendor names, prices or company claims.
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
    kicker: 'Supplier statement reconciliation automation',
    title: 'From a supplier statement to an explained balance.',
    subtitle: 'The system reads, matches and classifies. People query the supplier and sign off.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Receive the statement', 'Mailbox, portal or a request you send', 'flow'],
      ['Classify the document', 'A statement, not a new invoice', 'ai'],
      ['Identify supplier and entity', 'Against the vendor master', 'rules'],
      ['Extract statement lines', 'References, dates, amounts, balance', 'ai'],
      ['Pull your ledger', 'Open and recently paid items, same date', 'rules'],
      ['Normalize', 'References, dates, signs, currency', 'rules'],
      ['Match lines', 'Exact, then normalized references', 'rules'],
      ['Suggest the rest', 'Likely pairs, marked for review', 'ai'],
      ['Classify differences', 'Timing, missing, credit, amount', 'rules'],
      ['Review differences', 'Evidence checked, owner assigned', 'person'],
      ['Query the supplier', 'AI drafts, a person sends', 'person'],
      ['Sign off and file', 'Explained balance and evidence kept', 'person'],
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
    // Differences: from "Classify differences" (row 9) to a stack of difference types, a queue, then back to "Review" (row 10).
    const exTop = rows[4].top;
    const exH = 62;
    const exGap = 10;
    const kinds = ['Invoice not in ledger', 'Credit not recorded', 'Amount differs', 'Possible duplicate', 'Old or disputed item', 'New bank details'];
    svg += text(EX, exTop - 16, 'Differences', { size: 22, weight: 700, fill: C.brand });
    let ey = exTop;
    kinds.forEach((k) => {
      svg += rect(EX, ey, EW, exH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 22, ey + exH / 2 + 7, k, { size: 20, weight: 700 });
      ey += exH + exGap;
    });
    const qTop = ey + 8;
    const qH = 92;
    svg += rect(EX, qTop, EW, qH, { fill: C.secondary, stroke: 'none', r: 14 });
    svg += text(EX + 22, qTop + 38, 'Reconciliation queue', { size: 22, weight: 700 });
    svg += text(EX + 22, qTop + 68, 'Owner, evidence, deadline', { size: 18 });
    // Classify differences (row 9) -> difference stack
    svg += arrow(PAD + MW + 4, rows[8].mid, EX - 6, rows[8].mid, { stroke: C.brand });
    // stack -> queue
    svg += arrow(EX + EW / 2, ey - exGap + 2, EX + EW / 2, qTop - 2, { stroke: C.brand });
    // queue -> Review differences (row 10). One path, one arrowhead (lib path() always adds marker-end).
    const qBottom = qTop + qH;
    const backY = rows[9].mid;
    svg += path(`M ${EX + EW / 2} ${qBottom + 2} L ${EX + EW / 2} ${backY} L ${PAD + MW + 6} ${backY}`, { stroke: C.brand });
    y += 40;
    svg += box(PAD, y, IW, 170, 'A statement is never paid.', 'Statement lines start questions, not payments. A missing invoice goes through normal intake and matching, and new bank details go to verification by a known contact.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Supplier Statement Reconciliation Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Match supplier statements to your ledger, explain every difference, and pay only approved invoices.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Match', C.secondary],
      ['Explain', C.brandSoft],
      ['Sign off', C.okSoft],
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
  'The supplier statement reconciliation workflow in twelve steps: the workflow receives the statement from a mailbox, a portal or a request you send; AI with rules classifies it as a statement rather than a new invoice; rules identify the supplier and legal entity against the vendor master; AI with rules extracts the statement lines and closing balance; rules pull the open and recently paid ledger items as of the same date, normalize references, dates, signs and currency, and match lines on exact and then normalized references; AI with rules suggests likely pairs for the rest, marked for review; rules classify each difference; a person reviews the differences, queries the supplier with an AI-drafted message, and signs off the reconciliation with its evidence. Differences (invoice not in ledger, credit not recorded, amount differs, possible duplicate, old or disputed item, new bank details) go to a reconciliation queue with an owner, evidence and a deadline, then back to human review. A statement is never paid: missing invoices go through normal intake and matching, and new bank details go to verification by a known contact.';

const page = {
  slug: 'blog/supplier-statement-reconciliation-automation',
  contentDir: 'content/seo-content/blog-supplier-statement-reconciliation-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Supplier statement reconciliation, step by step', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Supplier Statement Reconciliation Automation, a Clickmasters guide: match, explain, sign off.' },
  ],
};

export default page;
