// scripts/content-images/pages/ai-workflow-automation-solution.mjs (the service page uses ai-workflow-automation.mjs)
// Diagrams for /solutions/ai-workflow-automation (content/Solutions/ai-workflow-automation.ts).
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

// 1. Anatomy of an AI workflow -----------------------------------------------------
const LANES = [
  {
    label: 'EACH RUN',
    steps: [
      ['Trigger', 'An email, form, file or event arrives.'],
      ['Read', 'AI classifies it and extracts the fields.'],
      ['Check', 'Rules validate the output and thresholds.'],
      ['Review', 'Unclear or high-stakes items go to a person.'],
      ['Act', 'Rules update systems and send replies.'],
    ],
    person: 3,
  },
  {
    label: 'AROUND THE RUNS',
    steps: [
      ['Log', 'Every input, output and decision kept.'],
      ['Watch', 'Alerts on errors, volume and AI cost.'],
      ['Sample', 'People check items handled automatically.'],
      ['Correct', 'Fixes feed rules, prompts and examples.'],
      ['Retest', 'A fixed test set before any change goes live.'],
    ],
    person: 2,
  },
];
const anatomy = compose(
  {
    kicker: 'AI workflow automation',
    title: 'Rules, AI steps and people in one workflow',
    subtitle: 'AI reads what varies, rules do what must be exact, and a person decides where a mistake would matter.',
  },
  (top) => {
    const n = 5;
    const gap = 40;
    const colW = (W - PAD * 2 - gap * (n - 1)) / n;
    const bh = 220;
    const labelH = 56;
    const laneGap = 50;
    let svg = '';
    LANES.forEach((lane, li) => {
      const y0 = top + li * (labelH + bh + laneGap);
      svg += pill(PAD, y0, lane.label, { size: 20 }).svg;
      lane.steps.forEach(([t, d], i) => {
        const x = PAD + i * (colW + gap);
        const y = y0 + labelH;
        const person = i === lane.person;
        svg += box(x, y, colW, bh, t, d, { titleSize: 30, subSize: 24, fill: person ? C.brandSoft : C.paper });
        if (person) {
          const tagOpts = { size: 16, fill: C.brand, color: C.paper };
          const tw = pill(0, 0, 'PERSON', tagOpts).w;
          svg += pill(x + colW - 20 - tw, y + 20, 'PERSON', tagOpts).svg;
        }
        if (i < n - 1) svg += arrow(x + colW + 4, y + bh / 2, x + colW + gap - 4, y + bh / 2);
      });
    });
    const ly = top + 2 * (labelH + bh) + laneGap + 40;
    const lh = 110;
    svg += rect(PAD, ly, W - PAD * 2, lh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ly + 48, 'Built on the workflow tools you already use', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Zapier, Make, n8n, HubSpot, Salesforce, Power Automate. AI only at the steps that need reading.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Readiness questions ---------------------------------------------------------
const readiness = compose(
  {
    kicker: 'Is it ready?',
    title: 'Five questions before adding AI to a workflow',
    subtitle: 'Ask them in this order before choosing a model or a tool.',
  },
  (top) => {
    const items = [
      { q: 'Do the inputs always follow the same format?', yes: 'Use plain rules, not AI', yesNote: 'Cheaper and fully predictable' },
      { q: 'Would a wrong answer cost money, safety or trust?', yes: 'Keep a person approving', yesNote: 'AI prepares, a person decides' },
      { q: 'Are there no past examples with known right answers?', yes: 'Collect examples first', yesNote: 'Without them nothing can be tested' },
      { q: 'Does the workflow handle personal or sensitive data?', yes: 'Check data terms and the law', yesNote: 'Provider terms, region, retention' },
      { q: 'Is it only a handful of items a week?', yes: 'A template or checklist will do', yesNote: 'Automation may never pay back' },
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
    title: 'Six phases from example set to live, each with a gate',
    subtitle: 'The AI steps, review rules and test set are agreed before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Inputs, volumes, systems, who decides what, real past examples.', foot: 'Gate: first workflow agreed' },
      { title: 'Strategy & design', subtitle: 'AI steps, rules, review thresholds, test set, data terms.', foot: 'Gate: process owner approves' },
      { title: 'Development', subtitle: 'Workflow, prompts and checks built in your accounts.', foot: 'Gate: passes the test set' },
      { title: 'Testing', subtitle: 'Past examples, edge cases, bad inputs, outages.', foot: 'Gate: team signs off' },
      { title: 'Deployment', subtitle: 'Shadow mode or review-all first, then automation.', foot: 'Gate: owner and alerts live' },
      { title: 'Monitoring', subtitle: 'Accuracy on samples, review rate, errors, AI cost.', foot: 'Ongoing: next workflow' },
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
    title: 'Three mistakes that make AI workflows unsafe',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Trusting the model\'s own confidence', 'The AI sounds sure and is wrong, and nothing goes to review.', 'Review thresholds set on your own labelled examples, plus checks on the output.'],
        ['Letting AI output act unchecked', 'An email or file tells the AI to do something, and the workflow does it.', 'Output checked against a schema, a fixed list of allowed actions, approval for money.'],
        ['No test set', 'A prompt or model change quietly breaks cases that used to work.', 'A fixed set of past examples re-run before every change goes live.'],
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
    const title = textBlock(70, 210, 'AI Workflow Automation: Examples and Use Cases', 1060, { size: 60, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Where AI steps help in everyday workflows, where rules are better, and where a person decides.', 1000, { size: 28, fill: C.muted });
    const chips = ['Zapier', 'Make', 'n8n', 'HubSpot', 'Salesforce'];
    let cx = 70;
    let chipSvg = '';
    for (const c of chips) {
      const ch = pill(cx, 520, c, { size: 22, fill: C.secondary, color: C.ink });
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
  anatomy: 'How an AI workflow combines rules, AI steps and people. Each run: a trigger such as an email, form, file or event arrives; AI reads it, classifies it and extracts the fields; rules check the output and thresholds; unclear or high-stakes items go to a person to review; and rules update systems and send replies. Around the runs: every input, output and decision is logged; alerts fire on errors, volume and AI cost; people check a sample of items handled automatically; corrections feed rules, prompts and examples; and a fixed test set is re-run before any change goes live.',
  readiness: 'Five questions before adding AI to a workflow: if the inputs always follow the same format, use plain rules rather than AI; if a wrong answer would cost money, safety or trust, keep a person approving; if there are no past examples with known right answers, collect them first because nothing can be tested without them; if the workflow handles personal or sensitive data, check provider data terms, region, retention and the law; and if it is only a handful of items a week, a template or checklist will do.',
  process: 'Six phases of an AI workflow project with the gate after each: discovery of inputs, volumes, systems, decisions and real past examples; strategy and design of AI steps, rules, review thresholds, the test set and data terms, approved by the process owner; development of the workflow, prompts and checks in your accounts until it passes the test set; testing on past examples, edge cases, bad inputs and outages (team signs off); deployment in shadow mode or with every item reviewed before automation; and monitoring of accuracy on samples, review rate, errors and AI cost.',
  failures: 'Three common AI workflow mistakes: trusting the model\'s own confidence, avoided with review thresholds set on your own labelled examples and checks on the output; letting AI output act unchecked, avoided by checking output against a schema, a fixed list of allowed actions and approval for anything involving money; and having no test set, avoided by re-running a fixed set of past examples before every change goes live.',
};

const H2 = {
  anatomy: 'How AI Workflow Automation Works: Rules, AI Steps and People',
  readiness: 'Is a Workflow Ready for AI? Five Questions',
  process: 'From Example Set to Live Workflow: Six Phases, Each With a Gate',
  failures: 'Three Common AI Workflow Mistakes and How to Avoid Them',
};

const page = {
  slug: 'solutions/ai-workflow-automation',
  contentDir: 'content/seo-content/ai-workflow-automation-solution-seo',
  images: [
    { file: 'workflow-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'readiness-questions.webp', heading: H2.readiness, w: W, h: readiness.h, svg: readiness.svg, alt: ALT.readiness },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Workflow Automation by Clickmasters: examples and use cases showing where AI steps help in everyday workflows, where rules are better and where a person decides.' },
  ],
};

export default page;
