// scripts/content-images/pages/blog-construction-submittal-management-automation.mjs
// Diagrams for the construction submittal management post (content/blog/construction-submittal-management-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: nine stages from specification review to field and procurement distribution, each tagged with who
//    performs it, plus the revision loop and the closeout record.
// 2. example: the fictional submittal 23 74 00-1 (same facts as the article table).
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
  ai: ['AI drafts', C.secondary],
  person: ['Reviewers', C.okSoft],
  manager: ['Submittal manager', C.brandSoft],
  sub: ['Subcontractor', C.paper],
};

const workflow = compose(
  {
    kicker: 'Construction submittal management',
    title: 'From specification to approved material',
    subtitle: 'Automation extracts, checks, routes and distributes. Authorized reviewers decide.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Specification review', 'Draft requirements with section and paragraph', 'ai'],
      ['Submittal register', 'IDs, reviewers, need dates; confirmed by a person', 'manager'],
      ['Contractor submission', 'One channel; register ID on every file', 'sub'],
      ['Completeness check', 'Attachments, references, forms, revision', 'auto'],
      ['Reviewer routing', 'From the project’s rules; due date set', 'manager'],
      ['Technical review', 'Comments and markups; reminders run', 'person'],
      ['Revision', 'New revision number; history kept', 'sub'],
      ['Approval action', 'Recorded by the authorized reviewer', 'person'],
      ['Field and procurement', 'Current set published; superseded withdrawn', 'auto'],
    ];
    const MW = 790;
    const rowH = 92;
    const gap = 22;
    const tagW = 210;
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
    const LX = PAD + MW + 36;
    const NX = LX + 46;
    const NW = PAD + IW - NX;
    const note = (yTop, fill, title, body) => {
      const t = textBlock(NX + 14, yTop + 32, title, NW - 28, { size: 18, weight: 700 });
      const b = textBlock(NX + 14, yTop + 32 + t.height + 6, body, NW - 28, { size: 15, fill: C.muted });
      const h = 32 + t.height + 6 + b.height + 14;
      return rect(NX, yTop, NW, h, { fill, stroke: 'none', r: 14 }) + t.svg + b.svg;
    };
    // Incomplete package: back to the subcontractor.
    svg += path(`M ${PAD + MW} ${rows[3].mid} H ${LX + 20} V ${rows[2].mid} H ${PAD + MW + 8}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += arrow(PAD + MW + 18, rows[2].mid, PAD + MW + 4, rows[2].mid, { stroke: C.brand });
    svg += note(rows[2].top + 10, C.brandSoft, 'Incomplete?', 'Returned with a list of missing items');
    // Revision loop: back to completeness.
    svg += path(`M ${PAD + MW} ${rows[6].mid} H ${LX + 20} V ${rows[3].bottom + 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += arrow(LX + 20, rows[3].bottom + 20, LX + 20, rows[3].bottom + 4, { stroke: C.brand });
    svg += note(rows[6].top - 6, C.brandSoft, 'Revise and resubmit', 'Same reviewers; comments checked');
    // Closeout from field distribution.
    svg += path(`M ${PAD + MW} ${rows[8].mid} H ${NX - 6}`, { stroke: C.ok, sw: 3 });
    svg += note(rows[8].top - 6, C.okSoft, 'Closeout record', 'Warranties, O&M, certificates linked');
    y += 40;
    svg += box(PAD, y, IW, 160, 'A recorded action is not the finish line.', 'The submittal is done when the current approved set is in use and the closeout record is filed.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Illustrative example',
    title: 'Submittal 23 74 00-1: rooftop units',
    subtitle: 'Cedar Point Builders, Ironline Mechanical and Kessler Engineering are fictional. Not a client project.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const items = [
      ['Extraction', 'Six requirements found and linked to their paragraphs; confirmed by the project engineer.'],
      ['Register', 'Needed on site week 30, 16-week lead time: approval by week 12, submit by week 8.'],
      ['Submission', 'Ironline Mechanical uploads through the portal with the register ID and RTU tags.'],
      ['Completeness', 'Sound data and factory test report missing: returned the same day with a list.'],
      ['Routing', 'Mechanical and structural engineers required; architect copied for roof coordination.'],
      ['Review', 'Kessler Engineering: revise and resubmit. Economizer option not shown.'],
      ['Revision', '23 74 00-1.1 adds the economizer; first submission kept and marked superseded.'],
      ['Action', 'Approved as noted: confirm the low-ambient kit with the order.'],
      ['Distribution', 'Project manager releases the order; current set to procurement and the field.'],
      ['Closeout', 'Warranty and O&M manuals tracked as open closeout items.'],
    ];
    const kw = 220;
    items.forEach(([k, v], i) => {
      const lines = textBlock(PAD + kw + 40, 0, v, IW - kw - 64, { size: 18 });
      const h = Math.max(78, lines.height + 40);
      const fill = k === 'Action' ? C.okSoft : k === 'Completeness' || k === 'Review' ? C.brandSoft : C.paper;
      svg += rect(PAD, y, IW, h, { fill, stroke: fill === C.paper ? C.border : 'none', r: 14 });
      svg += numCircle(PAD + 36, y + h / 2, i + 1, { r: 20 });
      svg += text(PAD + 70, y + h / 2 + 7, k, { size: 19, weight: 700 });
      svg += textBlock(PAD + kw + 40, y + (h - lines.height) / 2 + 20, v, IW - kw - 64, { size: 18 }).svg;
      y += h + 14;
    });
    y += 16;
    svg += box(PAD, y, IW, 160, 'Two versions, one recorded action.', 'The reviewed first version stays in the record; only the current set reaches the field.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Construction Submittal Management Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From specification requirements to approved materials in the field.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Register', C.secondary],
      ['Review', C.brandSoft],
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
  'Construction submittal workflow in nine stages. 1. Specification review: AI drafts requirements with source references. 2. Submittal register: the submittal manager confirms IDs and need dates. 3. Contractor submission through one channel. 4. Completeness check by automation against the register. Incomplete packages go back with a list. 5. Reviewer routing by the project’s rules. 6. Technical review by qualified reviewers. 7. Revision: a new revision number, with history kept, then back to the completeness check. 8. Approval action recorded by the authorized reviewer. 9. Field and procurement: the current approved set is published and superseded versions are withdrawn. Closeout records are linked from approved items. Automation extracts, checks, routes, reminds and distributes. Approval stays with the authorized reviewers.';

const EXAMPLE_ALT =
  'Illustrative submittal 23 74 00-1 for three packaged rooftop units on a fictional school addition. Six requirements are extracted and confirmed. The register works back from a week-30 on-site date and a 16-week lead time to a week-8 submit date. The subcontractor uploads the package. The completeness check finds sound data and a factory test report missing, and the package goes back with a list. The complete package goes to the mechanical and structural engineers. The engineer returns revise and resubmit, because the economizer option is missing. Revision 23 74 00-1.1 adds it, and the first version is kept. The engineer records approved as noted. The project manager releases the order, and the current set goes to procurement and the field. Warranty and O&M manuals stay open for closeout.';

const page = {
  slug: 'blog/construction-submittal-management-automation',
  contentDir: 'content/seo-content/blog-construction-submittal-management-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The complete construction submittal automation workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'example.webp', heading: 'Illustrative example: a rooftop unit submittal on a school addition', w: W, h: example.h, svg: example.svg, alt: EXAMPLE_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Construction Submittal Management Automation, a Clickmasters guide: register, review, distribute.' },
  ],
};

export default page;
