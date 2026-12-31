// scripts/content-images/pages/robotic-process-automation.mjs
// Diagrams for /services/robotic-process-automation (content/services/robotic-process-automation.ts).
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

// 1. Anatomy of an automated business process ----------------------------------
const STEPS = [
  ['Queue', 'Work items arrive from a schedule, an inbox or a portal.', 'BOT'],
  ['Sign in', 'Bot account; credentials come from a vault.', 'BOT'],
  ['Read and find', 'Opens the application and finds the record.', 'BOT'],
  ['Enter', 'Types or updates the values, step by step.', 'BOT'],
  ['Check', 'Reads back the screen to confirm the result.', 'BOT'],
  ['Exceptions', 'Items it cannot finish go to a person with a screenshot.', 'PERSON'],
];
const anatomy = compose(
  {
    kicker: 'Anatomy of a production bot',
    title: 'Queue, sign in, find, enter, check, hand over exceptions',
    subtitle: 'A demo clicks through screens. A production bot checks every step and knows when to stop.',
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
      const fill = tag === 'PERSON' ? C.brandSoft : C.paper;
      svg += box(x, y, colW, bh, `${i + 1}. ${t}`, d, { titleSize: 32, subSize: 25, fill });
      const tagOpts = { size: 18, fill: tag === 'PERSON' ? C.brand : C.secondary, color: tag === 'PERSON' ? C.paper : C.ink };
      const tagW = pill(0, 0, tag, tagOpts).w;
      const tagP = pill(x + colW - 28 - tagW, y + 24, tag, tagOpts);
      svg += tagP.svg;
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
    svg += text(W / 2, ly + 48, 'Every item is logged; a failed run alerts the owner', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Bots run on a dedicated machine with their own accounts, never on a staff laptop.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * bh + gapY + 40 + lh };
  }
);

// 2. Is it ready to automate: decision chain -----------------------------------
const decision = compose(
  {
    kicker: 'Should you automate it?',
    title: 'Five questions before building an RPA bot',
    subtitle: 'Ask them in this order. The first one rules out more bots than any other.',
  },
  (top) => {
    const items = [
      { q: 'Does the system have an API or an import?', yes: 'Integrate instead', yesNote: 'Cheaper and sturdier' },
      { q: 'Do the screens change every few weeks?', yes: 'Ask the vendor', yesNote: 'Or keep it manual' },
      { q: 'Does it run only a few times a month?', yes: 'Keep it manual', yesNote: 'Use a checklist' },
      { q: 'Do the portal\'s terms prohibit bots?', yes: 'Do not automate it', yesNote: 'Find another route' },
      { q: 'Are inputs documents or free text?', yes: 'Add an AI reading step', yesNote: 'Then the bot enters data' },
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
    subtitle: 'You approve the bot design and exceptions before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Task recorded with the person who does it; API and import checked.', foot: 'Gate: RPA is the right tool' },
      { title: 'Strategy & design', subtitle: 'Every step, the check after it, exceptions and who gets them.', foot: 'Gate: you approve the design' },
      { title: 'Development', subtitle: 'Stable selectors, credential vault, work queue and logging.', foot: 'Gate: runs in test environment' },
      { title: 'Testing', subtitle: 'Real past cases, slow screens, missing data, rejected values.', foot: 'Gate: your team signs off' },
      { title: 'Deployment', subtitle: 'Dedicated machine, supervised runs, then alone.', foot: 'Gate: named owner, alerts on' },
      { title: 'Monitoring', subtitle: 'Success rate, exceptions and screen changes.', foot: 'Ongoing: next task or retire' },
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
    title: 'Three mistakes that get bots switched off',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Using a bot where an API exists', 'It breaks with every screen update and costs more to maintain than an integration.', 'Check for an API, import or vendor feature first. Use RPA only where none exists.'],
        ['Building the demo, not the production bot', 'Works on one laptop, then fails on a slow screen, expired password or odd record.', 'Dedicated machine, credential vault, a check after each step, an exception route.'],
        ['Nobody watching after go-live', 'A portal changes layout, the bot fails nightly, the backlog is found a week later.', 'Alerts on failure, a daily run summary and a named owner for each bot.'],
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
    const title = textBlock(70, 210, 'Robotic Process Automation Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Software bots for repetitive business workflows: consulting, development, integration and managed RPA, with exceptions to people.', 1000, { size: 28, fill: C.muted });
    const chips = ['Consulting', 'Development', 'Integration', 'Managed RPA'];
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
  anatomy: 'What Robotic Process Automation Is and What It Can Do',
  decision: 'Is RPA the Right Tool for This Task? Five Questions',
  process: 'Our RPA Implementation Process: Six Phases, Each With a Gate',
  failures: 'Three Common RPA Mistakes and How to Avoid Them',
};

const page = {
  slug: 'services/robotic-process-automation',
  contentDir: 'content/seo-content/robotic-process-automation-seo',
  images: [
    { file: 'bot-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg,
      alt: 'Anatomy of a production RPA bot: work arrives in a queue, the bot signs in with credentials from a vault, reads the screen and finds the record, enters or updates values, checks the result on screen, sends anything it cannot complete to a named person with a screenshot, and logs every item, with alerts when a run fails.' },
    { file: 'rpa-decision.webp', heading: H2.decision, w: W, h: decision.h, svg: decision.svg,
      alt: 'Five questions before building an RPA bot: if the system has an API or import, integrate instead; if the screens change often, ask the vendor or keep it manual; if the task runs only a few times a month, keep it manual with a checklist; if the portal\'s terms prohibit automated access, do not automate it; and if inputs are documents or free text, add an AI step that reads them before the bot enters the data.' },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg,
      alt: 'Six phases of an RPA project with the gate after each: discovery (task recorded and better routes ruled out), strategy and design (you approve the steps, checks and exceptions), development (runs in a test environment), testing on real past cases (your team signs off), supervised deployment on a dedicated machine (named owner and alerts on) and monitoring of runs, exceptions and screen changes.' },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg,
      alt: 'Three common RPA mistakes: using a bot where an API exists, avoided by checking for an API, import or vendor feature first; building the demo rather than the production bot, avoided by using a dedicated machine, a credential vault, checks after each step and an exception route; and nobody watching after go-live, avoided by alerts, a daily run summary and a named owner for each bot.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Robotic Process Automation Services by Clickmasters: software bots for systems with no API, built, run and monitored, with exceptions sent to people.' },
  ],
};

export default page;
