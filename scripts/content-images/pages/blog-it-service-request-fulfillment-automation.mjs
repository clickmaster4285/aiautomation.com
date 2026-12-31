// scripts/content-images/pages/blog-it-service-request-fulfillment-automation.mjs
// Images for the IT service request fulfillment post (content/blog/it-service-request-fulfillment-automation.ts), 1280px canvas.
// 1. workflow: eleven steps from employee request to closure, each control point with its exception branch.
// 2. banner and og: task status board for one fictional request that is partially fulfilled. No statistics or company facts.
// Keep the `height` value in the article in sync (1920-wide derivative).
import fs from 'node:fs';
import { C, frame, text, rect, pill, textBlock, numCircle, arrow, SERIF } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

const article = fs.readFileSync(new URL('../../../content/blog/it-service-request-fulfillment-automation.ts', import.meta.url), 'utf8');
const altOf = (name) => article.match(new RegExp(`srcSet\\('${name}'\\),\\s+alt: '([^']+)'`))[1];

// [step, detail, exception title, exception route]
const steps = [
  ['Employee request', 'Portal, chat, email or API: one record', '', ''],
  ['Catalog validation', 'Required fields for this item', 'Missing information', 'Back to requester; clock paused'],
  ['Eligibility and policy', 'Role, device, licensing rules', 'Not eligible', 'Declined with the failed rule'],
  ['Approval', 'By item, cost and risk; recorded', 'Approval rejected', 'Closed; reservations released'],
  ['Task decomposition', 'Dependent tasks with owners', '', ''],
  ['Resource checks', 'Check, then reserve with a key', 'Resources unavailable', 'Backorder or procurement path'],
  ['Parallel and sequential fulfillment', 'Tasks start when prerequisites finish', 'Integration failed', 'Retry with limits, then exception'],
  ['Fulfillment status check', 'Every task in a final state?', 'Partial fulfillment', 'Keep completed work; owner named'],
  ['Delivery verification', 'Evidence from the owning system', 'Verification failed', 'Task reopened'],
  ['Requester confirmation', 'Specific notice; receipt where needed', '', ''],
  ['Closure', 'History locked; feedback collected', '', ''],
];

const body = (top) => {
  let svg = '';
  let y = top + 10;
  const rowH = 92;
  const gap = 30;
  const boxW = 640;
  const failX = PAD + boxW + 80;
  const failW = PAD + IW - failX;
  steps.forEach(([t, d, ft, fr], i) => {
    svg += rect(PAD, y, boxW, rowH, { fill: C.paper, stroke: C.border, r: 16 });
    svg += numCircle(PAD + 46, y + rowH / 2, i + 1, { r: 24 });
    svg += text(PAD + 90, y + 40, t, { size: 25, weight: 700 });
    svg += text(PAD + 90, y + 72, d, { size: 19, fill: C.muted });
    if (ft) {
      svg += arrow(PAD + boxW + 4, y + rowH / 2, failX - 6, y + rowH / 2, { stroke: C.brand });
      svg += rect(failX, y + 6, failW, rowH - 12, { fill: C.brandSoft, stroke: C.brandSoft, r: 14 });
      svg += text(failX + 20, y + 40, ft, { size: 21, weight: 700, fill: C.brand });
      svg += text(failX + 20, y + 68, fr, { size: 18, fill: C.ink });
    }
    if (i < steps.length - 1) svg += arrow(PAD + 46, y + rowH + 3, PAD + 46, y + rowH + gap - 3);
    y += rowH + gap;
  });
  svg += rect(PAD, y, IW, 100, { fill: C.okSoft, stroke: C.okSoft, r: 14 });
  svg += text(PAD + 28, y + 43, 'A closed ticket is not a delivered service', { size: 25, weight: 700, fill: C.ok });
  svg += text(PAD + 28, y + 77, 'The request closes only when every required task has delivery evidence.', { size: 21, fill: C.muted });
  y += 100;
  return { svg, height: y - top };
};
const head = { kicker: 'Request fulfillment workflow', title: 'From employee request to verified delivery', subtitle: 'Eleven steps. Every control point has its own exception path.' };
const measure = body(frame({ w: W, ...head, h: 1000 }).top);
const workflowH = Math.ceil(frame({ w: W, ...head, h: 1000 }).top + measure.height + 130);
const workflow = { h: workflowH, svg: () => { const f = frame({ w: W, ...head, h: workflowH }); return f.svg(body(f.top).svg); } };

/** Task status board for one fictional request. */
function board(x, y, w, h) {
  const rows = [
    ['Manager approval', 'ITSM', 'Approved', 'Approval record'],
    ['License assignment', 'License system', 'Assigned', 'Assignment record'],
    ['Device compatibility', 'Endpoint mgmt', 'Passed', 'Supported OS'],
    ['Installation', 'Endpoint mgmt', 'Failed: exception', 'Error after 2 retries'],
    ['Delivery evidence', 'Endpoint mgmt', 'Waiting', 'Needs "installed"'],
  ];
  const look = {
    Approved: [C.okSoft, C.ok], Assigned: [C.okSoft, C.ok], Passed: [C.okSoft, C.ok],
    'Failed: exception': [C.brand, C.paper], Waiting: [C.secondary, C.ink],
  };
  const headH = 64;
  const colHeadH = 36;
  const rh = (h - headH - colHeadH) / rows.length;
  const cx = [x + 26, x + w * 0.33, x + w * 0.54, x + w * 0.79];
  let s = rect(x, y, w, h, { fill: C.paper, stroke: C.border, sw: 3, r: 16 });
  s += text(x + 26, y + 41, 'REQ-4417  ·  Design application', { size: 24, weight: 700 });
  const sp = w * 0.25;
  s += rect(x + w - 20 - sp, y + 14, sp, 38, { fill: C.brandSoft, stroke: C.brandSoft, r: 19 });
  s += text(x + w - 20 - sp / 2, y + 40, 'Partially fulfilled', { size: 19, weight: 700, fill: C.brand, anchor: 'middle' });
  ['Task', 'System', 'Status', 'Evidence'].forEach((c, k) => {
    s += text(cx[k], y + headH + 24, c, { size: 18, fill: C.muted, weight: 700 });
  });
  rows.forEach(([task, sys, st, ev], j) => {
    const ry = y + headH + colHeadH + rh * j;
    s += `<path d="M ${x} ${ry} H ${x + w}" stroke="${C.border}" stroke-width="2"/>`;
    s += text(cx[0], ry + rh / 2 + 7, task, { size: 20, weight: 700 });
    s += text(cx[1], ry + rh / 2 + 7, sys, { size: 19, fill: C.muted });
    const [bg, fg] = look[st];
    const pw = w * 0.22;
    s += rect(cx[2] - 8, ry + 7, pw, rh - 14, { fill: bg, stroke: bg, r: 12 });
    s += text(cx[2] - 8 + pw / 2, ry + rh / 2 + 7, st, { size: 18, weight: 700, fill: fg, anchor: 'middle' });
    s += text(cx[3], ry + rh / 2 + 7, ev, { size: 18, fill: C.muted });
  });
  return s;
}

const banner = {
  w: 1280, h: 420,
  svg: () => `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="420" viewBox="0 0 1280 420">` +
    rect(0, 0, 1280, 420, { fill: C.secondary, stroke: 'none', r: 0 }) + board(60, 30, 1160, 360) + '</svg>',
};
const og = {
  svg: () => {
    const p = pill(70, 50, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 172, 'IT Service Request Fulfillment Automation', 1060, { size: 43, weight: 700, family: SERIF });
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) + `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + board(70, 232, 1060, 350) + '</svg>';
  },
};

const page = {
  slug: 'blog/it-service-request-fulfillment-automation',
  contentDir: 'content/seo-content/blog-it-service-request-fulfillment-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'How the IT service request lifecycle runs, stage by stage', w: W, h: workflow.h, svg: workflow.svg, alt: altOf('workflow') },
    { file: 'banner.webp', heading: 'Top of the article', w: banner.w, h: banner.h, svg: banner.svg, alt: altOf('banner') },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'IT Service Request Fulfillment Automation, a Clickmasters guide: task status board for a partially fulfilled software request.' },
  ],
};

export default page;
