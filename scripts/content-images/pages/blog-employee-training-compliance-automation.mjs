// scripts/content-images/pages/blog-employee-training-compliance-automation.mjs
// Images for the training compliance post (content/blog/employee-training-compliance-automation.ts), 1280px canvas.
// 1. workflow: 11 stages in five phases with two human gates, matching the article's stage headings.
// 2. banner and og: a training matrix with verified, due soon, overdue and "practical check" cells. No statistics or company facts.
// Keep the `height` value in the article in sync (1920-wide derivative).
import fs from 'node:fs';
import { C, frame, text, rect, pill, textBlock, numCircle, arrow, SERIF } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

const article = fs.readFileSync(new URL('../../../content/blog/employee-training-compliance-automation.ts', import.meta.url), 'utf8');
const altOf = (name) => article.match(new RegExp(`srcSet\\('${name}'\\),\\s+alt: '([^']+)'`))[1];

const body = (top) => {
  let svg = '';
  let y = top + 10;
  let n = 0;
  const phases = [
    ['Define', [
      ['Set requirements', 'Role, site, task, source, owner'],
      ['Connect employee records', 'One stable ID in HRIS and LMS'],
    ], 'Person: the owner approves each requirement', 'No approved requirement, no automatic assignment'],
    ['Deliver', [
      ['Find who needs training', 'Hire, transfer, new machine, due date'],
      ['Assign the gap', 'Linked to its requirement and reason'],
      ['Track progress', 'Assigned, started, completed'],
      ['Record certificates', 'Received is not the same as verified'],
    ]],
    ['Resolve', [
      ['Chase overdue training', 'Employee, manager, then the owner'],
      ['React to changes', 'Transfers, procedures, leavers'],
    ]],
    ['Verify', [
      ['Verify competency', 'Practical check where required'],
    ], 'Person: an authorized reviewer confirms the skill', 'Not passed: more training, then a new check'],
    ['Prove', [
      ['Keep evidence', 'Versions, dates, decisions, history'],
      ['Report gaps', 'By site, role and named owner'],
    ]],
  ];
  const rowH = 78;
  const gap = 12;
  phases.forEach(([name, steps, gate, note], p) => {
    const blockH = 66 + steps.length * (rowH + gap) + 8;
    svg += rect(PAD, y, IW, blockH, { fill: C.secondary, stroke: C.secondary, r: 20 });
    svg += text(PAD + 28, y + 44, name, { size: 29, weight: 700 });
    let ry = y + 66;
    steps.forEach(([t, d]) => {
      n += 1;
      svg += rect(PAD + 20, ry, IW - 40, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 64, ry + rowH / 2, n, { r: 23 });
      svg += text(PAD + 106, ry + rowH / 2 + 9, t, { size: 25, weight: 700 });
      svg += text(PAD + IW - 44, ry + rowH / 2 + 8, d, { size: 21, fill: C.muted, anchor: 'end' });
      ry += rowH + gap;
    });
    y += blockH;
    if (gate) {
      svg += arrow(PAD + 64, y + 2, PAD + 64, y + 26);
      y += 30;
      svg += rect(PAD, y, IW, 100, { fill: C.okSoft, stroke: C.okSoft, r: 14 });
      svg += text(PAD + 28, y + 43, gate, { size: 25, weight: 700, fill: C.ok });
      svg += text(PAD + 28, y + 77, note, { size: 21, fill: C.muted });
      y += 100;
    }
    if (p < phases.length - 1) {
      svg += arrow(PAD + 64, y + 2, PAD + 64, y + 26);
      y += 30;
    }
  });
  return { svg, height: y - top };
};
const head = { kicker: 'Training workflow', title: 'From requirement to proof', subtitle: 'Eleven stages, with two decisions that stay with people.' };
const measure = body(frame({ w: W, ...head, h: 1000 }).top);
const workflowH = Math.ceil(frame({ w: W, ...head, h: 1000 }).top + measure.height + 130);
const workflow = { h: workflowH, svg: () => { const f = frame({ w: W, ...head, h: workflowH }); return f.svg(body(f.top).svg); } };

/** Training matrix: five roles, four requirements, one status per cell. */
function matrix(x, y, w, h) {
  const cols = ['Chemical safety', 'Forklift', 'Lockout', 'Security'];
  const V = 'v';
  const rows = [
    ['Warehouse', V, '-', '-', V],
    ['Operators', V, 'check', '-', V],
    ['Maintenance', V, V, 'over', V],
    ['Supervisors', V, '-', V, 'soon'],
    ['Office', '-', '-', '-', V],
  ];
  const first = w * 0.2;
  const cw = (w - first) / 4;
  const hh = h / 6;
  let s = rect(x, y, w, h, { fill: C.paper, stroke: C.border, sw: 3, r: 16 });
  cols.forEach((c, i) => { s += text(x + first + cw * (i + 0.5), y + hh / 2 + 9, c, { size: 25, weight: 700, anchor: 'middle' }); });
  const look = {
    v: ['Verified', C.okSoft, C.ok], soon: ['Due soon', C.secondary, C.ink],
    over: ['Overdue', C.brand, C.paper], check: ['Practical check', C.brandSoft, C.brand],
  };
  rows.forEach((r, j) => {
    const ry = y + hh * (j + 1);
    s += `<path d="M ${x} ${ry} H ${x + w}" stroke="${C.border}" stroke-width="2"/>`;
    s += text(x + 26, ry + hh / 2 + 9, r[0], { size: 26, weight: 700 });
    r.slice(1).forEach((k, i) => {
      const cx = x + first + cw * (i + 0.5);
      if (k === '-') { s += text(cx, ry + hh / 2 + 8, 'Not required', { size: 20, fill: C.muted, anchor: 'middle' }); return; }
      const [t, bg, fg] = look[k];
      const pw = cw - 24;
      s += rect(cx - pw / 2, ry + 8, pw, hh - 16, { fill: bg, stroke: bg, r: 12 });
      s += text(cx, ry + hh / 2 + 8, t, { size: 23, weight: 700, fill: fg, anchor: 'middle' });
    });
  });
  return s;
}

const banner = {
  w: 1280, h: 420,
  svg: () => `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="420" viewBox="0 0 1280 420">` +
    rect(0, 0, 1280, 420, { fill: C.secondary, stroke: 'none', r: 0 }) + matrix(60, 34, 1160, 352) + '</svg>',
};
const og = {
  svg: () => {
    const p = pill(70, 50, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 172, 'Employee Training Compliance Automation', 1060, { size: 45, weight: 700, family: SERIF });
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) + `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + matrix(70, 236, 1060, 344) + '</svg>';
  },
};

const page = {
  slug: 'blog/employee-training-compliance-automation',
  contentDir: 'content/seo-content/blog-employee-training-compliance-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'How employee training compliance automation works in 11 stages', w: W, h: workflow.h, svg: workflow.svg, alt: altOf('workflow') },
    { file: 'banner.webp', heading: 'Top of the article', w: banner.w, h: banner.h, svg: banner.svg, alt: altOf('banner') },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Employee Training Compliance Automation, a Clickmasters guide: a training matrix with verified, due soon, overdue and practical check cells.' },
  ],
};

export default page;
