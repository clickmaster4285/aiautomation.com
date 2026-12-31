// scripts/content-images/pages/business-process-automation.mjs
// Diagrams for /services/business-process-automation (content/services/business-process-automation.ts).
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
  ['Trigger', 'A form, email, new record or schedule starts the case.', 'RULE'],
  ['Checks', 'Required fields, duplicates, budgets and policy rules.', 'RULE'],
  ['Approvals', 'Routed by amount or type. Nobody approves their own request.', 'PERSON'],
  ['Actions', 'Records created and updated in CRM, accounting, HR and ops.', 'RULE'],
  ['Exceptions', 'Unusual cases to a named person, with the context to decide.', 'PERSON'],
  ['Record', 'Every step, decision and approver logged.', 'RULE'],
];
const anatomy = compose(
  {
    kicker: 'Anatomy of an automated process',
    title: 'Trigger, check, approve, act, handle exceptions, record',
    subtitle: 'Rules run the routine path. People approve spend and decide the exceptions.',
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
    svg += text(W / 2, ly + 48, 'Nothing fails quietly: stuck cases and errors alert the owner', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'AI steps read documents and free text; their output is checked against your records first.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * bh + gapY + 40 + lh };
  }
);

// 2. Is it ready to automate: decision chain -----------------------------------
const decision = compose(
  {
    kicker: 'Should you automate it?',
    title: 'Five questions before automating a process',
    subtitle: 'Ask them in this order. The first two matter more than the technology.',
  },
  (top) => {
    const items = [
      { q: 'Is there nobody who owns the process?', yes: 'Agree an owner first', yesNote: 'Rules need one approver' },
      { q: 'Does each team run it differently?', yes: 'Agree one version', yesNote: 'Map it, remove steps' },
      { q: 'Does it run only a few times a month?', yes: 'Keep it manual', yesNote: 'Use a checklist' },
      { q: 'Does a step use a system with no API?', yes: 'Plan integration or RPA', yesNote: 'For that step only' },
      { q: 'Does a step commit money or affect a person?', yes: 'Keep a named approver', yesNote: 'Automate around them' },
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
    subtitle: 'You approve the process map, rules and approvers before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Steps, systems, approvers and exceptions, from the people who run it.', foot: 'Gate: process and owner agreed' },
      { title: 'Strategy & mapping', subtitle: 'Current map, steps removed, rules, limits and exceptions written down.', foot: 'Gate: you approve the map' },
      { title: 'Development', subtitle: 'Triggers, checks, approvals, system updates, AI steps and logging.', foot: 'Gate: runs on test data' },
      { title: 'Testing', subtitle: 'Real cases, including missing data, rejections and outages.', foot: 'Gate: process owner signs off' },
      { title: 'Deployment', subtitle: 'Switched on by team, site or case type. Training handed over.', foot: 'Gate: named owner, alerts on' },
      { title: 'Monitoring', subtitle: 'Cycle time, exceptions and stuck cases, rules adjusted.', foot: 'Ongoing: next process' },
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
    title: 'Three mistakes that get automated processes worked around',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Automating the process as it is', 'Unnecessary steps and duplicate approvals run faster, and people work around the gaps.', 'Map it with the people who run it and remove steps before automating the rest.'],
        ['Designing only the happy path', 'The first missing field or rejected approval stops the case, unnoticed for days.', 'Design the exceptions first: who gets them, with what context, by when.'],
        ['No process owner', 'Rules drift as different people edit the automation.', 'Name one owner who approves rule changes, with alerts and a monthly review.'],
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
    const title = textBlock(70, 210, 'Business Process Automation Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Processes that cross teams and systems, mapped, fixed and automated, with approvals and exceptions built in.', 1000, { size: 28, fill: C.muted });
    const chips = ['Purchasing', 'Orders', 'Onboarding', 'Approvals', 'Audit trail'];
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
  anatomy: 'What Business Process Automation Services Cover',
  decision: 'Is This Process Ready to Automate? Five Questions',
  process: 'Our Business Process Automation Process: Six Phases, Each With a Gate',
  failures: 'Three Common Business Process Automation Mistakes and How to Avoid Them',
};

const page = {
  slug: 'services/business-process-automation',
  contentDir: 'content/seo-content/business-process-automation-seo',
  images: [
    { file: 'process-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg,
      alt: 'Anatomy of an automated business process: a trigger starts the case, checks validate data and policy, approvals are routed by rule with the requester unable to approve their own request, actions update the CRM, accounting, HR and operations systems, exceptions go to a named person with context, and every step is recorded in an audit trail.' },
    { file: 'process-decision.webp', heading: H2.decision, w: W, h: decision.h, svg: decision.svg,
      alt: 'Five questions before automating a business process: if nobody owns it, agree an owner first; if each team runs it differently, agree one version and map it; if it runs only a few times a month, keep it manual with a checklist; if a step depends on a system with no API, plan an integration or RPA for that step; and if a step commits money or affects a person, keep a named approver in the process.' },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg,
      alt: 'Six phases of a business process automation project with the gate after each: discovery (process and owner agreed), strategy and mapping (you approve the map, rules and approvers), development (runs on test data), testing with real cases and exceptions (process owner signs off), staged deployment (named owner and alerts on) and monitoring of cycle time, exceptions and stuck cases.' },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg,
      alt: 'Three common business process automation mistakes: automating the process as it is, avoided by mapping it with the people who run it and removing steps first; designing only the happy path, avoided by designing exceptions first; and no process owner, avoided by naming one owner who approves rule changes, with alerts and a monthly review.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Business Process Automation Services by Clickmasters: processes that cross teams and systems, automated with approvals and exception handling.' },
  ],
};

export default page;
