// scripts/content-images/pages/blog-workflow-automation-roi.mjs
// Diagrams for /blog/workflow-automation-roi (content/blog/workflow-automation-roi.ts).
// 1280px canvas for the ~768px article column. Every box repeats the article's own words; no company claims.
// The worked example is illustrative: assumed volumes and prices, labelled as such in the image and the article.
// Keep the `height` values in the article file in sync (generate.mjs prints them).
import { C, frame, box, text, rect, pill, textBlock, decisionChain, table, SERIF } from '../lib.mjs';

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

// 1. The full ledger ------------------------------------------------------------------------
const ledger = compose(
  {
    kicker: 'The full ledger',
    title: 'What goes into workflow automation ROI',
    subtitle: 'Most calculations stop at the build price and the hours saved. The rest still lands on the bill.',
  },
  (top) => {
    let svg = '';
    const gapX = 40;
    const colW = (IW - gapX) / 2;
    const xL = PAD;
    const xR = PAD + colW + gapX;
    let y = top;
    svg += pill(xL, y, 'COSTS', { size: 20, fill: C.secondary, color: C.ink }).svg;
    svg += pill(xR, y, 'BENEFITS', { size: 20 }).svg;
    y += 70;
    const costs = [
      ['Build', 'Design, building, testing, first data load'],
      ['Platform runs', 'Tasks, credits or executions, by volume'],
      ['AI usage', 'Tokens in and out, on every run'],
      ['Human review', 'Time spent checking and fixing AI output'],
      ['Maintenance', 'App changes, new fields, broken logins'],
      ['Failed runs', 'Missed or wrong records, and the clean-up'],
    ];
    const benefits = [
      ['Time saved', 'Hours × the fully loaded cost of an hour'],
      ['Fewer errors', 'Less rework, fewer credit notes'],
      ['Faster response', 'Quicker replies, fewer lost enquiries'],
      ['Capacity', 'Only cash when spending actually drops'],
    ];
    const rh = 160;
    const gap = 18;
    costs.forEach(([t, s], i) => {
      svg += box(xL, y + i * (rh + gap), colW, rh, t, s, { titleSize: 27, subSize: 21, fill: C.secondary, stroke: C.secondary });
    });
    benefits.forEach(([t, s], i) => {
      svg += box(xR, y + i * (rh + gap), colW, rh, t, s, { titleSize: 27, subSize: 21, fill: C.brandSoft, stroke: C.brandSoft });
    });
    const by = y + benefits.length * (rh + gap);
    const formula = box(xR, by, colW, rh * 2 + gap, 'ROI', '(benefits − costs) ÷ costs × 100. Payback = build cost ÷ net monthly benefit.', { titleSize: 27, subSize: 22 });
    svg += formula;
    y += costs.length * (rh + gap) - gap;
    return { svg, height: y - top };
  }
);

// 2. Worked example ---------------------------------------------------------------------------
const example = compose(
  {
    kicker: 'Illustrative example, not a quote',
    title: 'Workflow automation ROI, worked through',
    subtitle: '400 enquiries a month, 6 minutes each by hand. Volumes and prices are assumptions; labour at $46.89 an hour (BLS, June 2026).',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [330, 570, 220],
      columns: ['Line', 'How it is worked out', 'Per month'],
      rows: [
        ['Time today', '400 × 6 min = 40 hours × $46.89', '$1,875.60'],
        ['Time after', '20% exceptions at 3 min (4 h) + 1 h spot checks', '$234.45'],
        ['Labour saved', '$1,875.60 − $234.45', '$1,641.15'],
        ['Platform', 'Assumed plan price', '− $50.00'],
        ['AI usage', '400 runs × $0.02 assumed', '− $8.00'],
        ['Maintenance', '2 hours a month × $46.89', '− $93.78'],
        ['Net benefit', 'Labour saved − running costs', '$1,489.37'],
      ],
      size: 23,
    });
    let svg = t.svg;
    let y = top + t.height + 36;
    const cw = (IW - 40) / 2;
    svg += box(PAD, y, cw, 190, 'If it works as planned', 'Build $6,000 (assumed). Payback ≈ 4 months. First-year ROI ≈ 198%.', { titleSize: 26, subSize: 22, fill: C.brandSoft, stroke: C.brandSoft });
    svg += box(PAD + cw + 40, y, cw, 190, 'If only half the time is saved', 'Net $668.80 a month. Payback ≈ 9 months. First-year ROI ≈ 34%.', { titleSize: 26, subSize: 22, fill: C.secondary, stroke: C.secondary });
    y += 190;
    return { svg, height: y - top };
  }
);

// 3. When it is not worth it -----------------------------------------------------------------
const notWorth = compose(
  {
    kicker: 'Before you build',
    title: 'When workflow automation is not worth it',
    subtitle: 'A yes to any of these means wait, or automate less.',
  },
  (top) => {
    const items = [
      { q: 'Does the task run only a few times a month?', yes: 'Leave it manual', yesNote: 'The build will not pay back' },
      { q: 'Does the process change every few weeks?', yes: 'Fix the process first', yesNote: 'Then measure it again' },
      { q: 'Does every case need fresh judgement?', yes: 'Keep a person on it', yesNote: 'Automate the prep work only' },
      { q: 'Is a wrong output costly and hard to spot?', yes: 'Add a review step', yesNote: 'And count its time as a cost' },
      { q: 'Is payback longer than the process will last?', yes: 'Do not build yet', yesNote: 'Check again when volume grows' },
    ];
    const rowH = 160;
    const gap = 44;
    return { svg: decisionChain({ x: PAD, y: top, w: IW, items, rowH, gap, qW: 540 }), height: items.length * (rowH + gap) - gap };
  }
);

// Open Graph ---------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Workflow Automation ROI', 1060, { size: 66, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'How to calculate it, with platform, AI and review costs included.', 1060, { size: 28, fill: C.muted });
    const y = 400;
    const cw = 500;
    const a = box(70 + cw + 60, y, cw, 175, 'Costs', 'Build, platform runs, AI tokens, review, maintenance.', { titleSize: 34, subSize: 22, fill: C.secondary, stroke: C.secondary });
    const g = box(70, y, cw, 175, 'Benefits', 'Time saved at its full cost, fewer errors, faster replies.', { titleSize: 34, subSize: 22, fill: C.brandSoft, stroke: C.brandSoft });
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) +
      `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + sub.svg + a + g +
      text(70 + cw + 30, y + 102, '−', { size: 48, weight: 700, fill: C.muted, anchor: 'middle' }) +
      `</svg>`
    );
  },
};

const H2 = {
  ledger: 'The costs most ROI calculations leave out',
  example: 'A worked example of workflow automation ROI',
  notWorth: 'When workflow automation is not worth it',
};

const page = {
  slug: 'blog/workflow-automation-roi',
  contentDir: 'content/seo-content/blog-workflow-automation-roi-seo',
  images: [
    { file: 'ledger.webp', heading: H2.ledger, w: W, h: ledger.h, svg: ledger.svg,
      alt: 'What goes into workflow automation ROI. Costs: build; platform runs billed as tasks, credits or executions; AI usage in tokens in and out on every run; human review of AI output; maintenance; failed runs and their clean-up. Benefits: time saved at the fully loaded cost of an hour; fewer errors; faster response; capacity, which is only cash when spending actually drops. ROI equals benefits minus costs, divided by costs, times 100; payback equals build cost divided by net monthly benefit.' },
    { file: 'example.webp', heading: H2.example, w: W, h: example.h, svg: example.svg,
      alt: 'Illustrative workflow automation ROI example with assumed volumes and prices: 400 enquiries a month at 6 minutes each is 40 hours, or $1,875.60 at $46.89 an hour; after automation, exceptions and spot checks take 5 hours, or $234.45; labour saved is $1,641.15; minus $50 platform, $8 AI usage and $93.78 maintenance gives a net benefit of $1,489.37 a month. With a $6,000 build, payback is about 4 months and first-year ROI about 198%; if only half the time is saved, net is $668.80, payback about 9 months and ROI about 34%.' },
    { file: 'not-worth-it.webp', heading: H2.notWorth, w: W, h: notWorth.h, svg: notWorth.svg,
      alt: 'When workflow automation is not worth it: if the task runs only a few times a month, leave it manual; if the process changes every few weeks, fix the process first; if every case needs fresh judgement, keep a person on it and automate the prep work; if a wrong output is costly and hard to spot, add a review step and count its time; if payback is longer than the process will last, do not build yet.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Workflow Automation ROI, a Clickmasters guide: how to calculate it with build, platform runs, AI tokens, review and maintenance costs set against time saved, fewer errors and faster replies.' },
  ],
};

export default page;
