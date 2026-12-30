// scripts/content-images/pages/blog-engineering-change-order-management-automation.mjs
// Images for the engineering change order post (content/blog/engineering-change-order-management-automation.ts), 1280px canvas.
// 1. workflow: 11 stages in four phases with three gates, matching the article's stage headings. 2. architecture: sources, change
// record, owner systems. 3. banner and og: a fictional bracket drawing at revision B and C. No statistics or company facts.
// Keep the `height` values in the article in sync (1920-wide derivative).
import fs from 'node:fs';
import { C, frame, box, text, rect, pill, textBlock, numCircle, arrow, SERIF } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

// Alt text lives in the article so the two never drift.
const article = fs.readFileSync(new URL('../../../content/blog/engineering-change-order-management-automation.ts', import.meta.url), 'utf8');
const altOf = (name) => article.match(new RegExp(`srcSet\\('${name}'\\),\\s+alt: '([^']+)'`))[1];

function compose(head, body) {
  const { top } = frame({ w: W, ...head, h: 1000 });
  const b = body(top);
  const h = Math.ceil(top + b.height + 130);
  const f = frame({ w: W, ...head, h });
  return { h, svg: () => f.svg(b.svg) };
}

const workflow = compose(
  {
    kicker: 'ECO workflow',
    title: 'From change request to verified production',
    subtitle: 'Eleven stages, with three gates that must be passed.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    let n = 0;
    const phases = [
      ['Decide', [
        ['Capture the request', 'Complete fields, one queue'],
        ['Validate and match', 'Right part, right revision, no duplicate'],
        ['Find affected items', 'Where-used, drawings, instructions'],
        ['Assess impact', 'Stock, open jobs, orders, tooling, quality'],
        ['Route approval', 'Named people, written rules'],
      ], 'Gate: authorized people approve one locked version', 'Rejected or returned: reason goes to the requester'],
      ['Prepare', [
        ['Plan the work', 'Owner, due date and evidence for each task'],
      ], 'Gate: impact list run again, release conditions met', 'Something changed: back to its owner or the approvers'],
      ['Release', [
        ['Release revisions', 'New one available, old one superseded'],
        ['Coordinate production and suppliers', 'Jobs, stock, deliveries, starting point'],
        ['Verify', 'Read the revision back from each system'],
      ], 'Gate: evidence confirmed, not just “done”', 'Update failed: named owner fixes and rechecks'],
      ['Close', [
        ['Close', 'Every closing rule met'],
        ['Monitor', 'Overdue, unreleased and reopened changes'],
      ]],
    ];
    const rowH = 78;
    const gap = 12;
    phases.forEach(([name, steps, gate, fail], p) => {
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
      if (!gate) return;
      svg += arrow(PAD + 64, y + 2, PAD + 64, y + 26);
      y += 30;
      svg += rect(PAD, y, IW, 100, { fill: C.okSoft, stroke: C.okSoft, r: 14 });
      svg += text(PAD + 28, y + 43, gate, { size: 25, weight: 700, fill: C.ok });
      svg += text(PAD + 28, y + 77, fail, { size: 21, fill: C.muted });
      y += 100;
      if (p < phases.length - 1) {
        svg += arrow(PAD + 64, y + 2, PAD + 64, y + 26);
        y += 30;
      }
    });
    return { svg, height: y - top };
  }
);

const architecture = compose(
  {
    kicker: 'Integration architecture',
    title: 'One change record, many systems',
    subtitle: 'The workflow coordinates. Each system keeps its own official data.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const g = 18;
    const label = (t) => {
      svg += text(PAD, y + 24, t, { size: 23, weight: 700, fill: C.brand });
      y += 40;
    };
    const sw = (IW - g * 2) / 3;
    const cards = (list, h) => {
      list.forEach(([t, s], i) => {
        const x = PAD + (i % 3) * (sw + g);
        const cy = y + Math.floor(i / 3) * (h + g);
        svg += rect(x, cy, sw, h, { fill: C.paper, stroke: C.border, r: 14 });
        svg += text(x + sw / 2, cy + (s ? 46 : h / 2 + 8), t, { size: 24, weight: 700, anchor: 'middle' });
        if (s) svg += text(x + sw / 2, cy + 78, s, { size: 20, fill: C.muted, anchor: 'middle' });
      });
      y += Math.ceil(list.length / 3) * (h + g) - g;
    };
    label('Where requests come from');
    cards([['Engineering', ''], ['Quality', ''], ['Suppliers', ''], ['Customers', ''], ['Production', ''], ['Design reviews', '']], 72);
    svg += arrow(PAD + 370, y + 4, PAD + 370, y + 44);
    svg += text(PAD + 392, y + 32, 'Request with source files', { size: 20, fill: C.muted });
    y += 50;
    label('Workflow layer');
    const ww = 760;
    svg += rect(PAD, y, ww, 200, { fill: C.brandSoft, stroke: C.brandSoft, r: 18 });
    ['Check required fields', 'Where-used, impact', 'Route approvals', 'Send updates once', 'Retry safely', 'Read results back'].forEach((t, i) => {
      const jx = PAD + 24 + (i % 2) * 364;
      const jy = y + 22 + Math.floor(i / 2) * 54;
      svg += rect(jx, jy, 348, 46, { fill: C.paper, stroke: 'none', r: 10 });
      svg += text(jx + 18, jy + 31, t, { size: 22, weight: 700 });
    });
    svg += arrow(PAD + ww + 4, y + 100, PAD + ww + 56, y + 100, { stroke: C.brand });
    svg += box(PAD + ww + 62, y, IW - ww - 62, 200, 'Named owner', 'Decisions and failed updates', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 200;
    svg += arrow(PAD + 370, y + 4, PAD + 370, y + 44);
    y += 50;
    svg += box(PAD, y, IW, 132, 'Change record', 'Locked version, approvals, tasks, evidence and history', { fill: C.okSoft, stroke: C.okSoft, titleSize: 28, subSize: 22 });
    y += 132;
    svg += arrow(PAD + 200, y + 4, PAD + 200, y + 54);
    svg += text(PAD + 222, y + 37, 'Released change', { size: 20, fill: C.muted });
    svg += arrow(PAD + 560, y + 54, PAD + 560, y + 4, { stroke: C.ok });
    svg += text(PAD + 582, y + 37, 'Revision read back', { size: 20, fill: C.ok, weight: 700 });
    y += 62;
    label('Owner systems');
    cards([
      ['CAD and PLM', 'Drawings, revisions'], ['ERP', 'BOM, stock, purchase orders'], ['MES', 'Jobs, instructions'],
      ['QMS', 'Inspection, quality'], ['Supplier portal', 'Confirmations'], ['Document storage', 'Approved files'],
    ], 104);
    return { svg, height: y - top };
  }
);

/** A fictional bracket drawing sheet with a title block. */
function sheet(x, y, w, h, rev, status, live) {
  const line = live ? C.ink : '#9A9696';
  const cx = x + w * 0.36;
  const cy = y + h * 0.4;
  const hole = live ? 26 : 18;
  let s = rect(x, y, w, h, { fill: C.paper, stroke: live ? C.ok : C.border, sw: live ? 5 : 3, r: 10 });
  s += rect(x + 14, y + 14, w - 28, h - 28, { fill: 'none', stroke: line, sw: 2, r: 2 });
  s += `<path d="M ${cx - 105} ${cy - 66} H ${cx + 105} V ${cy + 66} H ${cx - 45} L ${cx - 105} ${cy + 20} Z" fill="none" stroke="${line}" stroke-width="4"/>`;
  s += `<circle cx="${cx + 45}" cy="${cy}" r="${hole}" fill="none" stroke="${live ? C.brand : line}" stroke-width="4"/>`;
  s += `<path d="M ${cx + 45} ${cy - 52} V ${cy + 52} M ${cx - 4} ${cy} H ${cx + 94}" stroke="${line}" stroke-width="1.5" stroke-dasharray="12 5 3 5"/>`;
  s += `<path d="M ${cx - 105} ${cy + 92} H ${cx + 105} M ${cx - 105} ${cy + 80} V ${cy + 104} M ${cx + 105} ${cy + 80} V ${cy + 104}" stroke="${line}" stroke-width="2"/>`;
  const by = y + h - 92;
  s += `<path d="M ${x + 14} ${by} H ${x + w - 14} M ${x + w - 170} ${by} V ${y + h - 14}" stroke="${line}" stroke-width="2"/>`;
  s += text(x + 34, by + 50, status, { size: 32, weight: 700, fill: live ? C.ok : C.muted });
  s += text(x + w - 92, by + 51, `Rev ${rev}`, { size: 34, weight: 700, fill: live ? C.ink : C.muted, anchor: 'middle' });
  return s;
}

const drawings = (x, y, sw, h, mid) => {
  let s = sheet(x, y, sw, h, 'B', 'Superseded', false);
  const mx = x + sw + mid / 2;
  ['Approved', 'Released', 'Verified'].forEach((t, i) => {
    const cy = y + h / 2 - 96 + i * 78;
    s += rect(mx - 94, cy, 188, 56, { fill: C.okSoft, stroke: C.okSoft, r: 28 });
    s += text(mx, cy + 37, t, { size: 27, weight: 700, fill: C.ok, anchor: 'middle' });
    if (i < 2) s += `<path d="M ${mx} ${cy + 58} V ${cy + 76}" stroke="${C.ok}" stroke-width="4"/>`;
  });
  return s + sheet(x + sw + mid, y, sw, h, 'C', 'Released', true);
};

const banner = {
  w: 1280,
  h: 420,
  svg: () =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="420" viewBox="0 0 1280 420">` +
    rect(0, 0, 1280, 420, { fill: C.secondary, stroke: 'none', r: 0 }) + drawings(40, 32, 470, 356, 260) + '</svg>',
};

const og = {
  svg: () => {
    const p = pill(70, 56, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 162, 'Engineering Change Order Automation', 1060, { size: 52, weight: 700, family: SERIF });
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) +
      `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + drawings(70, 250, 410, 330, 240) + `</svg>`
    );
  },
};

const page = {
  slug: 'blog/engineering-change-order-management-automation',
  contentDir: 'content/seo-content/blog-engineering-change-order-management-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The engineering change order process in 11 stages', w: W, h: workflow.h, svg: workflow.svg, alt: altOf('workflow') },
    { file: 'architecture.webp', heading: 'BOM change management: connecting PLM, ERP and the shop floor', w: W, h: architecture.h, svg: architecture.svg, alt: altOf('architecture') },
    { file: 'banner.webp', heading: 'Top of the article', w: banner.w, h: banner.h, svg: banner.svg, alt: altOf('banner') },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Engineering Change Order Automation, a Clickmasters guide: revision B superseded, revision C released.' },
  ],
};

export default page;
