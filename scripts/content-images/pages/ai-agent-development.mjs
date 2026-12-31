// scripts/content-images/pages/ai-agent-development.mjs
// Diagrams for /services/ai-agent-development (content/services/ai-agent-development.ts).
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

// 1. Anatomy of a scoped agent ---------------------------------------------------
const STEPS = [
  ['Trigger', 'A new email, form, ticket or scheduled check starts the task.', 'START'],
  ['Read context', 'It reads the record, the history and the rules for this task.', 'READ'],
  ['Choose a tool', 'Only from the tools it was given, each with narrow permissions.', 'TOOLS'],
  ['Approval', 'Payments, deletions and anything sent outside wait for a person.', 'HUMAN'],
  ['Act and log', 'The action is taken and every step is recorded.', 'LOG'],
  ['Stop or hand over', 'Done, or passed to a named person with the full context.', 'OWNER'],
];
const anatomy = compose(
  {
    kicker: 'How a business AI agent works',
    title: 'Trigger, read, choose a tool, approve, act, hand over',
    subtitle: 'The model decides the next step. You decide which tools it has, what each may touch, and which actions wait for a person.',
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
      const person = tag === 'HUMAN';
      svg += box(x, y, colW, bh, `${i + 1}. ${t}`, d, { titleSize: 32, subSize: 25, fill: person ? C.brandSoft : C.paper });
      const tagOpts = { size: 18, fill: person ? C.brand : C.secondary, color: person ? C.paper : C.ink };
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
    svg += text(W / 2, ly + 48, 'Narrow tools, a person on risky actions, a log of every step', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'An agent can only do what its tools allow, so the tools are the real design decision.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * bh + gapY + 40 + lh };
  }
);

// 2. Readiness questions ---------------------------------------------------------
const readiness = compose(
  {
    kicker: 'Do you need an agent?',
    title: 'Five questions before building an AI agent',
    subtitle: 'Ask them in this order. The first one sends more projects to plain workflow automation than any other.',
  },
  (top) => {
    const items = [
      { q: 'Can you draw every step as a fixed flowchart?', yes: 'Use workflow automation', yesNote: 'Cheaper and predictable' },
      { q: 'Is the task rare, or still changing every week?', yes: 'Keep it manual for now', yesNote: 'Write the steps down first' },
      { q: 'Do the systems involved lack an API or integration?', yes: 'Fix access first', yesNote: 'Integration or RPA' },
      { q: 'Would one wrong action be costly or irreversible?', yes: 'A person approves it', yesNote: 'Agent drafts, person sends' },
      { q: 'Does a platform you already pay for offer agents?', yes: 'Try it on real cases', yesNote: 'Custom only where it falls short' },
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
    subtitle: 'You approve the tools, permissions and approval points before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Real cases collected; steps, systems and exceptions mapped.', foot: 'Gate: one task agreed' },
      { title: 'Strategy & design', subtitle: 'Tools, permissions, approval points, hand-over and limits.', foot: 'Gate: you approve the design' },
      { title: 'Development', subtitle: 'Tools built with narrow scopes; logs on; test cases written.', foot: 'Gate: works in test' },
      { title: 'Testing', subtitle: 'Real and awkward cases, run repeatedly; misuse attempts.', foot: 'Gate: owners sign off' },
      { title: 'Deployment', subtitle: 'Draft-only or approval mode first, then wider.', foot: 'Gate: named owner, review set' },
      { title: 'Monitoring', subtitle: 'Actions, overrides, failures and cost per task.', foot: 'Ongoing: widen with evidence' },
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
    title: 'Three mistakes that get AI agents switched off',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Too much access', 'The agent can delete, pay or send far more than its task needs, and one bad step does real damage.', 'One tool per job, least privilege, read-only first, approval on risky actions.'],
        ['An agent where a workflow would do', 'Fixed steps run unpredictably and cost more per task than a rule would.', 'Workflow for the fixed steps; the agent only for the step that needs judgment.'],
        ['Testing only the demo', 'It works on five tidy examples and fails on the messy cases that arrive on day one.', 'A test set of real and awkward cases, run repeatedly and after every change.'],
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
    const title = textBlock(70, 210, 'AI Agent Development Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Custom AI agents that work inside your systems, with narrow permissions, human approval on risky actions and a log of every step.', 1000, { size: 28, fill: C.muted });
    const chips = ['CRM', 'Email', 'Help desk', 'Approvals', 'Logs'];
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
  anatomy: 'What AI Agent Development Services Include',
  readiness: 'Do You Need an AI Agent? Five Questions First',
  process: 'How We Build an AI Agent: Six Phases, Each With a Gate',
  failures: 'Three Common AI Agent Mistakes and How to Avoid Them',
};

const page = {
  slug: 'services/ai-agent-development',
  contentDir: 'content/seo-content/ai-agent-development-seo',
  images: [
    { file: 'agent-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg,
      alt: 'How a business AI agent works: a trigger such as a new email, form or ticket starts the task; the agent reads the record, history and rules; it chooses from the tools it was given, each with narrow permissions; payments, deletions and anything sent outside wait for a person to approve; the action is taken and every step logged; and the task ends or is handed to a named person with the full context.' },
    { file: 'readiness-questions.webp', heading: H2.readiness, w: W, h: readiness.h, svg: readiness.svg,
      alt: 'Five questions before building an AI agent: if every step fits a fixed flowchart, use workflow automation; if the task is rare or still changing, keep it manual and write the steps down; if the systems lack an API, fix access first with integration or RPA; if one wrong action would be costly or irreversible, have a person approve it; and if a platform you already pay for offers agents, try it on real cases first.' },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg,
      alt: 'Six phases of an AI agent project with the gate after each: discovery (real cases, steps, systems and exceptions mapped), strategy and design (you approve tools, permissions, approval points and hand-over), development (narrowly scoped tools, logging and test cases), testing with real and awkward cases run repeatedly (owners sign off), deployment in draft-only or approval mode first (named owner) and monitoring of actions, overrides, failures and cost per task.' },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg,
      alt: 'Three common AI agent mistakes: too much access, avoided with one tool per job, least privilege, read-only first and approval on risky actions; using an agent where a fixed workflow would do, avoided by keeping fixed steps in a workflow and using the agent only for the judgment step; and testing only the demo, avoided with a test set of real and awkward cases run repeatedly and after every change.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Agent Development Services by Clickmasters: custom AI agents that work inside your systems, with narrow permissions, human approval on risky actions and a log of every step.' },
  ],
};

export default page;
