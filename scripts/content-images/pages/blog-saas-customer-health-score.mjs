// scripts/content-images/pages/blog-saas-customer-health-score.mjs
// Diagrams for /blog/saas-customer-health-score (content/blog/saas-customer-health-score.ts).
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

// 1. The health score loop: main path on the left, the exit paths on the right --------------------
const flow = compose(
  {
    kicker: 'Customer health score workflow',
    title: 'From account signals to action, with every exit path.',
    subtitle: 'The main path runs down the left. Each step has a defined way out on the right.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Signals collected', 'Usage, support, relationship and billing data, each with source and date', 'Data missing or out of date', 'Marked as unknown, not scored as unhealthy'],
      ['Score calculated', 'Fixed, documented rules; the reasons are shown next to the score', 'A rule needs changing', 'Change agreed by the score owner, then re-tested'],
      ['Band and trend checked', 'Current band plus any sharp drop against the account’s own baseline', 'Sudden drop inside a healthy band', 'Flagged for review anyway'],
      ['Owner reviews the evidence', 'The account manager checks the reasons before acting', 'Reasons do not match reality', 'Marked as a false alarm and fed back to the model'],
      ['Playbook action taken', 'The response agreed for that band and that reason', 'Discount, contract or commercial promise', 'Decided by people with that authority'],
      ['Outcome recorded', 'Renewed, expanded, contracted or churned, against the score history', 'Score and outcome disagree', 'Weights and thresholds reviewed in the next back-test'],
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
    svg += box(PAD, y, IW, 132, 'A score is useful only if it changes what someone does.', 'Signals, validation and an owned response matter more than the colour of the label.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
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
    const title = textBlock(70, 200, 'SaaS Customer Health Score', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Measure account health, validate the score and act on renewal risk.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Signals', C.secondary],
      ['Score and validate', C.okSoft],
      ['Owned action', C.brandSoft],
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
  'Customer health score workflow: six steps from collecting account signals to recording the renewal outcome, each with its exit path, such as marking missing data as unknown, re-testing rule changes, flagging sudden drops, recording false alarms, leaving commercial decisions to people and reviewing weights when scores and outcomes disagree.';

const page = {
  slug: 'blog/saas-customer-health-score',
  contentDir: 'content/seo-content/blog-saas-customer-health-score-seo',
  images: [
    { file: 'health-score-flow.webp', heading: 'What is a SaaS customer health score?', w: W, h: flow.h, svg: flow.svg, alt: FLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'SaaS Customer Health Score, a Clickmasters guide: signals, score and validate, owned action.' },
  ],
};

export default page;
