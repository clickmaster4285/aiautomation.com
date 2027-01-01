// scripts/content-images/pages/blog-warehouse-slotting-optimization-automation.mjs
// Images for the warehouse slotting post (content/blog/warehouse-slotting-optimization-automation.ts), 1280px canvas.
// 1. workflow: fifteen stages in four phases from recommendation to verified move, with the side route at each control point.
// 2. banner and og: plan view of a fictional distribution center (reserve racking, forward pick area, packing) with one
//    controlled re-slot. A schematic, not a software screenshot. No statistics or company facts.
// Keep the `height` value in the article in sync (1920-wide derivative).
import fs from 'node:fs';
import { C, frame, text, rect, pill, textBlock, numCircle, arrow, SERIF } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

const article = fs.readFileSync(new URL('../../../content/blog/warehouse-slotting-optimization-automation.ts', import.meta.url), 'utf8');
const altOf = (name) => article.match(new RegExp(`srcSet\\('${name}'\\),\\s+alt: '([^']+)'`))[1];

// [phase heading or '', step, detail, side-route title, side-route outcome]
const steps = [
  ['Phase 1 · Validate', 'Receive the recommendation', 'One case per recommended move', 'Incomplete record', 'Error queue with an owner'],
  ['', 'Identify SKU, unit and location', 'Stable ID, unit of measure, current slot', '', ''],
  ['', 'Validate against current WMS data', 'Live stock and open cases, not the extract', 'Stale or duplicate', 'Back to the engine, or merged'],
  ['', 'Check capacity and eligibility', 'Fit, weight, storage class and zone', 'Does not fit', 'Rejected or resized'],
  ['Phase 2 · Coordinate', 'Check active picks and tasks', 'Picks, refills, counts and other moves', 'Open work found', 'On hold until clear'],
  ['', 'Calculate quantity and handling', 'Right unit, equipment and trips', '', ''],
  ['', 'Replenishment and reserve impact', 'New minimum and maximum, refills redirected', '', ''],
  ['', 'Route exceptions for review', 'High-impact changes go to a named reviewer', 'No decision in time', 'Escalated'],
  ['Phase 3 · Approve and issue', 'Approve the relocation', 'One version; approver and time recorded', 'Rejected', 'Closed with a reason'],
  ['', 'Create the WMS movement request', 'Unique key; destination reserved', 'WMS rejects or times out', 'Error queue; no duplicate task'],
  ['', 'Assign to an eligible role', 'Scheduled around picking', '', ''],
  ['Phase 4 · Execute and verify', 'Record the physical move', 'Scan source, item and quantity', 'Short or wrong item', 'Discrepancy case opened'],
  ['', 'Confirm the destination', 'Scan the destination slot', 'Wrong slot scanned', 'Confirmation refused'],
  ['', 'Reconcile location and quantity', 'Read back both slots; update settings', 'Partial or mismatch', 'Stays open with an owner'],
  ['', 'Close after confirmation', 'Evidence stored; measurement starts', '', ''],
];

const body = (top) => {
  let svg = '';
  let y = top + 10;
  const rowH = 92;
  const gap = 28;
  const boxW = 640;
  const failX = PAD + boxW + 80;
  const failW = PAD + IW - failX;
  steps.forEach(([phase, t, d, ft, fr], i) => {
    if (phase) {
      const p = pill(PAD, y, phase.toUpperCase(), { size: 18, fill: C.ink, color: C.paper });
      svg += p.svg;
      y += 58;
    }
    const last = i === steps.length - 1;
    svg += rect(PAD, y, boxW, rowH, { fill: last ? C.okSoft : C.paper, stroke: last ? C.ok : C.border, sw: last ? 3 : 2, r: 16 });
    svg += numCircle(PAD + 46, y + rowH / 2, i + 1, { r: 24, fill: last ? C.ok : C.brand });
    svg += text(PAD + 90, y + 40, t, { size: 25, weight: 700 });
    svg += text(PAD + 90, y + 72, d, { size: 19, fill: C.muted });
    if (ft) {
      svg += arrow(PAD + boxW + 4, y + rowH / 2, failX - 6, y + rowH / 2, { stroke: C.brand });
      svg += rect(failX, y + 6, failW, rowH - 12, { fill: C.brandSoft, stroke: C.brandSoft, r: 14 });
      svg += text(failX + 20, y + 40, ft, { size: 21, weight: 700, fill: C.brand });
      svg += text(failX + 20, y + 68, fr, { size: 18, fill: C.ink });
    }
    const nextHasPhase = !last && steps[i + 1][0];
    if (!last && !nextHasPhase) svg += arrow(PAD + 46, y + rowH + 3, PAD + 46, y + rowH + gap - 3);
    y += rowH + gap;
  });
  svg += rect(PAD, y, IW, 100, { fill: C.secondary, stroke: C.secondary, r: 14 });
  svg += text(PAD + 28, y + 43, 'A recommendation is not a move', { size: 25, weight: 700 });
  svg += text(PAD + 28, y + 77, 'The engine recommends, the workflow coordinates, and the WMS executes and stays the record.', { size: 21, fill: C.muted });
  y += 100;
  return { svg, height: y - top };
};
const head = { kicker: 'Slotting recommendation to verified move', title: 'From recommended slot to confirmed location', subtitle: 'Fifteen stages in four phases. A side route keeps the case open; nothing closes by itself.' };
const measure = body(frame({ w: W, ...head, h: 1000 }).top);
const workflowH = Math.ceil(frame({ w: W, ...head, h: 1000 }).top + measure.height + 130);
const workflow = { h: workflowH, svg: () => { const f = frame({ w: W, ...head, h: workflowH }); return f.svg(body(f.top).svg); } };

/** Plan view of a fictional distribution center on a 1280x420 field (no background). */
function plan() {
  const label = (x, y, s) => text(x, y, s, { size: 17, weight: 700, fill: C.muted });
  let s = `<defs><marker id="mv" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${C.brand}"/></marker>` +
    `<marker id="mg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${C.muted}"/></marker></defs>`;
  // Reserve racking: four tall racks.
  s += label(40, 44, 'RESERVE STORAGE');
  for (let i = 0; i < 4; i++) {
    const x = 44 + i * 64;
    s += rect(x, 62, 44, 300, { fill: C.paper, stroke: C.border, sw: 2, r: 6 });
    for (let k = 1; k < 6; k++) s += `<path d="M ${x} ${62 + k * 50} H ${x + 44}" stroke="${C.border}" stroke-width="2"/>`;
  }
  // Forward pick area: three rows of pick faces.
  s += label(340, 44, 'FORWARD PICK AREA');
  const cw = 40, ch = 46, cols = 14, x0 = 340;
  const rowsY = [62, 172, 282];
  const cell = (r, c) => ({ x: x0 + c * 44, y: rowsY[r] });
  const src = cell(0, 1), dst = cell(1, 13), stg = cell(2, 7);
  rowsY.forEach((ry) => {
    for (let c = 0; c < cols; c++) {
      const x = x0 + c * 44;
      s += rect(x, ry, cw, ch, { fill: C.paper, stroke: C.border, sw: 2, r: 5 });
    }
  });
  s += rect(src.x, src.y, cw, ch, { fill: C.brandSoft, stroke: C.brand, sw: 3, r: 5 });
  s += rect(dst.x, dst.y, cw, ch, { fill: C.okSoft, stroke: C.ok, sw: 3, r: 5 });
  s += `<rect x="${stg.x}" y="${stg.y}" width="${cw}" height="${ch}" rx="5" fill="${C.secondary}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 4"/>`;
  s += text(src.x + cw / 2, src.y + ch + 22, 'Old slot', { size: 16, weight: 700, fill: C.brand, anchor: 'middle' });
  s += text(dst.x + cw / 2, dst.y - 10, 'New slot', { size: 16, weight: 700, fill: C.ok, anchor: 'middle' });
  s += text(stg.x + cw / 2, stg.y + ch + 22, 'Staging', { size: 16, weight: 700, fill: C.ink, anchor: 'middle' });
  // Move 1: slow item out of the new slot to staging (grey dashed).
  s += `<path d="M ${dst.x + cw / 2} ${dst.y + ch + 4} V ${stg.y - 22} H ${stg.x + cw / 2} V ${stg.y - 4}" fill="none" stroke="${C.muted}" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#mg)"/>`;
  // Move 2: fast mover from the old slot to the new slot (brand).
  s += `<path d="M ${src.x + cw + 4} ${src.y + ch / 2 + 62} H ${dst.x - 30} V ${dst.y + ch / 2} H ${dst.x - 5}" fill="none" stroke="${C.brand}" stroke-width="4" marker-end="url(#mv)"/>`;
  s += `<path d="M ${src.x + cw / 2} ${src.y + ch + 30} V ${src.y + ch / 2 + 62} H ${src.x + cw + 4}" fill="none" stroke="${C.brand}" stroke-width="4"/>`;
  s += numCircle(dst.x + cw / 2 - 150, stg.y - 22, 1, { r: 14, fill: C.muted });
  s += numCircle(src.x + 250, src.y + ch / 2 + 62, 2, { r: 14 });
  // Packing stations.
  s += label(1000, 44, 'PACKING');
  for (let i = 0; i < 3; i++) s += rect(1000, 62 + i * 78, 240, 60, { fill: C.paper, stroke: C.border, sw: 2, r: 10 });
  // Status.
  s += rect(1000, 304, 240, 58, { fill: C.okSoft, stroke: C.okSoft, r: 14 });
  s += text(1120, 328, 'Verified', { size: 19, weight: 700, fill: C.ok, anchor: 'middle' });
  s += text(1120, 351, 'Both locations scanned', { size: 16, fill: C.ink, anchor: 'middle' });
  // Legend.
  s += numCircle(352, 392, 1, { r: 12, fill: C.muted }) + text(372, 398, 'Slow item out to staging', { size: 17, fill: C.ink });
  s += numCircle(612, 392, 2, { r: 12 }) + text(632, 398, 'Fast mover to the slot near packing', { size: 17, fill: C.ink });
  return s;
}

const banner = {
  w: 1280, h: 420,
  svg: () => `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="420" viewBox="0 0 1280 420">` +
    rect(0, 0, 1280, 420, { fill: C.secondary, stroke: 'none', r: 0 }) + plan() + '</svg>',
};
const og = {
  svg: () => {
    const p = pill(70, 50, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 158, 'Warehouse Slotting Optimization', 1060, { size: 46, weight: 700, family: SERIF });
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) + `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + text(70, 204, 'From recommendation to verified move', { size: 26, fill: C.muted }) +
      rect(50, 236, 1100, 364, { fill: C.secondary, stroke: C.secondary, r: 18 }) +
      `<g transform="translate(60,240) scale(0.845)">${plan()}</g>` + '</svg>';
  },
};

const page = {
  slug: 'blog/warehouse-slotting-optimization-automation',
  contentDir: 'content/seo-content/blog-warehouse-slotting-optimization-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Turning slotting recommendations into approved warehouse moves', w: W, h: workflow.h, svg: workflow.svg, alt: altOf('workflow') },
    { file: 'banner.webp', heading: 'Top of the article', w: banner.w, h: banner.h, svg: banner.svg, alt: altOf('banner') },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Warehouse Slotting Optimization, a Clickmasters guide: plan view of a fictional distribution center with one verified re-slot from a far shelf to a pick face near packing.' },
  ],
};

export default page;
