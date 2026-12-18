// scripts/content-images/pages/blog-ai-meeting-action-item-tracking.mjs
// Diagrams for /blog/ai-meeting-action-item-tracking (content/blog/ai-meeting-action-item-tracking.ts).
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

// 1. The action item flow: main path on the left, the exit paths on the right -------------------
const flow = compose(
  {
    kicker: 'Meeting action item workflow',
    title: 'From meeting discussion to tracked work, with every exit path.',
    subtitle: 'The main path runs down the left. Each step has a defined way out on the right.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Approved notes or transcript', 'The agreed source for this meeting, with date and attendees', 'No approved source yet', 'Nothing extracted; the organizer is asked to confirm'],
      ['Candidates extracted', 'Decisions, actions and open questions, each with its source line', 'Suggestion, idea or condition', 'Kept as a note or question, not a task'],
      ['Owner and date checked', 'Named owner and a calendar date from the discussion', 'Owner unclear or date vague', 'Left blank and sent for review; never guessed'],
      ['Approved', 'Low-risk items pass by rule; others need a person', 'Client promise, money or scope', 'The meeting owner or manager approves'],
      ['Task created and linked', 'One task in the right project, with the meeting reference', 'Matching task already exists', 'Linked or updated instead of duplicated'],
      ['Tracked to done', 'Status read from the task tool before the next meeting', 'Overdue or blocked', 'Carried forward with its history and raised'],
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
    svg += box(PAD, y, IW, 132, 'A proposed action item is not an approved task.', 'AI finds likely commitments; people confirm owners, dates and anything sensitive.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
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
    const title = textBlock(70, 200, 'AI Meeting Action Item Tracking', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Turn meeting decisions into assigned, approved and tracked work.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Extract', C.secondary],
      ['Confirm', C.okSoft],
      ['Track', C.brandSoft],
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
  'Meeting action item workflow: six steps from approved meeting notes to tracking each task to completion, each with its exit path, such as waiting for an approved source, keeping suggestions as notes rather than tasks, leaving unclear owners and dates for review instead of guessing, having a person approve client, money or scope commitments, linking to an existing task instead of creating a duplicate and carrying overdue items forward with their history.';

const page = {
  slug: 'blog/ai-meeting-action-item-tracking',
  contentDir: 'content/seo-content/blog-ai-meeting-action-item-tracking-seo',
  images: [
    { file: 'action-item-flow.webp', heading: 'How AI meeting action item tracking works', w: W, h: flow.h, svg: flow.svg, alt: FLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Meeting Action Item Tracking, a Clickmasters guide: extract, confirm, track.' },
  ],
};

export default page;
