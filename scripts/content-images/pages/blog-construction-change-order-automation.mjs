// scripts/content-images/pages/blog-construction-change-order-automation.mjs
// Diagram for the construction change order automation post (content/blog/construction-change-order-automation.ts).
// 1280px canvas for the article column. Eleven change order stages on the left, each tagged with who does it. On the right,
// the decisions that are never automated and the cases that stop for a person. Footer: a request is not an approval.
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
};

const workflow = compose(
  {
    kicker: 'Construction change order automation',
    title: 'From site request to approved project update',
    subtitle: 'The workflow coordinates records, evidence, reviews and updates. Authorized people make every commercial decision.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Capture the request', 'Field form, email, portal, internal', 'integration'],
      ['Match project and contract', 'Work package, requester, duplicates', 'rules'],
      ['Collect evidence', 'Photos, drawings, correspondence', 'integration'],
      ['Extract and validate', 'Documents and text, checked', 'ai'],
      ['Route for review', 'By change type, trade and value', 'rules'],
      ['Assess cost and schedule', 'Estimators, schedulers, PMs', 'person'],
      ['Approve, reject or revise', 'In the required sequence', 'person'],
      ['Prepare the change order', 'Approved values, existing template', 'rules'],
      ['Update project systems', 'Only after authorization', 'integration'],
      ['Notify stakeholders', 'Site, subs, client, finance', 'rules'],
      ['Keep the record', 'Every submission, decision, update', 'integration'],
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
    const kept = ['Deciding a change is owed', 'Pricing the change', 'Committing schedule changes', 'Approving or authorizing work'];
    svg += text(EX, kTop - 16, 'Never automated', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    kept.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[5].top + 40;
    const stops = ['No contract reference', 'Conflicting drawing revisions', 'Above the approver’s limit', 'Failed system update'];
    svg += text(EX, oTop - 16, 'Stops for a person', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    stops.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[5].mid, EX - 6, rows[5].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'A request is not an approval.', 'Budgets, commitments and schedules change only after the authorization the contract requires is on the record.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Construction Change Order Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'One record per change, evidence attached, reviews routed, and system updates only after approval.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Request', C.secondary],
      ['Review', C.brandSoft],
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
  'Construction change order workflow in eleven stages: integration captures the request from a field form, email, portal or internal submission; rules match the project, contract, work package and requester; integration collects photos, drawings and correspondence; OCR and AI extract details for validation; rules route the request to its reviewer; people assess cost and schedule impact; people approve, reject or return the change in the required sequence; rules fill approved values into existing templates; integration updates project and financial systems after authorization; rules notify affected stakeholders; and the log keeps the full history. Never automated: deciding a change is owed, pricing it, committing schedule changes, and approving or authorizing work. Stops for a person: missing contract reference, conflicting drawing revisions, an amount above the approver’s limit, and a failed system update. A request is not an approval.';

const page = {
  slug: 'blog/construction-change-order-automation',
  contentDir: 'content/seo-content/blog-construction-change-order-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Construction change order workflow from site request to approved update', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Construction Change Order Automation, a Clickmasters guide: request, review, approve.' },
  ],
};

export default page;
