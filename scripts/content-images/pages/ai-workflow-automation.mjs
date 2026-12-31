// scripts/content-images/pages/ai-workflow-automation.mjs
// Diagrams for /services/ai-workflow-automation (content/services/ai-workflow-automation.ts).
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
  ['Trigger', 'Form, email, record change or schedule starts the run.', 'RULE'],
  ['Fetch context', 'Look up the customer, order or record in your apps.', 'RULE'],
  ['AI step', 'Read, classify, extract or draft from the text.', 'AI'],
  ['Check output', 'Formats and allowed values; unclear items go to a person.', 'RULE'],
  ['Act', 'Branch on the result; create, update and notify in your apps.', 'RULE'],
  ['Approve', 'A person signs off anything that needs judgment.', 'PERSON'],
];
const anatomy = compose(
  {
    kicker: 'How an AI workflow works',
    title: 'Read, check, act, approve, log',
    subtitle: 'AI does the reading. Rules do the exact work. People make the decisions that matter.',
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
    svg += text(W / 2, ly + 48, 'Every run logged, with alerts on failure', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Temporary errors retried; failed items kept so they can be re-run without duplicates.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * bh + gapY + 40 + lh };
  }
);

// 2. Should you automate it: decision chain ------------------------------------
const decision = compose(
  {
    kicker: 'Should you automate it?',
    title: 'Five questions before automating a workflow',
    subtitle: 'Ask them in this order. A workflow that fails the first two is better simplified than automated.',
  },
  (top) => {
    const items = [
      { q: 'Does the process change every month, or do people disagree on it?', yes: 'Fix and document it first', yesNote: 'Then come back' },
      { q: 'Does it run only a few times a month?', yes: 'Keep it manual', yesNote: 'A checklist may be enough' },
      { q: 'Is every input structured: form fields, stages, dates?', yes: 'Rule-based workflow', yesNote: 'No AI needed' },
      { q: 'Are inputs free text, emails or documents?', yes: 'Add an AI step', yesNote: 'With output checks' },
      { q: 'Does a step commit money or speak for the business?', yes: 'Keep a person approving', yesNote: 'The workflow prepares it' },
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
    subtitle: 'You approve the map and rules before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Walk the workflow with its owners, collect real examples, check APIs.', foot: 'Gate: workflow and owner agreed' },
      { title: 'Strategy & mapping', subtitle: 'Trigger, steps, rules, AI steps, approvals and failure handling.', foot: 'Gate: you approve the map' },
      { title: 'Development', subtitle: 'Built in your accounts with validation, logging and alerts.', foot: 'Gate: runs on test data' },
      { title: 'Testing', subtitle: 'Real examples through every branch, plus failure cases.', foot: 'Gate: your team signs off' },
      { title: 'Deployment', subtitle: 'Switched on in stages. Documentation and access handed over.', foot: 'Gate: named owner, alerts on' },
      { title: 'Monitoring', subtitle: 'Runs, errors, reviewer changes and usage, with rules adjusted.', foot: 'Ongoing: next workflow' },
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
    title: 'Three mistakes that get workflows switched off',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Automating a process nobody agrees on', 'The workflow encodes one version of the process, exceptions pile up, and the team works around it.', 'Map it with the people who run it, agree exceptions and an owner, then build.'],
        ['Using AI where a rule would do', 'Prices, dates or routing vary between runs, costs rise, and nobody can explain a result.', 'Rules for anything exact. AI only for reading and drafting, with output checks.'],
        ['No owner and no alerts', 'A connection expires or a field changes, the workflow stops, and it is noticed weeks later.', 'A named owner, alerts on failure, a log of every run, failed items kept for re-run.'],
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
    const title = textBlock(70, 210, 'AI Workflow Automation Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Workflows across your apps on Zapier, Make, n8n or code, with AI steps and human approval.', 1000, { size: 28, fill: C.muted });
    const chips = ['Zapier', 'Make', 'n8n', 'AI steps', 'Approvals'];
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
  anatomy: 'What an AI Workflow Automation Service Delivers',
  decision: 'Is This Workflow Worth Automating? Five Questions',
  process: 'Our AI Workflow Automation Process: Six Phases, Each With a Gate',
  failures: 'Three Common Workflow Automation Mistakes and How to Avoid Them',
};

const page = {
  slug: 'services/ai-workflow-automation',
  contentDir: 'content/seo-content/ai-workflow-automation-seo',
  images: [
    { file: 'workflow-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg,
      alt: 'Anatomy of an AI workflow: a trigger starts the run, the workflow fetches context from your apps, an AI step reads and classifies the input, its output is checked against allowed values, rules branch on the result, actions update your apps, a person approves anything that needs judgment, and every run is logged with alerts on failure.' },
    { file: 'automate-decision.webp', heading: H2.decision, w: W, h: decision.h, svg: decision.svg,
      alt: 'Five questions before automating a workflow: if the process changes every month, fix and document it first; if it runs only a few times a month, keep it manual or use a checklist; if every input is structured, use a rule-based workflow; if inputs are free text or documents, add an AI step with checks; if a step commits money or speaks for the business, keep a person approving it.' },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg,
      alt: 'Six phases of an AI workflow automation project with the gate after each: discovery (workflow and owner agreed), strategy and mapping (you approve the map and rules), development (runs on test data), testing with real examples and failure cases (your team signs off), staged deployment (named owner and alerts on) and monitoring of runs, errors and AI outputs.' },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg,
      alt: 'Three common workflow automation mistakes: automating a process nobody agrees on, which leads to workarounds, avoided by mapping it with the people who run it; using AI where a rule would do, which makes prices and routing inconsistent, avoided by keeping exact steps in rules; and no owner or alerts, which lets failures go unnoticed, avoided with a named owner, alerts, logs and re-runnable failed items.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Workflow Automation Services by Clickmasters: workflows across your apps with AI steps and human approval.' },
  ],
};

export default page;
