// scripts/content-images/pages/blog-construction-rfi-management-automation.mjs
// Diagrams for the construction RFI management post (content/blog/construction-rfi-management-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: eight stages from submission to closure (submission, validation, classification, reviewer assignment,
//    response, approval, distribution, closure), each tagged with who performs it, plus the clarification loop and the
//    separate change-management flag.
// 2. example: the fictional RFI-0147 (same facts as the article table).
// No statistics, vendor or company claims. Keep the `height` values in the article file in sync (1920 * h / 1280).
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
  auto: ['Automation', C.paper],
  ai: ['AI assists', C.secondary],
  person: ['Qualified people', C.okSoft],
  manager: ['RFI manager', C.brandSoft],
};

const workflow = compose(
  {
    kicker: 'Construction RFI management',
    title: 'From site question to traceable answer',
    subtitle: 'Automation checks, routes, reminds and distributes. Qualified people answer and approve.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['RFI submission', 'One form; one question; originator’s interpretation', 'auto'],
      ['Validation', 'Required fields, current revision, attachments, duplicates', 'auto'],
      ['Classification', 'Project, location, discipline, spec section', 'ai'],
      ['Reviewer assignment', 'From the project responsibility matrix; due date set', 'manager'],
      ['Response', 'Reviewers answer; reminders and escalation run', 'person'],
      ['Approval', 'One official response selected', 'manager'],
      ['Distribution', 'Affected trades only; acknowledgment tracked', 'auto'],
      ['Closure', 'Criteria met; history and attachments kept', 'manager'],
    ];
    const MW = 760;
    const rowH = 92;
    const gap = 22;
    const tagW = 200;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 44, y + rowH / 2, i + 1, { r: 24 });
      svg += text(PAD + 90, y + 38, t, { size: 24, weight: 700 });
      svg += text(PAD + 90, y + 68, d, { size: 17, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 24, tagW, rowH - 48, { fill, stroke: fill === C.paper ? C.border : 'none', r: 22 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 6, label, { size: 16, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2, bottom: y + rowH });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 44, y + 2, PAD + 44, y + gap - 2);
        y += gap;
      }
    });
    // Clarification loop: Response back to Submission.
    const LX = PAD + MW + 40;
    svg += path(`M ${PAD + MW} ${rows[4].mid} H ${LX + 30} V ${rows[0].mid} H ${PAD + MW + 8}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += arrow(PAD + MW + 20, rows[0].mid, PAD + MW + 4, rows[0].mid, { stroke: C.brand });
    const NX = LX + 50;
    const NW = PAD + IW - NX;
    const note = (yTop, fill, title, body) => {
      const t = textBlock(NX + 16, yTop + 34, title, NW - 32, { size: 18, weight: 700 });
      const b = textBlock(NX + 16, yTop + 34 + t.height + 6, body, NW - 32, { size: 15, fill: C.muted });
      const h = 34 + t.height + 6 + b.height + 16;
      return rect(NX, yTop, NW, h, { fill, stroke: 'none', r: 14 }) + t.svg + b.svg;
    };
    svg += note(rows[1].top, C.brandSoft, 'Clarification loop', 'Questions go back to the originator on the same RFI');
    // Change flag from Approval.
    svg += path(`M ${PAD + MW} ${rows[5].mid} H ${NX - 6}`, { stroke: C.ok, sw: 3 });
    svg += note(rows[5].top - 20, C.okSoft, 'Possible change?', 'Flag to change management. Not an approval');
    y += 40;
    svg += box(PAD, y, IW, 160, 'Answered is not finished.', 'An RFI is done when the official response has reached the field and the record is closed.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Illustrative example',
    title: 'RFI-0147: wall type 3B at level 3',
    subtitle: 'Ridgeline Builders, Harlow & Pine Architects and Delmar Drywall are fictional. Not a client project.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const items = [
      ['Question', 'Does wall type 3B stop at the ceiling or run to the deck? A-501 and detail 7 on A-502 disagree.'],
      ['Validation', 'Cited A-501 rev 2; rev 3 is current. No grid line. Foreman adds rev 3 and grid C-4.'],
      ['Assignment', 'Architect required, structural engineer optional. Due in five working days.'],
      ['Clarification', 'Architect asks for a photo of the ceiling framing; added to the same RFI.'],
      ['Official response', 'Extend 3B to the underside of the deck per detail 7 on A-502 rev 3.'],
      ['Distribution', 'Drywall, framing, ceiling and mechanical trades; superintendent acknowledges.'],
      ['Change flag', 'Drywall sub notes possible added cost: linked potential change, not approved.'],
      ['Closure', 'Criteria met; RFI-0147 closed with its full history.'],
    ];
    const kw = 220;
    items.forEach(([k, v], i) => {
      const lines = textBlock(PAD + kw + 40, 0, v, IW - kw - 64, { size: 18 });
      const h = Math.max(78, lines.height + 40);
      const fill = k === 'Change flag' ? C.okSoft : k === 'Validation' ? C.brandSoft : C.paper;
      svg += rect(PAD, y, IW, h, { fill, stroke: fill === C.paper ? C.border : 'none', r: 14 });
      svg += numCircle(PAD + 36, y + h / 2, i + 1, { r: 20 });
      svg += text(PAD + 70, y + h / 2 + 7, k, { size: 19, weight: 700 });
      svg += textBlock(PAD + kw + 40, y + (h - lines.height) / 2 + 20, v, IW - kw - 64, { size: 18 }).svg;
      y += h + 14;
    });
    y += 16;
    svg += box(PAD, y, IW, 160, 'One question, one official answer.', 'The possible cost goes to change management as a separate record.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Construction RFI Management Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Route the question, record one official answer, get it to the field.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Route', C.secondary],
      ['Answer', C.brandSoft],
      ['Distribute', C.okSoft],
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
  'Construction RFI workflow: eight stages from submission to closure. Submission through one standard form; validation of required fields, references and duplicates; classification by project, location and discipline; reviewer assignment by the project’s responsibility rules; response from the assigned reviewers, with clarification loops back to the originator; approval of one official response by the RFI manager; distribution to the affected trades with acknowledgment tracked; and closure with the full history kept. Automation checks, routes, reminds and distributes. Qualified people answer the technical question and decide the official response. A possible scope, cost or time impact is flagged to the separate change management process.';

const EXAMPLE_ALT =
  'Illustrative RFI-0147 on a fictional building: a drywall foreman asks whether wall type 3B at level 3 stops at the ceiling or runs to the deck because two sheets disagree; validation finds an outdated revision and a missing grid line, which the foreman fixes; the RFI manager assigns the architect and an optional structural reviewer with a five-working-day due date; the architect asks for a photo on the same RFI and answers to extend the wall to the deck; the official response goes to the affected trades with the superintendent acknowledging; a possible added cost is flagged as a separate potential change, not approved; and the RFI is closed with its history.';

const page = {
  slug: 'blog/construction-rfi-management-automation',
  contentDir: 'content/seo-content/blog-construction-rfi-management-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'How construction RFI management automation works', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'example.webp', heading: 'Illustrative example: a drawing clarification on a medical office building', w: W, h: example.h, svg: example.svg, alt: EXAMPLE_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Construction RFI Management Automation, a Clickmasters guide: route, answer, distribute.' },
  ],
};

export default page;
