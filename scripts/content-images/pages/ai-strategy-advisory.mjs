// scripts/content-images/pages/ai-strategy-advisory.mjs
// Diagrams for /services/ai-strategy-advisory (content/services/ai-strategy-advisory.ts).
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

// 1. What the engagement delivers ------------------------------------------------
const STEPS = [
  ['Inventory', 'Processes, tools, data and the AI your staff already use.', 'LISTEN'],
  ['Score', 'Each idea rated on value, feasibility, risk and effort.', 'EVIDENCE'],
  ['Choose the route', 'Rule, tool you own, platform, custom build, or not now.', 'DECIDE'],
  ['Guardrails', 'AI use policy, approved tools, data rules and training.', 'POLICY'],
  ['Roadmap', 'The first three projects, each with a measure and an owner.', 'PLAN'],
  ['First result', 'One project built and measured against its baseline.', 'PROOF'],
];
const anatomy = compose(
  {
    kicker: 'What AI strategy consulting delivers',
    title: 'Inventory, score, choose, guard, plan, prove',
    subtitle: 'Not a slide deck about AI in general: a ranked list of your own processes, a route for each, and one measured result.',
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
      const key = tag === 'DECIDE';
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
    svg += text(W / 2, ly + 48, 'Every recommendation has a measure, an owner and a cost', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'And a list of ideas we recommend you do not pursue yet, with the reason.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * bh + gapY + 40 + lh };
  }
);

// 2. Five questions for every AI idea ---------------------------------------------
const readiness = compose(
  {
    kicker: 'Scoring ideas',
    title: 'Five questions we ask of every AI idea',
    subtitle: 'Asked in this order. Most ideas leave the list at the first two, and that is a good result.',
  },
  (top) => {
    const items = [
      { q: 'Is the task rare, or worth little when done?', yes: 'Leave it for now', yesNote: 'Not worth a project' },
      { q: 'Could a rule or a feature you own do it?', yes: 'Automate without AI', yesNote: 'Workflow or a setting' },
      { q: 'Is the data it needs missing or scattered?', yes: 'Fix the data first', yesNote: 'Integration before AI' },
      { q: 'Could a wrong answer harm someone?', yes: 'A person decides', yesNote: 'AI drafts, person approves' },
      { q: 'Does a tool you already pay for do it?', yes: 'Switch it on, measure', yesNote: 'Build only the gap' },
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
    title: 'Six phases from audit to a first result, each with a gate',
    subtitle: 'You approve the shortlist, the roadmap and the policy before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Interviews, process walk-throughs, tool and data inventory.', foot: 'Gate: scope agreed' },
      { title: 'Assessment', subtitle: 'Ideas scored on value, feasibility, risk and effort.', foot: 'Gate: shortlist agreed' },
      { title: 'Roadmap', subtitle: 'Sequence, route, cost range, owner and measure for each.', foot: 'Gate: you approve it' },
      { title: 'Guardrails', subtitle: 'AI use policy, approved tools, data rules, training.', foot: 'Gate: policy adopted' },
      { title: 'First project', subtitle: 'One item built or switched on, against a baseline.', foot: 'Gate: result measured' },
      { title: 'Review', subtitle: 'Results, lessons, and the next items on the roadmap.', foot: 'Ongoing: update roadmap' },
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
    title: 'Three mistakes that turn AI strategy into shelfware',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Starting with the tool', 'Licences are bought first, then people look for something to use them on.', 'Start from processes and a measure; choose tools last.'],
        ['Pilots with no measure', 'Pilots never scale and never stop, because nobody agreed what success looks like.', 'A baseline, a target and a stop rule before any pilot starts.'],
        ['Ignoring people and policy', 'Staff use unapproved tools with company data, or ignore the new ones.', 'A short AI use policy, approved tools and practical training.'],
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
    const title = textBlock(70, 210, 'AI Strategy Consulting', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'A ranked list of where AI pays off in your business, the route for each, the guardrails, and one measured first result.', 1000, { size: 28, fill: C.muted });
    const chips = ['Assessment', 'Roadmap', 'Tools', 'AI policy', 'First build'];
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
  anatomy: 'What AI Strategy Consulting Includes',
  readiness: 'How We Decide Which AI Ideas Are Worth Doing',
  process: 'How an AI Strategy Engagement Works: Six Phases, Each With a Gate',
  failures: 'Three Common AI Strategy Mistakes and How to Avoid Them',
};

const page = {
  slug: 'services/ai-strategy-advisory',
  contentDir: 'content/seo-content/ai-strategy-advisory-seo',
  images: [
    { file: 'strategy-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg,
      alt: 'What AI strategy consulting delivers: an inventory of processes, tools, data and the AI staff already use; each idea scored on value, feasibility, risk and effort; a route chosen for each, from a simple rule or a tool you own to a platform, a custom build or not now; guardrails including an AI use policy, approved tools, data rules and training; a roadmap of the first three projects with a measure and an owner each; and one project built and measured against its baseline.' },
    { file: 'readiness-questions.webp', heading: H2.readiness, w: W, h: readiness.h, svg: readiness.svg,
      alt: 'Five questions asked of every AI idea: if the task is rare or worth little, leave it for now; if a rule or a feature you own could do it, automate without AI; if the data it needs is missing or scattered, fix the data first; if a wrong answer could harm someone, keep a person deciding with AI drafting; and if a tool you already pay for does it, switch it on and measure, building only the gap.' },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg,
      alt: 'Six phases of an AI strategy engagement with the gate after each: discovery (interviews, process walk-throughs, tool and data inventory), assessment (ideas scored, shortlist agreed), roadmap (sequence, route, cost range, owner and measure, which you approve), guardrails (AI use policy, approved tools, data rules and training adopted), a first project built or switched on against a baseline, and a review that updates the roadmap.' },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg,
      alt: 'Three common AI strategy mistakes: starting with the tool, avoided by starting from processes and a measure and choosing tools last; pilots with no measure, avoided with a baseline, a target and a stop rule before any pilot; and ignoring people and policy, avoided with a short AI use policy, approved tools and practical training.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Strategy Consulting by Clickmasters: a ranked list of where AI pays off in your business, the route for each, the guardrails, and one measured first result.' },
  ],
};

export default page;
