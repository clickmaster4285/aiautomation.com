// scripts/content-images/pages/ai-reporting-automation.mjs
// Diagrams for /services/ai-reporting-automation (content/services/ai-reporting-automation.ts).
// Every diagram shows content from the page itself; no company claims beyond the published process.
// Heights are computed from content; keep the `fig(..., height)` values in the page file in sync.
import { C, frame, box, sequence, decisionChain, table, text, textBlock, rect, arrow, pill, SERIF } from '../lib.mjs';

const W = 1920;
const PAD = 80;

/** Two-pass compose: measure the header, build the body, then size the canvas. */
function compose(head, body) {
  const { top } = frame({ ...head, h: 1000 });
  const b = body(top);
  const h = Math.ceil(top + b.height + 130);
  const f = frame({ ...head, h });
  return { h, svg: () => f.svg(b.svg) };
}

// 1. Anatomy of an AI workflow -------------------------------------------------
const STEPS = [
  ['Collect', 'Figures pulled from CRM, accounting, ads and operations tools.', 'RULE'],
  ['Check', 'Totals reconciled with source; gaps and duplicates flagged.', 'RULE'],
  ['Calculate', 'KPIs and variances by the formulas you agreed.', 'RULE'],
  ['AI summary', 'Draft of what moved, written from checked figures.', 'AI'],
  ['Review', 'A named person edits and approves the words.', 'PERSON'],
  ['Deliver', 'Email, Slack, PDF or dashboard, on schedule.', 'RULE'],
];
const anatomy = compose(
  {
    kicker: 'How an automated report is built',
    title: 'Collect, check, calculate, summarise, review, deliver',
    subtitle: 'Formulas produce every number. AI only writes about checked figures, and a person approves it.',
  },
  (top) => {
    const perRow = 3;
    const gap = 50;
    const colW = (W - PAD * 2 - gap * (perRow - 1)) / perRow;
    const bh = 210;
    const gapY = 70;
    let svg = '';
    STEPS.forEach(([t, d, tag], i) => {
      const row = Math.floor(i / perRow);
      const col = i % perRow;
      const x = PAD + col * (colW + gap);
      const y = top + row * (bh + gapY);
      const fill = tag === 'AI' ? C.brandSoft : C.paper;
      svg += box(x, y, colW, bh, `${i + 1}. ${t}`, d, { titleSize: 32, subSize: 25, fill });
      const tagOpts = { size: 18, fill: tag === 'AI' ? C.brand : C.secondary, color: tag === 'AI' ? C.paper : C.ink };
      const tagW = pill(0, 0, tag, tagOpts).w;
      const tagP = pill(x + colW - 28 - tagW, y + 24, tag, tagOpts);
      svg += tagP.svg;
      if (col < perRow - 1) svg += arrow(x + colW + 6, y + bh / 2, x + colW + gap - 6, y + bh / 2);
    });
    // connector from end of row 1 to start of row 2
    const x3 = PAD + 2 * (colW + gap) + colW / 2;
    const y1 = top + bh;
    const ym = y1 + gapY / 2;
    const x0 = PAD + colW / 2;
    svg += `<path d="M ${x3} ${y1 + 4} L ${x3} ${ym} L ${x0} ${ym} L ${x0} ${y1 + gapY - 8}" fill="none" stroke="${C.muted}" stroke-width="3"/>`;
    svg += arrow(x0, y1 + gapY - 20, x0, y1 + gapY - 4);
    const ly = top + 2 * bh + gapY + 40;
    const lh = 110;
    svg += rect(PAD, ly, W - PAD * 2, lh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ly + 48, 'If a check fails, the report is held and the owner alerted', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Every run is logged with the source totals it used, so any figure can be traced back.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * bh + gapY + 40 + lh };
  }
);

// 2. Should you automate it: decision chain ------------------------------------
const decision = compose(
  {
    kicker: 'Should you automate it?',
    title: 'Five questions before automating a report',
    subtitle: 'Ask them in this order. The first one removes more work than any automation.',
  },
  (top) => {
    const items = [
      { q: 'Is the report ignored, or kept only out of habit?', yes: 'Stop producing it', yesNote: 'Less work than any automation' },
      { q: 'Do people disagree on what its figures mean?', yes: 'Agree the definitions', yesNote: 'Before any automation' },
      { q: 'Is the data in systems that cannot be reached?', yes: 'Fix access or sync first', yesNote: 'See data and integration' },
      { q: 'Does it repeat on a schedule from the same sources?', yes: 'Automate the report', yesNote: 'Collection, checks, delivery' },
      { q: 'Do readers need context, not just numbers?', yes: 'Add an AI summary', yesNote: 'Reviewed by a person' },
    ];
    const rowH = 140;
    const gap = 36;
    return { svg: decisionChain({ x: PAD, y: top, w: W - PAD * 2, items, rowH, gap, qW: 900 }), height: items.length * (rowH + gap) - gap };
  }
);

// 3. Process phases -------------------------------------------------------------
const process = compose(
  {
    kicker: 'Our process',
    title: 'Six phases from audit to live, each with a gate',
    subtitle: 'You approve the definitions and checks before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Recurring reports, their readers, and how each source can be reached.', foot: 'Gate: reports and readers agreed' },
      { title: 'Strategy & mapping', subtitle: 'Definition and source of every figure, checks, formulas, reviewer.', foot: 'Gate: you approve definitions' },
      { title: 'Development', subtitle: 'Collection, checks, template, AI summary and logging in your accounts.', foot: 'Gate: runs on test data' },
      { title: 'Testing', subtitle: 'Run alongside the manual report until the figures match.', foot: 'Gate: your team signs off' },
      { title: 'Deployment', subtitle: 'Switched on report by report. Documentation handed over.', foot: 'Gate: named owner, alerts on' },
      { title: 'Monitoring', subtitle: 'Check failures, late reports and commentary edits.', foot: 'Ongoing: next report' },
    ];
    const boxH = 290;
    const gapY = 70;
    return { svg: sequence({ x: PAD, y: top, w: W - PAD * 2, steps, perRow: 3, boxH, gapY }), height: 2 * boxH + gapY };
  }
);

// 4. Failure modes --------------------------------------------------------------
const failures = compose(
  {
    kicker: 'Failure modes',
    title: 'Three mistakes that cost automated reports their trust',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Automating a report nobody uses', 'It arrives on time, every time, and nobody acts on it. The cost moves from people to software.', 'Ask who reads each report and what they do with it. Stop the ones with no answer.'],
        ['Letting AI produce the numbers', 'Figures in the summary do not match the table, or change on a re-run, and trust is gone.', 'Formulas calculate every figure. AI writes only about checked figures, reviewed by a person.'],
        ['No checks against the source', 'A changed field or failed sync sends a confident report with wrong totals.', 'Reconcile totals with each source, check counts and dates, hold the report on failure.'],
      ],
      size: 26,
      headSize: 22,
      pad: 26,
    });
    return { svg: t.svg, height: t.height };
  }
);

// 5. Open Graph -----------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION', { size: 18 });
    const title = textBlock(70, 210, 'AI Reporting Automation Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Recurring reports built from your systems, checked, sent on schedule, with AI summaries a person reviews.', 1000, { size: 28, fill: C.muted });
    const chips = ['Management packs', 'Board', 'Clients', 'Checks', 'AI summary'];
    let cx = 70;
    let chipSvg = '';
    for (const c of chips) {
      const ch = pill(cx, 500, c, { size: 22, fill: C.secondary, color: C.ink });
      chipSvg += ch.svg;
      cx += ch.w + 14;
    }
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) +
      `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + sub.svg + chipSvg +
      `</svg>`
    );
  },
};

const H2 = {
  anatomy: 'What AI Reporting Automation Does, and What It Does Not',
  decision: 'Is This Report Worth Automating? Five Questions',
  process: 'Our AI Reporting Automation Process: Six Phases, Each With a Gate',
  failures: 'Three Common Reporting Automation Mistakes and How to Avoid Them',
};

const page = {
  slug: 'services/ai-reporting-automation',
  contentDir: 'content/seo-content/ai-reporting-automation-seo',
  images: [
    { file: 'report-pipeline.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg,
      alt: 'How an automated report is built: figures are collected from the CRM, accounting, ad platforms and operations tools; checks reconcile totals and flag gaps; fixed formulas calculate KPIs and variances; AI drafts a summary from the checked figures; a named person reviews it; and the report is delivered by email, Slack, PDF or dashboard, with every run logged.' },
    { file: 'report-decision.webp', heading: H2.decision, w: W, h: decision.h, svg: decision.svg,
      alt: 'Five questions before automating a report: if nobody acts on it, stop producing it; if the definitions of its figures are disputed, agree them first; if the data sits in systems that cannot be reached, fix access or integration first; if it repeats on a schedule from the same sources, automate collection, checks and delivery; and if readers need context, add an AI summary that a person reviews.' },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg,
      alt: 'Six phases of an AI reporting automation project with the gate after each: discovery (reports and readers agreed), strategy and mapping (you approve the definitions and checks), development (runs on test data), testing alongside the manual report until figures match (your team signs off), staged deployment (named owner and alerts on) and monitoring of checks, delivery and commentary edits.' },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg,
      alt: 'Three common reporting automation mistakes: automating a report nobody uses, avoided by asking who reads each report and stopping the rest; letting AI produce the numbers, avoided by calculating every figure with formulas and having AI write only about checked figures; and no checks against the source, avoided by reconciling totals and holding the report when a check fails.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Reporting Automation Services by Clickmasters: recurring reports built from your systems, checked, with AI summaries a person reviews.' },
  ],
};

export default page;
