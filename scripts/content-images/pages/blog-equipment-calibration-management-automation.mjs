// scripts/content-images/pages/blog-equipment-calibration-management-automation.mjs
// Diagrams for the equipment calibration management automation post
// (content/blog/equipment-calibration-management-automation.ts). 1280px canvas for the article column.
// 1. workflow: twelve stages on the left, each tagged with who does it; on the right, what never makes an instrument
//    ready for use and what qualified people decide. Footer: a certificate on file is not a reviewed result.
// 2. oot: the out-of-tolerance lookback window (last acceptable result to failed as-found result) and the response steps,
//    separating "potentially affected" records from "confirmed affected" decisions.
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
  quality: ['Quality', C.secondary],
  rules: ['Rules', C.paper],
  integration: ['Integration', C.paper],
  ai: ['AI + rules', C.brandSoft],
  tech: ['Technician / lab', C.okSoft],
  reviewer: ['Reviewer', C.okSoft],
  qualified: ['Qualified people', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Equipment calibration management automation',
    title: 'From due date to controlled return to service',
    subtitle: 'The workflow tracks, reminds, routes and records. Qualified people review, assess and authorize.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Register the equipment', 'Unique ID, owner, location, intended use', 'integration'],
      ['Define requirements', 'Range, criteria, procedure, interval basis', 'quality'],
      ['Schedule and remind', 'Due soon, due, overdue: status follows', 'rules'],
      ['Request and dispatch', 'Internal technician or external lab', 'rules'],
      ['Calibrate', 'As-found, adjust if needed, as-left', 'tech'],
      ['Collect the certificate', 'Matched to the right equipment ID', 'ai'],
      ['Review results', 'Against approved acceptance criteria', 'reviewer'],
      ['Update status', 'Only from an approved review outcome', 'rules'],
      ['Handle out-of-tolerance', 'Restrict use, find linked records', 'qualified'],
      ['Repair and recalibrate', 'A new event in the history', 'tech'],
      ['Authorize return to service', 'Designated person, after review', 'qualified'],
      ['Keep history and report', 'Events, changes, decisions', 'integration'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 88;
    const gap = 16;
    const tagW = 200;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 38, t, { size: 24, weight: 700 });
      svg += text(PAD + 84, y + 69, d, { size: 18, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 21, tagW, rowH - 42, { fill, stroke: fill === C.paper ? C.border : 'none', r: 24 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 16, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    const tH = 56;
    const kTop = rows[3].top + 40;
    const notReady = ['A lab completion notice', 'A certificate on file', 'A closed repair task', 'An AI summary'];
    svg += text(EX, kTop - 16, 'Never “ready for use” alone', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    notReady.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[8].top + 10;
    const people = ['Result acceptance', 'Impact on past work', 'Product disposition', 'Return to service'];
    svg += text(EX, oTop - 16, 'Decided by qualified people', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    people.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[8].mid, EX - 6, rows[8].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'A certificate on file is not a reviewed result.', 'Status changes only after a designated reviewer accepts the results against the approved criteria.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const oot = compose(
  {
    kicker: 'Out-of-tolerance response',
    title: 'Finding the work that may be affected',
    subtitle: 'The workflow finds linked records. Qualified people decide what, if anything, was affected.',
  },
  (top) => {
    let svg = '';
    // Timeline: last acceptable result -> failed as-found result.
    let y = top + 20;
    const tlH = 260;
    svg += rect(PAD, y, IW, tlH, { fill: C.paper, stroke: C.border, r: 14 });
    const x1 = PAD + 170;
    const x2 = PAD + IW - 170;
    const ly = y + 120;
    svg += `<rect x="${x1}" y="${ly - 34}" width="${x2 - x1}" height="68" rx="10" fill="${C.brandSoft}"/>`;
    svg += `<line x1="${x1}" y1="${ly}" x2="${x2}" y2="${ly}" stroke="${C.ink}" stroke-width="4"/>`;
    svg += `<circle cx="${x1}" cy="${ly}" r="16" fill="${C.ok}"/>`;
    svg += `<circle cx="${x2}" cy="${ly}" r="16" fill="${C.brand}"/>`;
    svg += text(x1, y + 52, 'Last acceptable result', { size: 20, weight: 700, anchor: 'middle' });
    svg += text(x2, y + 52, 'Failed as-found result', { size: 20, weight: 700, anchor: 'middle' });
    const ticks = 7;
    for (let i = 1; i <= ticks; i += 1) {
      const tx = x1 + ((x2 - x1) * i) / (ticks + 1);
      svg += `<rect x="${tx - 9}" y="${ly - 22}" width="18" height="44" rx="4" fill="${C.paper}" stroke="${C.brand}" stroke-width="3"/>`;
    }
    svg += text((x1 + x2) / 2, ly + 72, 'Lookback window: every record that used this instrument', { size: 20, weight: 700, anchor: 'middle', fill: C.brand });
    svg += text((x1 + x2) / 2, ly + 102, 'batches, inspections, tests, jobs = potentially affected', { size: 18, anchor: 'middle', fill: C.muted });
    y += tlH + 36;
    const items = [
      ['Record the failed result', 'As-found values, criteria, certificate', 'Reviewer'],
      ['Restrict use', 'Your quarantine or do-not-use procedure', 'Equipment owner'],
      ['Find the lookback window', 'Last acceptable calibration or check', 'Workflow query'],
      ['List linked records', 'Potentially affected, not yet judged', 'Workflow query'],
      ['Assess the impact', 'Measurement need vs size of the error', 'Qualified people'],
      ['Decide and act', 'Disposition, corrective action, follow-up', 'Authorized people'],
      ['Verify and release', 'Recalibrated, reviewed, authorized', 'Designated person'],
    ];
    const bh = 92;
    const gap = 18;
    items.forEach(([t, d, who], i) => {
      const last = i === items.length - 1;
      const human = /people|person|Reviewer|owner/.test(who);
      svg += rect(PAD, y, IW, bh, { fill: last ? C.okSoft : C.paper, stroke: last ? C.okSoft : C.border, r: 14 });
      svg += numCircle(PAD + 42, y + bh / 2, i + 1, { r: 22 });
      svg += text(PAD + 86, y + 40, t, { size: 24, weight: 700 });
      svg += text(PAD + 86, y + 72, d, { size: 18, fill: C.muted });
      svg += rect(PAD + IW - 260, y + 24, 235, bh - 48, { fill: human ? C.okSoft : C.secondary, stroke: last ? C.paper : 'none', r: 22 });
      svg += text(PAD + IW - 142, y + bh / 2 + 7, who, { size: 17, weight: 700, anchor: 'middle' });
      y += bh;
      if (!last) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    y += 40;
    svg += box(PAD, y, IW, 170, 'Potentially affected is not confirmed affected.', 'A query can list every linked record. Only a documented technical assessment can say whether any result was wrong.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Equipment Calibration Management Automation', 1060, { size: 54, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Due dates, certificate review, out-of-tolerance response and controlled return to service.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Track', C.secondary],
      ['Review', C.brandSoft],
      ['Authorize', C.okSoft],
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
  'Equipment calibration management workflow in twelve stages: integration registers the equipment with a unique ID, owner, location and intended use; quality defines calibration requirements, including range, acceptance criteria, procedure and the basis for the interval; rules schedule and remind, with status following due soon, due and overdue; rules create the request and dispatch to an internal technician or external lab; the technician or lab calibrates, recording as-found results, adjusting if needed and recording as-left results; AI and rules collect the certificate and match it to the right equipment ID; a reviewer reviews results against the approved acceptance criteria; rules update status only from an approved review outcome; qualified people handle out-of-tolerance results, with use restricted and linked records found; the technician repairs and recalibrates as a new event in the history; qualified people authorize return to service after review; and integration keeps the history of events, changes and decisions and produces reports. Never ready for use on its own: a lab completion notice, a certificate on file, a closed repair task or an AI summary. Decided by qualified people: result acceptance, impact on past work, product disposition and return to service. A certificate on file is not a reviewed result.';

const OOT_ALT =
  'Out-of-tolerance response and lookback window for a failed instrument: a timeline runs from the last acceptable result to the failed as-found result, and every batch, inspection, test or job that used the instrument in that lookback window is potentially affected. Seven steps follow: the reviewer records the failed result with as-found values, criteria and certificate; the equipment owner restricts use under the quarantine or do-not-use procedure; a workflow query finds the lookback window from the last acceptable calibration or check; a workflow query lists linked records as potentially affected, not yet judged; qualified people assess the impact by comparing the measurement need with the size of the error; authorized people decide disposition, corrective action and follow-up; and a designated person verifies recalibration and review before authorizing release. Potentially affected is not confirmed affected: a query can list every linked record, but only a documented technical assessment can say whether any result was wrong.';

const page = {
  slug: 'blog/equipment-calibration-management-automation',
  contentDir: 'content/seo-content/blog-equipment-calibration-management-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Equipment calibration workflow from due date to return to service', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'oot.webp', heading: 'Out-of-tolerance lookback window and response', w: W, h: oot.h, svg: oot.svg, alt: OOT_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Equipment Calibration Management Automation, a Clickmasters guide: track, review, authorize.' },
  ],
};

export default page;
