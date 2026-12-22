// scripts/content-images/pages/blog-manufacturing-nonconformance-capa-automation.mjs
// Diagram for the NCR and CAPA workflow automation post (content/blog/manufacturing-nonconformance-capa-automation.ts).
// 1280px canvas for the article column. Twelve NCR and CAPA stages on the left, each tagged with who does it. On the right,
// the conditions before closure and the cases that stop for a person. Footer: closed means verified.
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
    kicker: 'NCR and CAPA workflow automation',
    title: 'From quality incident to verified corrective action',
    subtitle: 'The workflow coordinates records, evidence and deadlines. Qualified people make every quality decision.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Capture the incident', 'Inspection, production, staff, supplier', 'integration'],
      ['Create one NCR', 'Unique ID, duplicates linked', 'rules'],
      ['Extract and validate', 'Documents and text, checked', 'ai'],
      ['Classify', 'Approved codes; severity by a person', 'rulesai'],
      ['Assign the owner', 'By defect type, line, supplier', 'rules'],
      ['Collect evidence', 'Request and track what is missing', 'integration'],
      ['Investigate root cause', 'Led and approved by people', 'person'],
      ['Assign actions', 'Owners, dates, effectiveness criteria', 'person'],
      ['Watch deadlines', 'Remind, escalate, log extensions', 'rules'],
      ['Verify effectiveness', 'Evidence against agreed criteria', 'integration'],
      ['Approve closure', 'Authorized approver only', 'person'],
      ['Keep the record', 'Every change, decision, approval', 'integration'],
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
    const kept = ['Root cause approved', 'Every action complete', 'Effectiveness evidence', 'No open containment'];
    svg += text(EX, kTop - 16, 'Before closure', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    kept.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[6].top + 40;
    const stops = ['Severity or disposition', 'Borderline or conflicting result', 'Whether to open a CAPA', 'Failed system update'];
    svg += text(EX, oTop - 16, 'Stops for a person', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    stops.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[6].mid, EX - 6, rows[6].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'Closed means verified, not done.', 'A CAPA closes only when an authorized person approves it on effectiveness evidence measured against criteria agreed before the action started.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'NCR and CAPA Workflow Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'One record per incident, evidence on file, deadlines tracked, and closure only on verified results.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Record', C.secondary],
      ['Correct', C.brandSoft],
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
  'NCR and CAPA workflow in twelve stages: integration captures the incident from inspection, production, employees, suppliers or customers; rules create one structured NCR and link duplicates; OCR and AI extract details from documents and descriptions for review; rules and AI propose a classification from the approved list; rules assign the investigation to the owner for that defect type and line; integration collects evidence and requests what is missing; people lead the root-cause investigation; people approve corrective and preventive actions, which the workflow assigns; rules monitor deadlines and escalate; integration collects verification evidence against the agreed criteria; an authorized person approves closure; and the log records every change, decision and approval. Before closure: root cause approved, every action complete, effectiveness evidence against agreed criteria, and no open containment. Stops for a person: severity or disposition, a borderline or conflicting result, a proposed CAPA decision, and a failed system update. Closed means verified, not done.';

const page = {
  slug: 'blog/manufacturing-nonconformance-capa-automation',
  contentDir: 'content/seo-content/blog-manufacturing-nonconformance-capa-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'NCR and CAPA workflow from incident to verified closure', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'NCR and CAPA Workflow Automation, a Clickmasters guide: record, correct, verify.' },
  ],
};

export default page;
