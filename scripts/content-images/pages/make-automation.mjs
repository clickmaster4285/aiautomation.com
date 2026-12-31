// scripts/content-images/pages/make-automation.mjs
// Diagrams for /platforms/make-automation-services (content/Platforms/make-automation-service.ts).
// Every diagram shows content from the page itself; no company claims beyond the published process.
// Heights are computed from content; keep the `fig(..., height)` values in the page file in sync.
import { C, frame, box, sequence, table, text, rect, arrow, pill, textBlock, SERIF } from '../lib.mjs';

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

// 1. Anatomy of a well-built scenario ---------------------------------------------------
const LANES = [
  {
    label: 'THE SCENARIO',
    steps: [
      ['Trigger', 'Instant webhook, or a scheduled check for new data.', '1 CREDIT'],
      ['Filter & router', 'Only the right bundles go down each route.', 'FREE'],
      ['Iterator', 'Splits an order into its line items.', '1 CREDIT'],
      ['Actions', 'Update your apps for each line item.', 'PER BUNDLE'],
      ['Aggregator', 'Joins the results back into one bundle.', '1 CREDIT'],
    ],
  },
  {
    label: 'AROUND THE SCENARIO',
    steps: [
      ['Data store', 'Remembers IDs so nothing is sent twice.', 'PER BUNDLE'],
      ['AI module', 'Reads or drafts free text, only where rules cannot.', 'TOKENS'],
      ['Error handler', 'Retry, Skip, Resume, Commit or Rollback.', 'FREE'],
      ['Incomplete runs', 'Stored so they can be finished later.', ''],
      ['Owner & docs', 'Named owner, clear names, written up.', ''],
    ],
  },
];
const anatomy = compose(
  {
    kicker: 'Make automation',
    title: 'What goes into a well-built Make scenario',
    subtitle: 'Filters and routers are free. Iterators and aggregators keep loops under control. Every error has a handler.',
  },
  (top) => {
    const n = 5;
    const gap = 40;
    const colW = (W - PAD * 2 - gap * (n - 1)) / n;
    const bh = 240;
    const labelH = 56;
    const laneGap = 50;
    let svg = '';
    LANES.forEach((lane, li) => {
      const y0 = top + li * (labelH + bh + laneGap);
      svg += pill(PAD, y0, lane.label, { size: 20 }).svg;
      lane.steps.forEach(([t, d, tag], i) => {
        const x = PAD + i * (colW + gap);
        const y = y0 + labelH;
        const ai = tag === 'TOKENS';
        svg += box(x, y, colW, bh, t, d, { titleSize: 30, subSize: 24, fill: ai ? C.brandSoft : C.paper });
        if (tag) {
          const tagOpts = { size: 16, fill: tag === 'FREE' ? C.secondary : C.brand, color: tag === 'FREE' ? C.ink : C.paper };
          const tw = pill(0, 0, tag, tagOpts).w;
          svg += pill(x + colW - 20 - tw, y + bh - 20 - 38, tag, tagOpts).svg;
        }
        if (li === 0 && i < n - 1) svg += arrow(x + colW + 4, y + bh / 2, x + colW + gap - 4, y + bh / 2);
      });
    });
    const ly = top + 2 * (labelH + bh) + laneGap + 40;
    const lh = 110;
    svg += rect(PAD, ly, W - PAD * 2, lh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ly + 48, 'Built in your Make organization, in the data zone you chose', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Every run in the scenario history, failures alerted to a named person, credit use estimated before launch.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Credit usage -----------------------------------------------------------------
const creditUsage = compose(
  {
    kicker: 'Credits and cost',
    title: 'What uses Make credits, and what does not',
    subtitle: 'Based on Make’s help centre, December 2026. Check the current pricing page before choosing a plan.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [520, 620, 620],
      columns: ['Module', 'Credits', 'Design tip'],
      rows: [
        ['Trigger', '1 per run, even with no new data', 'Instant webhooks instead of frequent checks'],
        ['Router, filter, error handler', 'None', 'Filter early, before any action runs'],
        ['Search', '1 per run, however many results', 'Search once, then map what you need'],
        ['Action', '1 per bundle it processes', 'Aggregate before acting where the app allows'],
        ['Iterator or aggregator', '1 each time it runs', 'Pair them so loops end in one bundle'],
        ['Make AI modules and Code', 'Tokens, or 2 per second of code', 'Choose the model on purpose; keep code short'],
      ],
      size: 26,
      headSize: 22,
      pad: 26,
    });
    return { svg: t.svg, height: t.height };
  }
);

// 3. Process phases -------------------------------------------------------------
const process = compose(
  {
    kicker: 'Our process',
    title: 'Six phases from audit to live scenarios, each with a gate',
    subtitle: 'Credit use is estimated before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'The process, the apps and any scenarios already running.', foot: 'Gate: scope agreed' },
      { title: 'Design', subtitle: 'Routes, loops, data stores, error handlers, credit estimate.', foot: 'Gate: you approve the design' },
      { title: 'Build', subtitle: 'Scenarios in your organization, named and in folders.', foot: 'Gate: runs on test data' },
      { title: 'Testing', subtitle: 'Real records, large orders, outages and bad data.', foot: 'Gate: your team signs off' },
      { title: 'Launch', subtitle: 'Scenarios switched on one at a time, handlers and alerts set.', foot: 'Gate: named owner' },
      { title: 'Monitoring', subtitle: 'Errors, incomplete runs and credit use reviewed.', foot: 'Ongoing: next scenario' },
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
    title: 'Three Make mistakes that cost credits and data',
    subtitle: 'What happens, and the habit that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['No error handlers', 'One failed call stops the run, and the bundles after it are never processed.', 'A handler on every call that can fail, and incomplete executions stored.'],
        ['Loops without an aggregator', 'Every line item runs every later step, and credit use multiplies.', 'Aggregate after the loop; act once per order, not once per item.'],
        ['One giant scenario', 'Nobody can follow it, and every change risks breaking something else.', 'Smaller scenarios with one job each, called in sequence.'],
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
    const title = textBlock(70, 210, 'Make Automation Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Make scenarios built, fixed and looked after, with error handlers and sensible credit use.', 1000, { size: 28, fill: C.muted });
    const chips = ['Scenarios', 'Audits', 'Error handling', 'AI modules'];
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

const ALT = {
  anatomy: 'Anatomy of a well-built Make scenario: a trigger starts the run from an instant webhook or a scheduled check and uses one credit; filters and routers send only the right bundles down each route at no credit cost; an iterator splits an order into line items; actions update your apps once per bundle; an aggregator joins the results back into one bundle; a data store remembers IDs so nothing is sent twice; an optional AI module reads or drafts text and is billed on tokens; error handlers retry, skip, resume, commit or roll back; incomplete executions are stored so they can be finished; and each scenario has a named owner and documentation.',
  credits: 'What uses Make credits and what does not, with a design tip for each: a trigger uses one credit per run even when there is no new data, so use instant webhooks instead of frequent checks; routers, filters and error handlers use none, so filter early; a search uses one credit per run however many results it returns; an action uses one credit per bundle it processes, so aggregate before acting where the app allows; an iterator or aggregator uses one credit each time it runs, so pair them; and Make AI modules are billed on tokens while Make Code uses two credits per second.',
  process: 'Six phases of a Make automation project with the gate after each: discovery reviews the process, apps and any existing scenarios (gate: scope agreed); design maps routes, loops, data stores, error handlers and estimated credit use (gate: you approve the design); build creates the scenarios in your organization with clear names and folders (gate: runs on test data); testing uses real records, large orders, outages and bad data (gate: your team signs off); launch switches scenarios on one at a time with handlers and alerts set (gate: named owner); and monitoring reviews errors, incomplete executions and credit use.',
  failures: 'Three common Make mistakes: no error handlers, so one failed call stops the run and later bundles are never processed, avoided with a handler on every call that can fail and incomplete executions stored; loops without an aggregator, so every line item runs every later step and credit use multiplies, avoided by aggregating after the loop; and one giant scenario nobody can follow, avoided by splitting it into smaller scenarios with one job each.',
};

const H2 = {
  anatomy: 'What a Make Expert Does That a Quick Scenario Does Not',
  credits: 'How Make Counts Credits, and How We Design Scenarios to Use Fewer',
  process: 'How We Build Make Scenarios: Six Phases, Each With a Gate',
  failures: 'Three Make Mistakes That Cost Credits and Data',
};

const page = {
  slug: 'platforms/make-automation-services',
  contentDir: 'content/seo-content/make-automation-seo',
  images: [
    { file: 'scenario-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'credit-usage.webp', heading: H2.credits, w: W, h: creditUsage.h, svg: creditUsage.svg, alt: ALT.credits },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Make Automation Services by Clickmasters: Make scenarios built, fixed and looked after, with error handlers and sensible credit use.' },
  ],
};

export default page;
