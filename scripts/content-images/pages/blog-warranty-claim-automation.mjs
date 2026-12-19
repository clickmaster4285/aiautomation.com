// scripts/content-images/pages/blog-warranty-claim-automation.mjs
// Diagram for /blog/warranty-claim-automation (content/blog/warranty-claim-automation.ts).
// 1280px canvas for the article column. Thirteen stages from claim submission to closure on the left, each tagged with who
// does it (rules, AI with rules, a person, or the workflow). Claims that need a person branch to the right into one review
// queue that returns to the "review and authorize" stage. No statistics, vendor or company claims.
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
    kicker: 'Warranty claim automation',
    title: 'From claim intake to a recorded decision.',
    subtitle: 'Complete evidence, checked records and the right approver for every claim.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Receive the claim', 'Form, email, customer or dealer portal', 'flow'],
      ['Create one claim record', 'One ID per product and fault', 'rules'],
      ['Collect the evidence', 'Purchase proof, photos, diagnostics', 'flow'],
      ['Check completeness', 'Ask for the exact missing item', 'rules'],
      ['Verify product and purchase', 'Serial, order and registration lookup', 'rules'],
      ['Screen eligibility', 'Preliminary: dates, term, product', 'rules'],
      ['Classify the issue', 'Fault text and photos, with review', 'ai'],
      ['Check duplicates and anomalies', 'Flags for review, never proof', 'rules'],
      ['Review and authorize', 'Coverage and remedy decided', 'person'],
      ['Coordinate the resolution', 'Repair, replacement, part or credit', 'flow'],
      ['Claim from the supplier', 'Approved recovery, with evidence', 'person'],
      ['Update the customer or dealer', 'Approved templates only', 'ai'],
      ['Close and record', 'Outcome, cost, approver, evidence', 'rules'],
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
    // Needs a person: from "Check duplicates and anomalies" (row 8) to a stack of reasons, a review queue, then back to "Review and authorize" (row 9).
    const exTop = rows[3].top;
    const exH = 62;
    const exGap = 10;
    const kinds = ['Evidence still missing', 'Records do not match', 'Possible duplicate', 'Above approval limit', 'Coverage unclear', 'Safety concern'];
    svg += text(EX, exTop - 16, 'Needs a person', { size: 22, weight: 700, fill: C.brand });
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
    svg += text(EX + 22, qTop + 68, 'Reason, evidence, owner', { size: 18 });
    // Duplicates (row 8) -> reason stack
    svg += arrow(PAD + MW + 4, rows[7].mid, EX - 6, rows[7].mid, { stroke: C.brand });
    // stack -> queue
    svg += arrow(EX + EW / 2, ey - exGap + 2, EX + EW / 2, qTop - 2, { stroke: C.brand });
    // queue -> Review and authorize (row 9). One path, one arrowhead (lib path() always adds marker-end).
    const qBottom = qTop + qH;
    const backY = rows[8].mid;
    svg += path(`M ${EX + EW / 2} ${qBottom + 2} L ${EX + EW / 2} ${backY} L ${PAD + MW + 6} ${backY}`, { stroke: C.brand });
    y += 40;
    svg += box(PAD, y, IW, 170, 'Automation prepares. People decide coverage.', 'Rules check dates, serials, limits and duplicates. AI reads and drafts. A person approves every repair, replacement, credit, rejection and supplier claim.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Warranty Claim Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Complete every claim, check it against the right records, and let the right person decide.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Complete', C.secondary],
      ['Verify', C.brandSoft],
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
  'The warranty claim automation workflow in thirteen stages: the workflow receives the claim from a web form, email, customer portal or dealer portal; rules create one claim record per product and fault; the workflow collects purchase proof, photos and diagnostics; rules check completeness and ask for the exact missing item, verify the serial, order and registration in the systems that own them, and run a preliminary eligibility screen on dates, term and product; AI with rules classifies the fault description and photos for review; rules check for duplicates and anomalies, which are flags for review and never proof; a person reviews and authorizes coverage and the remedy; the workflow coordinates the repair, replacement, part or credit; a person approves any supplier recovery claim; AI with rules drafts updates to the customer or dealer from approved templates; rules close the claim and record the outcome, cost, approver and evidence. Claims with evidence still missing, records that do not match, a possible duplicate, a value above the approval limit, unclear coverage or a safety concern go to a review queue with the reason, evidence and owner, then back to the review and authorize stage. Automation prepares; people decide coverage.';

const page = {
  slug: 'blog/warranty-claim-automation',
  contentDir: 'content/seo-content/blog-warranty-claim-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The warranty claim automation workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Warranty Claim Automation, a Clickmasters guide: complete, verify, decide.' },
  ],
};

export default page;
