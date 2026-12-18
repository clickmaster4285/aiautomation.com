// scripts/content-images/pages/blog-contract-obligation-tracking.mjs
// Diagrams for /blog/contract-obligation-tracking (content/blog/contract-obligation-tracking.ts).
// 1280px canvas for the article column. No statistics, no weights or thresholds, no vendor names, no customer data, no
// company claims. Keep the `height` value in the article file in sync (1920 * h / 1280; generate.mjs prints the files).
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

// Text block centred vertically in a row of height h starting at top.
function midText(x, top, h, str, maxW, opts) {
  const probe = textBlock(x, 0, str, maxW, opts);
  const first = top + (h - probe.height) / 2 + opts.size * 0.95;
  return textBlock(x, first, str, maxW, opts).svg;
}

// 1. The obligation loop: main path on the left, the exit paths on the right -------------------
const flow = compose(
  {
    kicker: 'Contract obligation tracking workflow',
    title: 'From signed contract to evidenced obligation, with every exit path.',
    subtitle: 'The main path runs down the left. Each step has a defined way out on the right.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Obligations captured', 'Each duty, date and notice period logged with a link to its clause', 'Wording is unclear or conflicting', 'Sent to the contract owner or legal to interpret'],
      ['Owner assigned', 'One named person accountable for each obligation', 'No owner accepts it', 'Escalated to the contract owner; not left blank'],
      ['Dates calculated', 'Due dates, notice deadlines and review dates set from the clause', 'Business days or a missing start date', 'A person confirms the date before it is saved'],
      ['Reminders sent', 'Lead time set by how much work the action needs', 'No response before the deadline', 'Escalated to the backup owner and the manager'],
      ['Evidence recorded', 'Proof of completion attached to the obligation', 'Late, partial or disputed delivery', 'Logged as an issue; a person decides the response'],
      ['Status reported', 'Open, due, overdue and at-risk items in one view', 'Data in the source system changed', 'Register re-synced and the change logged'],
    ];
    const leftW = 560;
    const gap = 30;
    const rightW = IW - leftW - gap;
    const rowH = 132;
    const rowGap = 40;
    const xR = PAD + leftW + gap;
    svg += text(PAD, top + 22, 'MAIN PATH', { size: 19, weight: 700, fill: C.ok });
    svg += text(xR, top + 22, 'WHEN THIS HAPPENS', { size: 19, weight: 700, fill: C.brand });
    let y = top + 44;
    steps.forEach(([title, detail, when, then], i) => {
      svg += rect(PAD, y, leftW, rowH, { fill: C.okSoft, stroke: 'none', r: 14 });
      svg += numCircle(PAD + 40, y + 44, i + 1, { r: 22 });
      svg += text(PAD + 78, y + 52, title, { size: 25, weight: 700 });
      svg += textBlock(PAD + 78, y + 86, detail, leftW - 100, { size: 20, fill: C.muted }).svg;
      svg += `<line x1="${PAD + leftW}" y1="${y + rowH / 2}" x2="${xR}" y2="${y + rowH / 2}" stroke="${C.brand}" stroke-width="3" stroke-dasharray="6 6"/>`;
      svg += rect(xR, y, rightW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += textBlock(xR + 24, y + 42, when, rightW - 48, { size: 21, weight: 700, fill: C.brand }).svg;
      svg += midText(xR + 24, y + 56, rowH - 64, then, rightW - 48, { size: 20, fill: C.ink });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + leftW / 2, y + 4, PAD + leftW / 2, y + rowGap - 6);
        y += rowGap;
      }
    });
    y += 34;
    svg += box(PAD, y, IW, 132, 'A reminder is not the same as an action.', 'Every obligation needs an owner, a date that was checked and evidence that it was done.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 132;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Contract Obligation Tracking', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Monitor deliverables, deadlines and renewal notice periods after signing.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Register', C.secondary],
      ['Owner and date', C.okSoft],
      ['Evidence', C.brandSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 120, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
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

const FLOW_ALT =
  'Contract obligation tracking workflow: six steps from capturing obligations to reporting status, each with its exit path, such as sending unclear wording to the contract owner or legal, escalating unowned obligations, having a person confirm calculated dates, escalating missed deadlines, logging disputed delivery as an issue for a person to decide and re-syncing the register when source data changes.';

const page = {
  slug: 'blog/contract-obligation-tracking',
  contentDir: 'content/seo-content/blog-contract-obligation-tracking-seo',
  images: [
    { file: 'obligation-flow.webp', heading: 'An automated contract obligation tracking workflow', w: W, h: flow.h, svg: flow.svg, alt: FLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Contract Obligation Tracking, a Clickmasters guide: register, owner and date, evidence.' },
  ],
};

export default page;
