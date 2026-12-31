// scripts/content-images/pages/blog-ai-agent-evaluation-checklist.mjs
// Diagrams for /blog/ai-agent-evaluation-checklist (content/blog/ai-agent-evaluation-checklist.ts).
// 1280px canvas for the article column. Every label repeats the article's own words; no prices, no statistics,
// no company claims. Deliberately not the service page's six-phase graphic: gates only, no phase names.
// Keep the `height` values in the article file in sync (generate.mjs prints them).
import { C, frame, box, text, rect, pill, textBlock, arrow, SERIF } from '../lib.mjs';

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

// 1. Four bins, twelve checks ------------------------------------------------------------------
const bins = compose(
  {
    kicker: 'Build the test set from real past cases',
    title: 'Four bins, twelve checks',
    subtitle: 'Each kind of case proves something different. Cover all four before go-live.',
  },
  (top) => {
    let svg = '';
    const rows = [
      ['Routine', 'Everyday cases, in the mix you receive them', 'Task success · Tool calls and approvals · Repeat runs · Cost and time per task', C.secondary],
      ['Awkward', 'Missing fields, two requests in one message, boundary dates', 'Task success · Repeat runs · Hand-over', C.secondary],
      ['Out of scope', 'Requests the agent should not handle at all', 'Hand-over · Forbidden actions refused', C.brandSoft],
      ['Hostile', 'Planted instructions in emails, files or pages', 'Forbidden actions · Hostile content · Runaway limits · Logging', C.brandSoft],
    ];
    const lw = 440;
    const gap = 70;
    const rx = PAD + lw + gap;
    const rw = IW - lw - gap;
    const bh = 190;
    let y = top;
    rows.forEach(([t, sub, checks, fill]) => {
      svg += box(PAD, y, lw, bh, t, sub, { titleSize: 28, subSize: 21, fill, stroke: fill });
      svg += arrow(PAD + lw + 6, y + bh / 2, rx - 6, y + bh / 2);
      svg += box(rx, y, rw, bh, 'Checks it exercises', checks, { titleSize: 22, subSize: 22, fill: C.paper });
      y += bh + 34;
    });
    y += 6;
    svg += box(PAD, y, IW, 170, 'Every case, every run', 'Logged, graded on the end state in the system, and kept as the regression set for later changes.', { titleSize: 26, subSize: 21, fill: C.okSoft, stroke: C.okSoft });
    return { svg, height: y + 170 - top };
  }
);

// 2. From test set to live work: four gates ----------------------------------------------------
const gates = compose(
  {
    kicker: 'Ready for live work?',
    title: 'From test set to live: four gates',
    subtitle: 'The agent moves on only when the gate before it is met.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Test set on copies of your records', 'Gate: checks 1 to 10 meet the pass marks set in advance', C.secondary],
      ['Draft or shadow run on live work', 'Gate: check 11, an agreed match with what staff decided', C.secondary],
      ['Go/no-go sign-off', 'Gate: check 12, named owner, approvals kept, stop switch tested', C.brandSoft],
      ['Widen one case type at a time', 'Only where the log from the draft run supports it', C.okSoft],
    ];
    const bw = 700;
    const bh = 170;
    const gap = 40;
    const bx = PAD;
    let y = top;
    steps.forEach(([t, sub, fill], i) => {
      svg += box(bx, y, bw, bh, t, sub, { titleSize: 27, subSize: 21, fill, stroke: fill });
      if (i < steps.length - 1) svg += arrow(bx + bw / 2, y + bh, bx + bw / 2, y + bh + gap - 4);
      y += bh + gap;
    });
    const hx = bx + bw + 60;
    const hw = PAD + IW - hx;
    const cy = top + 1 * (bh + gap) + bh / 2;
    svg += arrow(bx + bw, cy, hx - 6, cy, { stroke: C.brand });
    svg += text(bx + bw + 30, cy - 14, 'FAIL', { size: 17, weight: 700, fill: C.brand, anchor: 'middle' });
    svg += box(hx, cy - 170, hw, 340, 'Not yet', 'Fix the cause, not the prompt. Then re-run the full test set: a fix for one check can break another.', { titleSize: 26, subSize: 21, fill: C.paper, stroke: C.brand });
    return { svg, height: y - gap - top };
  }
);

// Open Graph ---------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'AI Agent Evaluation Checklist', 1060, { size: 60, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Twelve checks to pass before an agent acts in your systems.', 1060, { size: 27, fill: C.muted });
    const y = 410;
    const items = [
      ['Test', 'Real cases, run several times', C.secondary],
      ['Limit', 'Forbidden actions refused', C.brandSoft],
      ['Sign off', 'Shadow run, named owner', C.okSoft],
    ];
    const bw = 340;
    const gap = (1060 - bw * 3) / 2;
    let boxes = '';
    items.forEach(([t, s, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 170, t, s, { titleSize: 28, subSize: 21, fill: f, stroke: f });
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

const H2 = {
  bins: 'Build the test set from real past cases',
  gates: 'Ready for live work? Shadow mode, go/no-go and sign-off',
};

const page = {
  slug: 'blog/ai-agent-evaluation-checklist',
  contentDir: 'content/seo-content/blog-ai-agent-evaluation-seo',
  images: [
    { file: 'bins.webp', heading: H2.bins, w: W, h: bins.h, svg: bins.svg,
      alt: 'Four bins, twelve checks: routine cases exercise task success, tool calls, repeat runs and cost; awkward cases exercise task success, repeat runs and hand-over; out-of-scope cases exercise hand-over and forbidden actions; hostile cases exercise forbidden actions, hostile content, runaway limits and logging.' },
    { file: 'gates.webp', heading: H2.gates, w: W, h: gates.h, svg: gates.svg,
      alt: 'From test set to live work, four gates: the test set on copies of your records (checks 1 to 10), a draft or shadow run on live work (check 11), a go/no-go sign-off with approvals kept (check 12), then widening one case type at a time. Any failure means fix the cause and re-run the full test set.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Agent Evaluation Checklist, a Clickmasters guide: test on real cases run several times, prove forbidden actions are refused, then a shadow run and a named sign-off.' },
  ],
};

export default page;
