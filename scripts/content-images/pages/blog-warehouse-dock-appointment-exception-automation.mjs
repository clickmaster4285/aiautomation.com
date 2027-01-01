// scripts/content-images/pages/blog-warehouse-dock-appointment-exception-automation.mjs
// Images for the dock appointment exception post (content/blog/warehouse-dock-appointment-exception-automation.ts), 1280px canvas.
// 1. workflow: nine steps from an appointment or shipment event to verified closure, with the side route at each control point.
// 2. banner and og: plan view of a fictional receiving dock (eight doors, trailers, yard, gate) with one late truck and one
//    door conflict shown as open exceptions. A schematic, not a software screenshot. No statistics or company facts.
// Keep the `height` value in the article in sync (1920-wide derivative).
import fs from 'node:fs';
import { C, frame, text, rect, pill, textBlock, numCircle, arrow, SERIF } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

const article = fs.readFileSync(new URL('../../../content/blog/warehouse-dock-appointment-exception-automation.ts', import.meta.url), 'utf8');
const altOf = (name) => article.match(new RegExp(`srcSet\\('${name}'\\),\\s+alt: '([^']+)'`))[1];

// [step, detail, side-route title, side-route outcome]
const steps = [
  ['Appointment or shipment event', 'Portal, email, TMS, WMS, ERP or EDI', 'Cannot be matched', 'Review queue, never guessed'],
  ['Exception detection', 'Agreed plan compared with what is known', 'Only a status update', 'Logged, no case opened'],
  ['Classification', 'Type, severity, owner and due time', '', ''],
  ['Impact assessment', 'Doors, hours, labor, other loads, priority', 'No feasible slot', 'Dock lead decides'],
  ['Approval where required', 'Trade-offs go to a named role', 'No answer in time', 'Escalated, never assumed'],
  ['Carrier communication', 'Proposed slot sent; reply awaited', 'Carrier does not reply', 'One reminder, then a person'],
  ['Confirmed schedule update', 'One keyed write, then read back', 'System rejects the change', 'Case stays open'],
  ['Arrival and check-in', 'Gate, door and departure times recorded', 'Refused at the gate', 'New case opened'],
  ['Verified closure', 'Actual times, reason code, systems agree', '', ''],
];

const body = (top) => {
  let svg = '';
  let y = top + 10;
  const rowH = 96;
  const gap = 30;
  const boxW = 640;
  const failX = PAD + boxW + 80;
  const failW = PAD + IW - failX;
  steps.forEach(([t, d, ft, fr], i) => {
    const last = i === steps.length - 1;
    svg += rect(PAD, y, boxW, rowH, { fill: last ? C.okSoft : C.paper, stroke: last ? C.ok : C.border, sw: last ? 3 : 2, r: 16 });
    svg += numCircle(PAD + 46, y + rowH / 2, i + 1, { r: 24, fill: last ? C.ok : C.brand });
    svg += text(PAD + 90, y + 42, t, { size: 25, weight: 700 });
    svg += text(PAD + 90, y + 74, d, { size: 19, fill: C.muted });
    if (ft) {
      svg += arrow(PAD + boxW + 4, y + rowH / 2, failX - 6, y + rowH / 2, { stroke: C.brand });
      svg += rect(failX, y + 6, failW, rowH - 12, { fill: C.brandSoft, stroke: C.brandSoft, r: 14 });
      svg += text(failX + 20, y + 42, ft, { size: 21, weight: 700, fill: C.brand });
      svg += text(failX + 20, y + 70, fr, { size: 18, fill: C.ink });
    }
    if (!last) svg += arrow(PAD + 46, y + rowH + 3, PAD + 46, y + rowH + gap - 3);
    y += rowH + gap;
  });
  svg += rect(PAD, y, IW, 100, { fill: C.secondary, stroke: C.secondary, r: 14 });
  svg += text(PAD + 28, y + 43, 'A proposed slot is not a booked slot', { size: 25, weight: 700 });
  svg += text(PAD + 28, y + 77, 'Confirmed means the carrier accepted and the scheduling system shows the change.', { size: 21, fill: C.muted });
  y += 100;
  return { svg, height: y - top };
};
const head = { kicker: 'Dock appointment exception workflow', title: 'From appointment event to verified closure', subtitle: 'Nine steps. A side route keeps the case open with an owner; nothing closes by itself.' };
const measure = body(frame({ w: W, ...head, h: 1000 }).top);
const workflowH = Math.ceil(frame({ w: W, ...head, h: 1000 }).top + measure.height + 130);
const workflow = { h: workflowH, svg: () => { const f = frame({ w: W, ...head, h: workflowH }); return f.svg(body(f.top).svg); } };

/** A trailer seen from above, nose pointing down (backed into a door above it). */
function trailer(x, y, { fill = C.paper, stroke = C.muted, w = 46, h = 118 } = {}) {
  return rect(x, y, w, h, { fill, stroke, sw: 2, r: 4 }) + rect(x + 5, y + h + 3, w - 10, 26, { fill: stroke, stroke, sw: 0, r: 6 });
}

/** Plan view of a fictional receiving dock on a 1280x420 field (no background). */
function plan() {
  const label = (x, y, s, o = {}) => text(x, y, s, { size: 17, weight: 700, fill: C.muted, ...o });
  let s = '';
  // Building with eight dock doors along its lower wall.
  s += rect(40, 28, 860, 74, { fill: C.paper, stroke: C.border, sw: 2, r: 8 });
  s += label(60, 60, 'WAREHOUSE · RECEIVING DOCK');
  const doorX = (i) => 70 + i * 104;
  for (let i = 0; i < 8; i++) {
    const x = doorX(i);
    const conflict = i === 6;
    s += rect(x, 92, 62, 20, { fill: conflict ? C.brand : C.ink, stroke: conflict ? C.brand : C.ink, sw: 0, r: 3 });
    s += text(x + 31, 84, `Door ${i + 1}`, { size: 15, weight: 700, fill: conflict ? C.brand : C.muted, anchor: 'middle' });
  }
  // Trailers backed into doors 1, 2, 4 and 5.
  [0, 1, 3, 4].forEach((i) => { s += trailer(doorX(i) + 8, 116); });
  // Door 7: two appointments in the same hour.
  s += rect(doorX(6) - 34, 126, 130, 76, { fill: C.brandSoft, stroke: C.brand, sw: 2, r: 12 });
  s += text(doorX(6) + 31, 154, 'Door conflict', { size: 17, weight: 700, fill: C.brand, anchor: 'middle' });
  s += text(doorX(6) + 31, 177, '2 loads, 10:00', { size: 15, fill: C.ink, anchor: 'middle' });
  s += text(doorX(6) + 31, 194, 'Owner: dock lead', { size: 13, fill: C.muted, anchor: 'middle' });
  // Yard with one waiting trailer.
  s += `<rect x="40" y="290" width="860" height="96" rx="10" fill="none" stroke="${C.border}" stroke-width="2" stroke-dasharray="8 6"/>`;
  s += label(60, 318, 'YARD');
  s += `<g transform="translate(250,304)">${rect(0, 0, 118, 44, { fill: C.paper, stroke: C.muted, sw: 2, r: 4 })}${rect(121, 8, 26, 28, { fill: C.muted, stroke: C.muted, sw: 0, r: 6 })}</g>`;
  s += text(309, 372, 'Early arrival, waiting', { size: 15, fill: C.ink, anchor: 'middle' });
  // Gate and check-in.
  s += rect(940, 290, 120, 96, { fill: C.paper, stroke: C.ink, sw: 2, r: 10 });
  s += text(1000, 330, 'GATE', { size: 18, weight: 700, anchor: 'middle' });
  s += text(1000, 356, 'Check-in', { size: 16, fill: C.muted, anchor: 'middle' });
  // Late truck on the road, heading for the gate.
  s += `<path d="M 1240 338 H 1070" fill="none" stroke="${C.brand}" stroke-width="4" stroke-dasharray="10 7"/>`;
  s += `<path d="M 1082 328 L 1066 338 L 1082 348 z" fill="${C.brand}"/>`;
  s += `<g transform="translate(1118,264)">${rect(30, 0, 96, 40, { fill: C.brandSoft, stroke: C.brand, sw: 2, r: 4 })}${rect(0, 6, 26, 28, { fill: C.brand, stroke: C.brand, sw: 0, r: 6 })}</g>`;
  // Exception card for the late truck.
  s += rect(940, 28, 300, 212, { fill: C.paper, stroke: C.border, sw: 2, r: 14 });
  s += pill(958, 44, 'OPEN EXCEPTION', { size: 14 }).svg;
  s += text(958, 106, 'Late arrival notice', { size: 21, weight: 700 });
  s += text(958, 134, 'Booked 9:00, door 7', { size: 17, fill: C.muted });
  s += text(958, 158, 'Carrier ETA 10:30', { size: 17, fill: C.brand, weight: 700 });
  s += text(958, 190, 'New slot: proposed,', { size: 17, fill: C.ink });
  s += text(958, 213, 'not yet confirmed', { size: 17, fill: C.ink });
  // Legend.
  s += rect(470, 45, 18, 18, { fill: C.paper, stroke: C.muted, sw: 2, r: 3 }) + text(496, 60, 'On schedule', { size: 16, fill: C.ink });
  s += rect(620, 45, 18, 18, { fill: C.brandSoft, stroke: C.brand, sw: 2, r: 3 }) + text(646, 60, 'Exception with an owner', { size: 16, fill: C.ink });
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
    const title = textBlock(70, 158, 'Warehouse Dock Appointment Automation', 1060, { size: 46, weight: 700, family: SERIF });
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) + `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + text(70, 204, 'Late trucks, missed slots and door conflicts', { size: 26, fill: C.muted }) +
      rect(50, 236, 1100, 364, { fill: C.secondary, stroke: C.secondary, r: 18 }) +
      `<g transform="translate(60,240) scale(0.845)">${plan()}</g>` + '</svg>';
  },
};

const page = {
  slug: 'blog/warehouse-dock-appointment-exception-automation',
  contentDir: 'content/seo-content/blog-warehouse-dock-appointment-exception-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The dock appointment exception workflow, step by step', w: W, h: workflow.h, svg: workflow.svg, alt: altOf('workflow') },
    { file: 'banner.webp', heading: 'Top of the article', w: banner.w, h: banner.h, svg: banner.svg, alt: altOf('banner') },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Warehouse Dock Appointment Automation, a Clickmasters guide: plan view of a fictional receiving dock with one late truck and one door conflict shown as open exceptions.' },
  ],
};

export default page;
