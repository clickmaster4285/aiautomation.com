// scripts/content-images/pages/blog-construction-daily-report-automation.mjs
// Images for the construction daily report post (content/blog/construction-daily-report-automation.ts), 1280px canvas.
// 1. workflow: 13 stages in seven phases with one human gate (superintendent approval), matching the article's stage headings.
// 2. banner and og: a consolidated daily report for one project, date and shift, each entry carrying its source and status.
//    Fictional IDs, no statistics or company facts.
// Keep the `height` value in the article in sync (1920-wide derivative).
import fs from 'node:fs';
import { C, frame, text, rect, pill, textBlock, numCircle, arrow, SERIF } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

const article = fs.readFileSync(new URL('../../../content/blog/construction-daily-report-automation.ts', import.meta.url), 'utf8');
const altOf = (name) => article.match(new RegExp(`srcSet\\('${name}'\\),\\s+alt: '([^']+)'`))[1];

const body = (top) => {
  let svg = '';
  let y = top + 10;
  let n = 0;
  const phases = [
    ['Set up', [['Create the report record', 'Project, date, shift, work area']]],
    ['Capture', [
      ['Collect field entries', 'Forms, email, photos, voice, subs'],
      ['Match them', 'Stable IDs; unclear ones to a person'],
      ['Structure the data', 'Extracted is not verified'],
    ]],
    ['Check', [['Validate completeness', 'Gaps, duplicates, conflicts']]],
    ['Record', [
      ['Labor and subcontractors', 'Field counts; payroll stays separate'],
      ['Equipment and materials', 'Hours, downtime, delivery tickets'],
      ['Delays and site events', 'Facts only; notice is separate'],
      ['Safety and quality', 'Routed to the owning process'],
    ]],
    ['Assemble', [['Generate the draft', 'Every sentence keeps its source']]],
    ['Decide', [['Review and approve', 'Corrections become new versions']],
      'Person: the superintendent approves the report', 'An AI draft is never an approved report'],
    ['Keep', [
      ['Distribute and sync', 'Done only when the destination confirms'],
      ['Archive and retrieve', 'Originals, history, search'],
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
const head = { kicker: 'Daily reporting workflow', title: 'From field notes to a verified record', subtitle: 'Thirteen stages. Approval stays with a person.' };
const measure = body(frame({ w: W, ...head, h: 1000 }).top);
const workflowH = Math.ceil(frame({ w: W, ...head, h: 1000 }).top + measure.height + 130);
const workflow = { h: workflowH, svg: () => { const f = frame({ w: W, ...head, h: workflowH }); return f.svg(body(f.top).svg); } };

/** Consolidated daily report: header strip plus five entries, each with source and status. */
function report(x, y, w, h) {
  const rows = [
    ['Superintendent', 'Rain stopped slab pour, 10:20 to 12:35', 'site note', 'Reported'],
    ['Concrete sub', 'Slab pour 3, Level 1', 'form', 'Missing crew count'],
    ['Electrical sub', 'Branch conduit, Level 2, 6 photos', 'email', 'Verified'],
    ['Receiving clerk', 'Rebar: 40 shipped, 36 counted', 'scan', 'Linked to ticket'],
    ['Superintendent', 'Unguarded floor opening, Level 2', 'voice note', 'Routed to safety'],
  ];
  const look = {
    Verified: [C.okSoft, C.ok], Reported: [C.secondary, C.ink], 'Missing crew count': [C.brand, C.paper],
    'Linked to ticket': [C.brandSoft, C.brand], 'Routed to safety': [C.brandSoft, C.brand],
  };
  const headH = 62;
  const rh = (h - headH) / rows.length;
  let s = rect(x, y, w, h, { fill: C.paper, stroke: C.border, sw: 3, r: 16 });
  s += text(x + 26, y + 40, 'Daily report  ·  P-2417  ·  14 May  ·  Day shift  ·  Building A', { size: 24, weight: 700 });
  s += text(x + w - 26, y + 40, 'Draft: 1 open item', { size: 21, fill: C.muted, anchor: 'end' });
  const c1 = x + 26;
  const c2 = x + w * 0.2;
  const c3 = x + w * 0.58;
  const pw = w * 0.21;
  rows.forEach(([who, what, src, st], j) => {
    const ry = y + headH + rh * j;
    s += `<path d="M ${x} ${ry} H ${x + w}" stroke="${C.border}" stroke-width="2"/>`;
    s += text(c1, ry + rh / 2 + 8, who, { size: 22, weight: 700 });
    s += text(c2, ry + rh / 2 + 8, what, { size: 22 });
    s += text(c3 + 40, ry + rh / 2 + 8, 'Source: ' + src, { size: 19, fill: C.muted });
    const [bg, fg] = look[st];
    const px = x + w - 20 - pw;
    s += rect(px, ry + 8, pw, rh - 16, { fill: bg, stroke: bg, r: 12 });
    s += text(px + pw / 2, ry + rh / 2 + 8, st, { size: 20, weight: 700, fill: fg, anchor: 'middle' });
  });
  return s;
}

const banner = {
  w: 1280, h: 420,
  svg: () => `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="420" viewBox="0 0 1280 420">` +
    rect(0, 0, 1280, 420, { fill: C.secondary, stroke: 'none', r: 0 }) + report(60, 34, 1160, 352) + '</svg>',
};
const og = {
  svg: () => {
    const p = pill(70, 50, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 172, 'Construction Daily Report Automation', 1060, { size: 45, weight: 700, family: SERIF });
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) + `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + report(70, 236, 1060, 344) + '</svg>';
  },
};

const page = {
  slug: 'blog/construction-daily-report-automation',
  contentDir: 'content/seo-content/blog-construction-daily-report-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'How construction daily report automation works', w: W, h: workflow.h, svg: workflow.svg, alt: altOf('workflow') },
    { file: 'banner.webp', heading: 'Top of the article', w: banner.w, h: banner.h, svg: banner.svg, alt: altOf('banner') },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Construction Daily Report Automation, a Clickmasters guide: a consolidated daily report whose entries show source and status.' },
  ],
};

export default page;
