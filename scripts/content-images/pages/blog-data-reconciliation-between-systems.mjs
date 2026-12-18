// scripts/content-images/pages/blog-data-reconciliation-between-systems.mjs
// Diagrams for /blog/data-reconciliation-between-systems (content/blog/data-reconciliation-between-systems.ts).
// 1280px canvas for the article column. No statistics, no thresholds, no vendor names, no customer data, no company
// claims. Keep the `height` values in the article file in sync (1920 * h / 1280; generate.mjs prints the files).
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

// 1. Four checks, cheapest first ----------------------------------------------------------------------------------
const checks = compose(
  {
    kicker: 'Data reconciliation between systems',
    title: 'Four checks, cheapest first.',
    subtitle: 'Counts and totals size the problem. Presence and field checks find each record.',
  },
  (top) => {
    let svg = '';
    const rows = [
      ['Count check', 'How many records in scope does each system hold, with the same filter?', 'Finds: a gap and its rough size', C.secondary],
      ['Totals check', 'Do sums that both systems hold agree, such as seats or stock units?', 'Finds: value changes counts miss', C.secondary],
      ['Presence check', 'Join on stored cross-reference IDs. What is in A but not B, and in B but not A?', 'Finds: missed creates, deletes, broken links', C.brandSoft],
      ['Field check', 'On matched pairs, compare owned fields after normalizing and mapping.', 'Finds: wrong status, plan, seats, contact', C.okSoft],
    ];
    const rowH = 150;
    const gap = 30;
    const leftW = 700;
    const g = 30;
    const rightW = IW - leftW - g;
    let y = top + 10;
    rows.forEach(([t, d, out, fill], i) => {
      svg += rect(PAD, y, leftW, rowH, { fill, stroke: 'none', r: 14 });
      svg += numCircle(PAD + 40, y + 46, i + 1, { r: 22 });
      svg += text(PAD + 80, y + 54, t, { size: 26, weight: 700 });
      svg += textBlock(PAD + 80, y + 90, d, leftW - 104, { size: 20, fill: C.muted }).svg;
      const xR = PAD + leftW + g;
      svg += `<line x1="${PAD + leftW}" y1="${y + rowH / 2}" x2="${xR}" y2="${y + rowH / 2}" stroke="${C.brand}" stroke-width="3" stroke-dasharray="6 6"/>`;
      svg += rect(xR, y, rightW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      const tb = textBlock(xR + 24, 0, out, rightW - 48, { size: 21, weight: 700, fill: C.brand });
      svg += textBlock(xR + 24, y + (rowH - tb.height) / 2 + 20, out, rightW - 48, { size: 21, weight: 700, fill: C.brand }).svg;
      y += rowH;
      if (i < rows.length - 1) {
        svg += arrow(PAD + 200, y + 4, PAD + 200, y + gap - 6);
        y += gap;
      }
    });
    y += 40;
    svg += box(PAD, y, IW, 150, 'Records changed inside the settle window wait for the next run.', 'A difference that is still there next time is real. One that disappears was in transit.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 150;
    return { svg, height: y - top };
  }
);

// 2. The scheduled reconciliation job ------------------------------------------------------------------------------
const job = compose(
  {
    kicker: 'Automated reconciliation',
    title: 'A scheduled reconciliation job in eight steps.',
    subtitle: 'Only approved classes are repaired automatically. Everything else reaches a named person.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Extract', 'Both systems, one cutoff'],
      ['Normalize', 'Formats and status maps'],
      ['Compare', 'Counts, totals, presence, fields'],
      ['Hold', 'In-transit records wait'],
      ['Classify', 'Each difference gets a cause'],
      ['Repair', 'Approved classes, from the owner'],
      ['Queue', 'The rest, with an owner'],
      ['Report', 'Match rate, age, causes'],
    ];
    const cols = 4;
    const gap = 26;
    const colW = (IW - gap * (cols - 1)) / cols;
    const stepH = 150;
    const rowGap = 70;
    steps.forEach(([t, d], i) => {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const x = PAD + c * (colW + gap);
      const y = top + 10 + r * (stepH + rowGap);
      const fill = i === 5 ? C.okSoft : i === 6 ? C.brandSoft : C.secondary;
      svg += rect(x, y, colW, stepH, { fill, stroke: 'none', r: 14 });
      svg += numCircle(x + 34, y + 38, i + 1, { r: 20 });
      svg += text(x + 66, y + 46, t, { size: 24, weight: 700 });
      svg += textBlock(x + 24, y + 92, d, colW - 48, { size: 19, fill: C.muted }).svg;
      if (c < cols - 1) svg += arrow(x + colW + 2, y + stepH / 2, x + colW + gap - 2, y + stepH / 2);
    });
    const yTurn = top + 10 + stepH;
    svg += arrow(PAD + IW - colW / 2, yTurn + 4, PAD + IW - colW / 2, yTurn + 26);
    svg += `<path d="M ${PAD + IW - colW / 2} ${yTurn + 30} L ${PAD + colW / 2} ${yTurn + 30}" stroke="${C.brand}" stroke-width="3" fill="none" stroke-dasharray="6 6"/>`;
    svg += arrow(PAD + colW / 2, yTurn + 30, PAD + colW / 2, yTurn + rowGap - 4);
    let y = top + 10 + 2 * stepH + rowGap + 40;
    svg += box(PAD, y, IW, 170, 'Repairs run from the system that owns each field.', 'Writes are safe to repeat, skip the usual follow-up automations and are logged with both values.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Data Reconciliation Between Systems', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Find the records your syncs missed, tell real breaks from records in transit, and repair from the owning system.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Compare', C.secondary],
      ['Classify', C.brandSoft],
      ['Repair', C.okSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 110, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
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

const CHECKS_ALT =
  'The four reconciliation checks, run in order: a count check compares how many records each system holds in scope; a totals check compares sums such as seats or stock units; a presence check lists records in system A but not B and in B but not A, using stored cross-reference IDs; a field check compares owned fields on matched pairs after normalization. Records changed inside the settle window are held for the next run instead of being reported.';
const JOB_ALT =
  'An automated reconciliation job in eight steps: extract both systems as of one cutoff using changed-since queries plus a periodic full ID list; normalize values and map statuses; compare counts, totals, presence and fields; hold records inside the settle window for the next run; classify each difference; repair approved classes from the owning system with idempotent, logged writes; send everything else to an exception queue with an owner; report match rate, open exceptions by age and recurring causes.';

const page = {
  slug: 'blog/data-reconciliation-between-systems',
  contentDir: 'content/seo-content/blog-data-reconciliation-between-systems-seo',
  images: [
    { file: 'four-checks.webp', heading: 'How to reconcile data between two systems: four checks', w: W, h: checks.h, svg: checks.svg, alt: CHECKS_ALT },
    { file: 'reconciliation-job.webp', heading: 'Automated data reconciliation, step by step', w: W, h: job.h, svg: job.svg, alt: JOB_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Data Reconciliation Between Systems, a Clickmasters guide: compare, classify, repair.' },
  ],
};

export default page;
