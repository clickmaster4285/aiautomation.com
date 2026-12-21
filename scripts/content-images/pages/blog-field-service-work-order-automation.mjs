// scripts/content-images/pages/blog-field-service-work-order-automation.mjs
// Diagram for /blog/field-service-work-order-automation (content/blog/field-service-work-order-automation.ts).
// 1280px canvas for the article column. Eleven stages of one work order from service request to closeout on the left,
// each tagged with who does it (rules, AI with rules, a person, or the workflow). Jobs that are not ready branch to the
// right into one exception queue that returns to the assignment stage. No statistics, vendor or company claims.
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
    kicker: 'Field service work order automation',
    title: 'From service request to verified closeout.',
    subtitle: 'One work order record carries the job through every handoff.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Capture the request', 'Portal, email, phone, CRM, alert, schedule', 'flow'],
      ['Check required details', 'Customer, site, asset, issue, contact', 'rules'],
      ['Classify the job', 'AI suggests a type; rules set priority', 'ai'],
      ['Create the work order', 'One ID, linked to the request', 'rules'],
      ['Attach asset history', 'Equipment record, past jobs, contract', 'flow'],
      ['Check parts and resources', 'Stock, van stock, tools, access', 'rules'],
      ['Confirm the assignment', 'Skills, certification, area, window', 'person'],
      ['Do the work on site', 'Mobile checklist, works offline', 'person'],
      ['Capture the evidence', 'Diagnosis, parts, labor, photos, sign-off', 'rules'],
      ['Verify closeout', 'Checklist and approvals, then close', 'person'],
      ['Update billing and systems', 'Invoice draft, ERP, stock, contract', 'flow'],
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
    // Not ready: from "Check parts and resources" (row 6) to a stack of reasons, an exception queue, then back to
    // "Confirm the assignment" (row 7).
    const exTop = rows[1].top;
    const exH = 62;
    const exGap = 10;
    const kinds = ['Details missing', 'Asset does not match', 'Part not available', 'Extra work found', 'Customer not on site', 'Evidence missing'];
    svg += text(EX, exTop - 16, 'Hold, do not guess', { size: 22, weight: 700, fill: C.brand });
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
    svg += text(EX + 22, qTop + 68, 'Owner, reason, history kept', { size: 18 });
    // Parts check (row 6) -> reason stack
    svg += arrow(PAD + MW + 4, rows[5].mid, EX - 6, rows[5].mid, { stroke: C.brand });
    // stack -> queue
    svg += arrow(EX + EW / 2, ey - exGap + 2, EX + EW / 2, qTop - 2, { stroke: C.brand });
    // queue -> Confirm the assignment (row 7). One path, one arrowhead (lib path() always adds marker-end).
    const qBottom = qTop + qH;
    const backY = rows[6].mid;
    svg += path(`M ${EX + EW / 2} ${qBottom + 2} L ${EX + EW / 2} ${backY} L ${PAD + MW + 6} ${backY}`, { stroke: C.brand });
    y += 40;
    svg += box(PAD, y, IW, 200, 'The record moves the job. People authorize it.', 'Rules check fields, priority, parts and evidence. AI reads requests and drafts. A dispatcher confirms assignments, extra work needs approval, and jobs close only against a checklist.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 200;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Field Service Work Order Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'One record from service request to verified closeout, with people approving what matters.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Prepare', C.secondary],
      ['Execute', C.brandSoft],
      ['Verify', C.okSoft],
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
  'The field service work order lifecycle in eleven stages: the workflow captures the service request from a customer portal, email, phone entry, CRM record, equipment alert or service schedule; rules check the required details such as customer, site, asset, issue and contact; AI with rules suggests a job type while documented rules set the priority; rules create one work order with its own ID, linked to the request; the workflow attaches the equipment record, past jobs and the service contract; rules check parts in stock and on vans, tools and site access; a person confirms the technician assignment using skills, certification, area and appointment window; the technician does the work on site from a mobile checklist that also works offline; rules require the diagnosis, parts, labor, photos and customer sign-off; a person verifies closeout against the checklist and approvals; the workflow then drafts the invoice and updates the ERP, stock and contract records. Jobs with missing details, an asset that does not match, a part not available, extra work found, the customer not on site or evidence missing are held in an exception queue with an owner, a reason and the original history kept, then return to the assignment stage. The record moves the job; people authorize it.';

const page = {
  slug: 'blog/field-service-work-order-automation',
  contentDir: 'content/seo-content/blog-field-service-work-order-automation-seo',
  images: [
    { file: 'lifecycle.webp', heading: 'The work order lifecycle, stage by stage', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Field Service Work Order Automation, a Clickmasters guide: prepare, execute, verify.' },
  ],
};

export default page;
