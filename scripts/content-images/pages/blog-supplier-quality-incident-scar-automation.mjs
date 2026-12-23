// scripts/content-images/pages/blog-supplier-quality-incident-scar-automation.mjs
// Diagrams for the supplier corrective action request post (content/blog/supplier-quality-incident-scar-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: the SCAR lifecycle in fourteen stages, each tagged with who does it; on the right, what authorized
//    people decide and what does not prove a fix. Footer: closes only when results show the defect has not come back.
// 2. verification: the hypothetical bracket example, from a returned first response to verified closure.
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
  buyer: ['Buyer', C.okSoft],
  supplier: ['Supplier', C.brandSoft],
  workflow: ['Workflow', C.paper],
  authorized: ['Authorized person', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Supplier corrective action request',
    title: 'From incident to verified closure',
    subtitle: 'The workflow sends, tracks and reminds. The supplier investigates. The buyer reviews, verifies and closes.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Review the incident', 'Facts, evidence, likely source', 'buyer'],
      ['Issue the SCAR', 'Where your policy calls for one', 'buyer'],
      ['Send details and evidence', 'Data, photos, drawing revision', 'workflow'],
      ['Set the deadline', 'By severity, shown to both sides', 'workflow'],
      ['Acknowledge', 'Or ask for clarification', 'supplier'],
      ['Submit containment', 'Stock, WIP, in transit', 'supplier'],
      ['Investigate root cause', 'Why made, why not caught', 'supplier'],
      ['Propose corrective actions', 'One per verified cause', 'supplier'],
      ['Review the response', 'Against what was asked', 'buyer'],
      ['Return if incomplete', 'With specific questions', 'buyer'],
      ['Track implementation', 'Dates, owners, reminders', 'workflow'],
      ['Submit evidence', 'Documents, records, results', 'supplier'],
      ['Evaluate effectiveness', 'Over a defined period', 'buyer'],
      ['Close after verification', 'With the reasons recorded', 'authorized'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 84;
    const gap = 14;
    const tagW = 200;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 36, t, { size: 22, weight: 700 });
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
    const people = ['Whether a SCAR is needed', 'Disposition of material', 'Accepting the root cause', 'Closure'];
    const oTop = rows[1].top + 10;
    svg += text(EX, oTop - 16, 'Decided by authorized people', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    people.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    const kTop = rows[9].top + 10;
    const notProof = ['An acknowledgment', 'A completed 8D form', 'An action marked done'];
    svg += text(EX, kTop - 16, 'Not proof of a fix', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    notProof.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[12].mid, EX - 6, rows[12].mid, { stroke: C.ok });
    svg += text(EX, rows[12].mid + 7, 'Results over time', { size: 19, weight: 700, fill: C.ok });
    y = Math.max(y, ky) + 40;
    svg += box(PAD, y, IW, 170, 'A SCAR closes only when results show the defect has not come back.', 'Implementation evidence first, then effectiveness over the period your policy defines.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const verification = compose(
  {
    kicker: 'Hypothetical example',
    title: 'Implemented is not the same as effective',
    subtitle: 'Brackets with a flange at 6.08–6.11 mm against 6.00 ± 0.05 mm. Third incident in 60 days.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const stages = [
      ['First response: returned', '"Operator error." Action: revised final inspection only.', 'Explains detection, not why parts were made wrong', C.brandSoft, 'Returned'],
      ['Second response: accepted', 'Verified causes: tool wear with time-based tool changes; dimension missing from control plan', 'Actions: tool change every 300 parts, check every 50 parts, control plan updated', C.okSoft, 'Accepted'],
      ['Implementation evidence', 'Revised control plan and procedure, tool change logs', 'First control charts and training records', C.paper, 'Received'],
      ['Lots B, C and D', 'Heightened receiving inspection: 0 of 50 out on each lot', 'Supplier in-process data 6.00–6.03 mm; no parts sorted out', C.okSoft, 'Passed'],
      ['90-day watch', 'No recurrence of the defect', 'Reviewed by the supplier quality engineer', C.okSoft, 'Clear'],
    ];
    const bh = 132;
    const gap = 18;
    const stW = 190;
    stages.forEach(([t, a, b, fill, status], i) => {
      svg += rect(PAD, y, IW, bh, { fill: C.paper, stroke: C.border, r: 14 });
      svg += text(PAD + 30, y + 42, t, { size: 23, weight: 700 });
      svg += text(PAD + 30, y + 78, a, { size: 18, fill: C.muted });
      svg += text(PAD + 30, y + 108, b, { size: 18, fill: C.muted });
      svg += rect(PAD + IW - stW - 24, y + 38, stW, bh - 76, { fill, stroke: fill === C.paper ? C.border : 'none', r: 26 });
      svg += text(PAD + IW - stW / 2 - 24, y + bh / 2 + 7, status, { size: 18, weight: 700, anchor: 'middle' });
      y += bh;
      if (i < stages.length - 1) {
        svg += arrow(PAD + 40, y + 2, PAD + 40, y + gap - 2);
        y += gap;
      }
    });
    y += 30;
    svg += box(PAD, y, IW, 170, 'Closed by an authorized person after verification.', 'Clean incoming lots alone can hide a supplier that is still sorting. Ask for its process data.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Supplier Corrective Action Request Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From supplier defect to verified fix: intake, containment, SCAR, 8D review and effectiveness.', 1060, { size: 26, fill: C.muted });
    const y = 470;
    const items = [
      ['Contain', C.secondary],
      ['Investigate', C.brandSoft],
      ['Verify', C.okSoft],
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
  'Supplier corrective action request lifecycle in fourteen stages: the buyer reviews the incident and issues a SCAR; the workflow sends the incident details and evidence to the supplier and sets the deadline; the supplier acknowledges, submits containment, investigates the root cause and proposes corrective actions; the buyer reviews the response and returns incomplete ones; the workflow tracks implementation; the supplier submits implementation evidence; the buyer evaluates effectiveness over a defined period; and an authorized person closes the SCAR. Not proof of a fix: an acknowledgment, a completed form or an action marked done. Decided by authorized people: whether a SCAR is needed, disposition of affected material, acceptance of the root cause, and closure. A SCAR closes only when results show the defect has not come back.';

const VERIFICATION_ALT =
  'Hypothetical effectiveness verification for brackets with a flange measured at 6.08 to 6.11 mm against 6.00 plus or minus 0.05 mm, the third incident in 60 days. The supplier’s first response blames operator error and proposes a revised final inspection procedure; the buyer returns it because it explains detection only, not why the parts were made out of tolerance. The second response verifies two causes, tool wear with a time-based tool change and a dimension missing from the control plan, and adds a tool change every 300 parts, in-process checks every 50 parts and the dimension on the control plan. Implementation evidence is received. Lots B, C and D pass heightened receiving inspection with 0 of 50 out, and the supplier’s in-process data stays between 6.00 and 6.03 mm. No recurrence in the 90-day watch. An authorized person closes the SCAR.';

const page = {
  slug: 'blog/supplier-quality-incident-scar-automation',
  contentDir: 'content/seo-content/blog-supplier-quality-incident-scar-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'How a supplier corrective action request works, step by step', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'verification.webp', heading: 'How to review supplier corrective actions and verify effectiveness', w: W, h: verification.h, svg: verification.svg, alt: VERIFICATION_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Supplier Corrective Action Request Automation, a ClickMasters guide: contain, investigate, verify.' },
  ],
};

export default page;
