// scripts/content-images/pages/custom-ai-development.mjs
// Diagrams for /services/custom-ai-development (content/services/custom-ai-development.ts).
// Every diagram shows content from the page itself; no company claims beyond the published process.
// Heights are computed from content; keep the `fig(..., height)` values in the page file in sync.
import { C, frame, box, sequence, decisionChain, table, text, rect, arrow, pill, textBlock, SERIF } from '../lib.mjs';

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

// 1. Parts of a custom AI application ---------------------------------------------
const PARTS = [
  ['Task and measure', 'One job, real examples, and the number that shows it works.', 'START'],
  ['Data and retrieval', 'The documents and records it may use, with permissions.', 'DATA'],
  ['Model and prompts', 'Chosen per task on quality, cost and data terms.', 'MODEL'],
  ['App and integrations', 'Screens, APIs and the systems it reads and writes.', 'BUILD'],
  ['Tests and guardrails', 'Test set, checks on output, a person where it matters.', 'TEST'],
  ['Run and hand-over', 'Logs, costs, model updates, docs and your accounts.', 'OWN'],
];
const anatomy = compose(
  {
    kicker: 'What custom AI development covers',
    title: 'Six parts of a custom AI application',
    subtitle: 'The model is one part. Most of the work is the task, the data, the tests and what happens after launch.',
  },
  (top) => {
    const perRow = 3;
    const gap = 50;
    const colW = (W - PAD * 2 - gap * (perRow - 1)) / perRow;
    const bh = 210;
    const gapY = 70;
    let svg = '';
    PARTS.forEach(([t, d, tag], i) => {
      const row = Math.floor(i / perRow);
      const col = i % perRow;
      const x = PAD + col * (colW + gap);
      const y = top + row * (bh + gapY);
      const key = tag === 'TEST';
      svg += box(x, y, colW, bh, `${i + 1}. ${t}`, d, { titleSize: 32, subSize: 25, fill: key ? C.brandSoft : C.paper });
      const tagOpts = { size: 18, fill: key ? C.brand : C.secondary, color: key ? C.paper : C.ink };
      const tagW = pill(0, 0, tag, tagOpts).w;
      svg += pill(x + colW - 28 - tagW, y + 24, tag, tagOpts).svg;
      if (col < perRow - 1) svg += arrow(x + colW + 6, y + bh / 2, x + colW + gap - 6, y + bh / 2);
    });
    const x3 = PAD + 2 * (colW + gap) + colW / 2;
    const y1 = top + bh;
    const ym = y1 + gapY / 2;
    const x0 = PAD + colW / 2;
    svg += `<path d="M ${x3} ${y1 + 4} L ${x3} ${ym} L ${x0} ${ym} L ${x0} ${y1 + gapY - 8}" fill="none" stroke="${C.muted}" stroke-width="3"/>`;
    svg += arrow(x0, y1 + gapY - 20, x0, y1 + gapY - 4);
    const ly = top + 2 * bh + gapY + 40;
    const lh = 110;
    svg += rect(PAD, ly, W - PAD * 2, lh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ly + 48, 'Tested on your real cases before launch, and again after every change', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Code, prompts, test sets and accounts are handed over and belong to you.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * bh + gapY + 40 + lh };
  }
);

// 2. Five questions before a custom build -------------------------------------------
const readiness = compose(
  {
    kicker: 'Before you build',
    title: 'Five questions before any custom AI build',
    subtitle: 'Asked in this order. A "yes" sends the idea to a cheaper or safer route first.',
  },
  (top) => {
    const items = [
      { q: 'Could a tool you own or can buy do most of it?', yes: 'Buy or switch it on', yesNote: 'Integrate, build only the gap' },
      { q: 'Is the task vague, with no real examples?', yes: 'Define it first', yesNote: 'Collect cases and a measure' },
      { q: 'Is the data missing, scattered or off-limits?', yes: 'Fix the data first', yesNote: 'Access and permissions' },
      { q: 'Could a wrong output harm someone unchecked?', yes: 'A person approves', yesNote: 'AI drafts, person decides' },
      { q: 'Is there no one to own it after launch?', yes: 'Not yet', yesNote: 'Name an owner first' },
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
    title: 'Six phases to a running system, each with a gate',
    subtitle: 'You approve the scope, the prototype results and the launch. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Scope', subtitle: 'Task, users, examples, measure, and build vs buy checked.', foot: 'Gate: scope agreed' },
      { title: 'Data and design', subtitle: 'Data access, architecture, model choice, guardrails.', foot: 'Gate: design approved' },
      { title: 'Prototype', subtitle: 'A working version run on your real cases.', foot: 'Gate: test results reviewed' },
      { title: 'Build', subtitle: 'Interface, integrations, permissions and logging.', foot: 'Gate: acceptance tests pass' },
      { title: 'Launch', subtitle: 'Limited release first, people checking output.', foot: 'Gate: measured on live use' },
      { title: 'Run and hand-over', subtitle: 'Monitoring, model updates, docs and training.', foot: 'Ongoing: re-test on change' },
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
    title: 'Three mistakes that sink custom AI projects',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Building what you could buy', 'Months spent rebuilding a feature a tool already offers.', 'Check owned and bought tools first; build only the gap.'],
        ['Judging it by a demo', 'It looks right on five examples and fails on real work.', 'A test set of real cases, scored before launch and after changes.'],
        ['No plan for after launch', 'Model updates, costs and errors drift with nobody watching.', 'A named owner, logs, cost alerts and re-tests on every change.'],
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
    const title = textBlock(70, 210, 'Custom AI Development', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'AI applications built on your data and systems, tested on your real cases, and owned by you.', 1000, { size: 28, fill: C.muted });
    const chips = ['AI apps', 'Your data', 'Testing', 'Integrations', 'You own it'];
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
  anatomy: 'What Custom AI Development Includes',
  readiness: 'Should You Build Custom AI? Five Questions First',
  process: 'How We Build Custom AI: Six Phases, Each With a Gate',
  failures: 'Three Common Custom AI Mistakes and How to Avoid Them',
};

export const ALT = {
  anatomy: 'Six parts of a custom AI application: the task and a measure, defined with real examples; data and retrieval, limited to the documents and records it may use; the model and prompts, chosen per task on quality, cost and data terms; the application and integrations with your systems; evaluation and guardrails, including a test set, output checks and a person where it matters; and running and hand-over, with logs, costs, model updates, documentation and your own accounts.',
  readiness: 'Five questions before any custom AI build: if a tool you own or can buy already does most of it, buy or switch it on and build only the gap; if the task is vague with no real examples, define it first; if the data is missing, scattered or off-limits, fix the data first; if a wrong output could harm someone unchecked, have a person approve; and if no one will own it after launch, wait until there is an owner.',
  process: 'Six phases of a custom AI build with the gate after each: scope (task, users, examples, measure, build versus buy), data and design (data access, architecture, model choice, guardrails), a prototype run on real cases, the build (interface, integrations, permissions, logging), a limited launch with people checking output, and running and hand-over with monitoring, model updates, documentation and re-tests on every change.',
  failures: 'Three common custom AI mistakes: building what you could buy, avoided by checking owned and bought tools first; judging it by a demo, avoided with a test set of real cases scored before launch and after changes; and no plan for after launch, avoided with a named owner, logs, cost alerts and re-tests on every change.',
};

const page = {
  slug: 'services/custom-ai-development',
  contentDir: 'content/seo-content/custom-ai-development-seo',
  images: [
    { file: 'custom-ai-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'build-questions.webp', heading: H2.readiness, w: W, h: readiness.h, svg: readiness.svg, alt: ALT.readiness },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Custom AI Development by Clickmasters: AI applications built on your data and systems, tested on your real cases, and owned by you.' },
  ],
};

export default page;
