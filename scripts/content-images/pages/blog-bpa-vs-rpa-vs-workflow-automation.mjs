// scripts/content-images/pages/blog-bpa-vs-rpa-vs-workflow-automation.mjs
// Diagrams for /blog/bpa-vs-rpa-vs-workflow-automation (content/blog/bpa-vs-rpa-vs-workflow-automation.ts).
// 1280px canvas for the ~768px article column. Every label repeats the article's own words; no prices, no statistics,
// no company claims. The supplier invoice example is illustrative and labelled as such.
// Keep the `height` values in the article file in sync (generate.mjs prints them).
import { C, frame, box, text, rect, pill, textBlock, SERIF } from '../lib.mjs';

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

const KIND = {
  api: { label: 'API STEP · WORKFLOW AUTOMATION', fill: C.okSoft, color: C.ok },
  bot: { label: 'SCREEN STEP · RPA BOT', fill: C.brandSoft, color: C.brand },
  person: { label: 'A PERSON DECIDES', fill: C.secondary, color: C.ink },
};

// 1. BPA as the frame ---------------------------------------------------------------------------
const scope = compose(
  {
    kicker: 'Scope versus technique',
    title: 'BPA is the frame. The other two are ways of doing steps.',
    subtitle: 'One illustrative supplier invoice process. Each step gets the technique it needs.',
  },
  (top) => {
    let svg = '';
    const outerPad = 36;
    const steps = [
      ['Invoice email read', 'api'],
      ['Draft bill created in the accounting system', 'api'],
      ['Supplier portal checked for delivery (no API)', 'bot'],
      ['Invoices over the limit approved', 'person'],
      ['Payment run and record updated', 'api'],
    ];
    let y = top + outerPad;
    const headH = 150;
    const stepH = 110;
    const gap = 18;
    const innerW = IW - outerPad * 2;
    const total = headH + steps.length * (stepH + gap) + 130 + outerPad;
    svg += rect(PAD, top, IW, total, { fill: C.paper, stroke: C.brand, sw: 4 });
    svg += text(PAD + outerPad, y + 34, 'Business process automation', { size: 34, weight: 700, family: SERIF });
    const pills = ['Owner', 'Rules', 'Approvals', 'Exceptions', 'Record'];
    let px = PAD + outerPad;
    pills.forEach((p) => {
      const pp = pill(px, y + 62, p.toUpperCase(), { size: 18, fill: C.secondary, color: C.ink });
      svg += pp.svg;
      px += pp.w + 14;
    });
    y += headH;
    steps.forEach(([t, k]) => {
      const kind = KIND[k];
      svg += rect(PAD + outerPad, y, innerW, stepH, { fill: kind.fill, stroke: kind.fill });
      svg += textBlock(PAD + outerPad + 28, y + 46, t, innerW - 480, { size: 25, weight: 700 }).svg;
      svg += text(PAD + outerPad + innerW - 28, y + 64, kind.label, { size: 18, weight: 700, fill: kind.color, anchor: 'end' });
      y += stepH + gap;
    });
    svg += box(PAD + outerPad, y + 4, innerW, 100, 'Exceptions go to the owner’s queue, with a due time', '', { titleSize: 24, fill: C.paper, stroke: C.border });
    return { svg, height: total };
  }
);

// 2. One process, three builds -----------------------------------------------------------------
const COLS = ['Read the invoice', 'Create the bill', 'Check the portal', 'Approve', 'Exceptions'];
const LANES = [
  {
    title: 'Workflow automation only',
    cells: [['Through the API', 'api'], ['Through the API', 'api'], ['Still manual', 'none'], ['Request in chat', 'api'], ['No owner', 'none']],
    verdict: 'Quick and cheap to run, but the portal stays manual and odd cases have no home.',
  },
  {
    title: 'RPA only',
    cells: [['Bot on screen', 'bot'], ['Bot on screen', 'bot'], ['Bot on screen', 'bot'], ['Still by email', 'none'], ['No owner', 'none']],
    verdict: 'Works without APIs, but is slower and breaks when any of the screens changes.',
  },
  {
    title: 'Business process automation',
    cells: [['Through the API', 'api'], ['Through the API', 'api'], ['One small bot', 'bot'], ['Owner’s limit', 'person'], ['Queue, due time', 'person']],
    verdict: 'Process fixed first, then each step built the way it needs. Someone owns the outcome.',
  },
];
const FILL = { api: C.okSoft, bot: C.brandSoft, person: C.secondary, none: C.paper };
const threeWays = compose(
  {
    kicker: 'Illustrative example, not a client case',
    title: 'One supplier invoice process, built three ways',
    subtitle: 'Invoices by email, a draft bill in the accounting system, a supplier portal with no API, approval over a limit.',
  },
  (top) => {
    let svg = '';
    const gap = 14;
    const cw = (IW - gap * 4) / 5;
    let y = top;
    COLS.forEach((c, i) => {
      svg += textBlock(PAD + i * (cw + gap), y + 22, c, cw, { size: 19, weight: 700, fill: C.muted }).svg;
    });
    y += 64;
    LANES.forEach((lane) => {
      svg += text(PAD, y + 32, lane.title, { size: 28, weight: 700, family: SERIF });
      y += 54;
      lane.cells.forEach(([t, k], i) => {
        const x = PAD + i * (cw + gap);
        svg += rect(x, y, cw, 92, { fill: FILL[k], stroke: k === 'none' ? C.border : FILL[k] });
        svg += textBlock(x + 18, y + 40, t, cw - 36, { size: 20, weight: 700, fill: k === 'none' ? C.muted : C.ink }).svg;
      });
      y += 92 + 16;
      const v = textBlock(PAD, y + 26, lane.verdict, IW, { size: 22, fill: C.muted });
      svg += v.svg;
      y += v.height + 50;
    });
    // legend
    const legend = [['Through an API', C.okSoft], ['RPA bot', C.brandSoft], ['A person, by rule', C.secondary], ['Manual or unowned', C.paper]];
    let lx = PAD;
    legend.forEach(([l, f]) => {
      svg += rect(lx, y, 28, 28, { fill: f, stroke: C.border, r: 6 });
      svg += text(lx + 40, y + 22, l, { size: 19, fill: C.muted });
      lx += 40 + l.length * 19 * 0.56 + 48;
    });
    y += 28;
    return { svg, height: y - top };
  }
);

// Open Graph ---------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'BPA vs RPA vs Workflow Automation', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'One is the whole process. The other two do its steps.', 1060, { size: 28, fill: C.muted });
    const y = 440;
    const items = [
      ['BPA', 'The whole process, with an owner', C.secondary],
      ['Workflow automation', 'Steps joined through APIs', C.okSoft],
      ['RPA', 'Steps done through a screen', C.brandSoft],
    ];
    const bw = 340;
    const gap = (1060 - bw * 3) / 2;
    let boxes = '';
    items.forEach(([t, s, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 160, t, s, { titleSize: 26, subSize: 20, fill: f, stroke: f });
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
  scope: 'BPA vs RPA vs workflow automation: the short answer',
  threeWays: 'One process, built three ways: supplier invoice to payment',
};

const page = {
  slug: 'blog/bpa-vs-rpa-vs-workflow-automation',
  contentDir: 'content/seo-content/blog-bpa-vs-rpa-vs-workflow-automation-seo',
  images: [
    { file: 'scope.webp', heading: H2.scope, w: W, h: scope.h, svg: scope.svg,
      alt: 'BPA is the frame, the other two are ways of doing steps: a business process automation frame holds the owner, rules, approvals, exceptions and record; inside it, an email is read and a bill is created through the API by workflow automation, a supplier portal with no API is checked by an RPA bot, a person approves invoices over the limit, and the payment run and record are handled through the API.' },
    { file: 'three-ways.webp', heading: H2.threeWays, w: W, h: threeWays.h, svg: threeWays.svg,
      alt: 'Illustrative supplier invoice process built three ways. Workflow automation only: invoice read from email, bill created by API, approval request in chat, but the portal check stays manual and exceptions have no owner. RPA only: a bot opens the email, the portal and the accounting screens and types what a clerk would; it works without APIs but is slower and breaks when a screen changes. BPA: the process is redesigned first with one inbox, one approval limit, a named owner, an exception queue and a status per invoice, then built from workflows for the API steps and one bot for the portal check.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'BPA vs RPA vs Workflow Automation, a Clickmasters guide: BPA is the whole process with an owner, workflow automation joins steps through APIs, and RPA does steps through a screen.' },
  ],
};

export default page;
