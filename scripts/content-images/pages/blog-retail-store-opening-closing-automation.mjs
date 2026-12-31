// scripts/content-images/pages/blog-retail-store-opening-closing-automation.mjs
// Images for the store opening and closing post (content/blog/retail-store-opening-closing-automation.ts), 1280px canvas.
// 1. workflow: the 15 stages, exception stages shaded, re-check loop from decision back to validation.
// 2. banner and og: a readiness board for six fictional stores using the four honest states. No statistics or company facts.
// Keep the `height` value in the article in sync (1920-wide derivative).
import fs from 'node:fs';
import { C, frame, text, rect, pill, textBlock, numCircle, arrow, SERIF } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

const article = fs.readFileSync(new URL('../../../content/blog/retail-store-opening-closing-automation.ts', import.meta.url), 'utf8');
const altOf = (name) => article.match(new RegExp(`srcSet\\('${name}'\\),\\s+alt: '([^']+)'`))[1];

const steps = [
  ['Load the store-specific procedure', 'Core template plus approved modules, by version'],
  ['Read the operating calendar', 'Trading hours, holidays, closures, local time'],
  ['Assign tasks to eligible roles', 'Only people on shift with the right role'],
  ['Notify staff', 'Through the approved work app'],
  ['Record acceptance', 'Alert if nobody accepts in time'],
  ['Guide the work', 'Steps and a link to the restricted SOP'],
  ['Capture completion and evidence', 'Identity, time and the evidence the task needs'],
  ['Validate system-backed tasks', 'POS, device, workforce and facilities status'],
  ['Detect overdue, failed or blocked tasks', 'Each one becomes an exception'],
  ['Route exceptions', 'To the initial owner, by type and severity'],
  ['Escalate safety or security', 'To authorized contacts named in the SOP'],
  ['Record manager decisions', 'Reason, authority and expiry'],
  ['Confirm the final status', 'Ready, with exception, not ready, not started'],
  ['Generate the operational record', 'Read-only history for reporting'],
  ['Carry work into the next shift', 'Named owner who must acknowledge'],
];

const body = (top) => {
  let svg = '';
  let y = top + 10;
  const rowH = 88;
  const gap = 26;
  const boxW = IW - 150;
  const ys = [];
  steps.forEach(([t, d], i) => {
    const fail = i >= 8 && i <= 11;
    ys.push(y);
    svg += rect(PAD, y, boxW, rowH, { fill: fail ? C.brandSoft : C.paper, stroke: fail ? C.brandSoft : C.border, r: 16 });
    svg += numCircle(PAD + 48, y + rowH / 2, i + 1, { r: 25 });
    svg += text(PAD + 96, y + 38, t, { size: 26, weight: 700 });
    svg += text(PAD + 96, y + 70, d, { size: 21, fill: C.muted });
    if (i < steps.length - 1) svg += arrow(PAD + 48, y + rowH + 3, PAD + 48, y + rowH + gap - 3);
    y += rowH + gap;
  });
  // Failure loop: from stage 12 (decision) back to stage 8 (validation) once a fix is made.
  const xr = PAD + boxW;
  const loopX = PAD + IW - 40;
  svg += `<path d="M ${xr} ${ys[11] + rowH / 2} H ${loopX} V ${ys[7] + rowH / 2} H ${xr + 14}" stroke="${C.brand}" stroke-width="3" fill="none"/>`;
  svg += `<path d="M ${xr + 16} ${ys[7] + rowH / 2 - 10} L ${xr + 1} ${ys[7] + rowH / 2} L ${xr + 16} ${ys[7] + rowH / 2 + 10} Z" fill="${C.brand}"/>`;
  svg += text(loopX - 12, (ys[7] + ys[11]) / 2 + rowH / 2 + 7, 're-check', { size: 19, fill: C.brand, weight: 700, anchor: 'end' });
  // Note: unresolved work feeds the next routine.
  svg += rect(PAD, y, IW, 100, { fill: C.okSoft, stroke: C.okSoft, r: 14 });
  svg += text(PAD + 28, y + 43, 'Unresolved work feeds the next shift’s routine', { size: 25, weight: 700, fill: C.ok });
  svg += text(PAD + 28, y + 77, 'A failed check never becomes ready on its own; people make the decision.', { size: 21, fill: C.muted });
  y += 100;
  return { svg, height: y - top };
};
const head = { kicker: 'Opening and closing workflow', title: 'Fifteen stages from procedure to handover', subtitle: 'Shaded stages handle exceptions. Authorized people decide.' };
const measure = body(frame({ w: W, ...head, h: 1000 }).top);
const workflowH = Math.ceil(frame({ w: W, ...head, h: 1000 }).top + measure.height + 130);
const workflow = { h: workflowH, svg: () => { const f = frame({ w: W, ...head, h: workflowH }); return f.svg(body(f.top).svg); } };

/** Readiness board: six fictional stores at 9:40 a.m. */
function board(x, y, w, h) {
  const rows = [
    ['Store 102', 'Opens 10:00', 'All checks passed', 'Ready'],
    ['Store 107', 'Opens 10:00', 'All checks passed', 'Ready'],
    ['Store 111', 'Opens 10:00', 'All checks passed', 'Ready'],
    ['Store 118', 'Opens 10:00', 'Fitting rooms 3–6 closed, decision recorded', 'Ready with exception'],
    ['Store 125', 'Opens 10:00', 'Payment terminal check failed', 'Not ready'],
    ['Store 214', 'Opens 10:00', 'Opening lead not checked in', 'Not started'],
  ];
  const look = {
    Ready: [C.okSoft, C.ok], 'Ready with exception': [C.secondary, C.ink],
    'Not ready': [C.brand, C.paper], 'Not started': [C.brandSoft, C.brand],
  };
  const headH = 60;
  const rh = (h - headH) / rows.length;
  let s = rect(x, y, w, h, { fill: C.paper, stroke: C.border, sw: 3, r: 16 });
  s += text(x + 26, y + 39, 'Store readiness  ·  Region 4  ·  9:40 a.m.', { size: 24, weight: 700 });
  s += text(x + w - 26, y + 39, 'Opening', { size: 21, fill: C.muted, anchor: 'end' });
  const pw = w * 0.24;
  rows.forEach(([store, when, note, st], j) => {
    const ry = y + headH + rh * j;
    s += `<path d="M ${x} ${ry} H ${x + w}" stroke="${C.border}" stroke-width="2"/>`;
    s += text(x + 26, ry + rh / 2 + 8, store, { size: 22, weight: 700 });
    s += text(x + w * 0.15, ry + rh / 2 + 8, when, { size: 20, fill: C.muted });
    s += text(x + w * 0.29, ry + rh / 2 + 8, note, { size: 21 });
    const [bg, fg] = look[st];
    const px = x + w - 20 - pw;
    s += rect(px, ry + 7, pw, rh - 14, { fill: bg, stroke: bg, r: 12 });
    s += text(px + pw / 2, ry + rh / 2 + 8, st, { size: 20, weight: 700, fill: fg, anchor: 'middle' });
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
    const title = textBlock(70, 172, 'Store Opening and Closing Automation', 1060, { size: 45, weight: 700, family: SERIF });
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) + `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + board(70, 232, 1060, 350) + '</svg>';
  },
};

const page = {
  slug: 'blog/retail-store-opening-closing-automation',
  contentDir: 'content/seo-content/blog-retail-store-opening-closing-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'How the store opening and closing workflow runs end to end', w: W, h: workflow.h, svg: workflow.svg, alt: altOf('workflow') },
    { file: 'banner.webp', heading: 'Top of the article', w: banner.w, h: banner.h, svg: banner.svg, alt: altOf('banner') },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Store Opening and Closing Automation, a Clickmasters guide: a store readiness board with ready, exception, not ready and not started stores.' },
  ],
};

export default page;
