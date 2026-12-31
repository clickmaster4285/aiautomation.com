// scripts/content-images/pages/crm-automation.mjs
// Diagrams for /solutions/crm-automation (content/Solutions/crm-automation.ts).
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

// 1. The CRM automation loop ------------------------------------------------------
const STEPS = [
  ['Trigger', 'A form, email, call, meeting or payment starts the workflow.', 'EVENT'],
  ['Create and clean', 'One record: matched to existing ones, normalised, source stored.', 'RULES'],
  ['Assign', 'An owner by territory, product or round robin, and the next task.', 'RULES'],
  ['Move the stage', 'The deal moves when the facts say so: meeting, proposal, signature.', 'RULES'],
  ['Approve', 'Discounts, large deals and exceptions pause for a person.', 'PERSON'],
  ['Sync', 'Calendar, accounting, support and chat hear about the change.', 'WORKFLOW TOOL'],
];
const loop = compose(
  {
    kicker: 'CRM automation',
    title: 'Trigger, clean, assign, move, approve, sync',
    subtitle: 'Each step replaces work that usually depends on someone remembering to do it.',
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
      const person = tag === 'PERSON';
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
    svg += text(W / 2, ly + 48, 'Every action is logged back to the CRM you already use', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Native CRM workflows first; n8n, Make or Zapier only for what the CRM cannot reach.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * bh + gapY + 40 + lh };
  }
);

// 2. Readiness questions ---------------------------------------------------------
const readiness = compose(
  {
    kicker: 'Are you ready?',
    title: 'Five questions before automating your CRM',
    subtitle: 'Ask them in this order. The first two stop more projects than the rest.',
  },
  (top) => {
    const items = [
      { q: 'Does the team disagree on what each pipeline stage means?', yes: 'Define the stages first', yesNote: 'Entry and exit rules for each' },
      { q: 'Is the CRM full of duplicates and records with no owner?', yes: 'Clean it up first', yesNote: 'Then enforce the rules' },
      { q: 'Do only a handful of new records arrive each week?', yes: 'Keep it manual for now', yesNote: 'Write the routine down' },
      { q: 'Does nobody own the CRM and its rules?', yes: 'Name an owner first', yesNote: 'Someone who decides' },
      { q: 'Is the CRM about to be replaced?', yes: 'Automate after the move', yesNote: 'Not before' },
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
    subtitle: 'You approve the stages, fields, routing and approvals before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Existing workflows, data quality and where records are lost.', foot: 'Gate: first workflows agreed' },
      { title: 'Strategy & design', subtitle: 'Stages, required fields, merge rules, routing and approvals.', foot: 'Gate: sales or ops lead approves' },
      { title: 'Development', subtitle: 'Built in a sandbox or test pipeline, every workflow documented.', foot: 'Gate: works on test records' },
      { title: 'Testing', subtitle: 'Duplicates, missing fields, reassignment, failed syncs, a rep leaving.', foot: 'Gate: sales ops signs off' },
      { title: 'Deployment', subtitle: 'Live in stages; old workflows retired as new ones replace them.', foot: 'Gate: named owner, alerts on' },
      { title: 'Monitoring', subtitle: 'Failed runs, duplicates, unowned records and stalled deals.', foot: 'Ongoing: next workflows' },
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
    title: 'Three mistakes that get CRM automation switched off',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Workflow sprawl', 'Hundreds of workflows nobody owns, two editing the same field, records changing for no visible reason.', 'One owner, clear names, a record of every workflow, and regular retirement of what no longer runs.'],
        ['Automating dirty data', 'Duplicates routed to several reps, customers emailed twice, reports nobody trusts.', 'Clean up first, then enforce matching and required fields by rule on every new record.'],
        ['Silent failures', 'A connection expires or hits an API limit, and leads stop arriving with no visible error.', 'Alerts to a named person, retries, credentials on accounts you own, a weekly failed-run check.'],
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
    const title = textBlock(70, 210, 'CRM Automation Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Clean records, the right owner and the next step for every lead and deal, in the CRM you already use.', 1000, { size: 28, fill: C.muted });
    const chips = ['HubSpot', 'Salesforce', 'Zoho', 'GoHighLevel', 'n8n / Make / Zapier'];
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
  loop: 'What CRM Automation Covers, and What It Does Not',
  readiness: 'Is Your CRM Ready to Automate? Five Questions',
  process: 'How We Build CRM Automation: Six Phases, Each With a Gate',
  failures: 'Three Common CRM Automation Mistakes and How to Avoid Them',
};

const page = {
  slug: 'solutions/crm-automation',
  contentDir: 'content/seo-content/crm-automation-seo',
  images: [
    { file: 'crm-loop.webp', heading: H2.loop, w: W, h: loop.h, svg: loop.svg,
      alt: 'The CRM automation loop: an event such as a form, email, call, meeting or payment triggers the workflow; the record is created or updated, de-duplicated and normalised; an owner and the next task are assigned; the deal stage moves when the facts say it should; discounts, large deals and exceptions pause for a person to approve; and calendar, accounting, support and chat are synced, with every action logged back to the CRM.' },
    { file: 'readiness-questions.webp', heading: H2.readiness, w: W, h: readiness.h, svg: readiness.svg,
      alt: 'Five questions before automating a CRM: if the team does not agree what each pipeline stage means, define the stages first; if the CRM is full of duplicates and records without owners, clean it up first; if only a handful of new records arrive each week, keep the process manual for now; if nobody owns the CRM and its rules, name an owner first; and if the CRM is about to be replaced, automate after the move, not before.' },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg,
      alt: 'Six phases of a CRM automation project with the gate after each: discovery (existing workflows, data quality and lost records mapped), strategy and design (you approve the stages, fields, routing rules and approvals), development (built in a sandbox or test pipeline), testing through every route including duplicates, missing fields and reassignment (sales operations signs off), deployment in stages with alerts on, and monitoring of failed runs, duplicates and records without owners.' },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg,
      alt: 'Three common CRM automation mistakes: workflow sprawl, avoided with one owner, clear names, a record of every workflow and regular retirement of unused ones; automating dirty data, avoided by cleaning up first and enforcing matching and required fields by rule; and silent failures, avoided with error alerts to a named person, retries, credentials on client-owned accounts and a weekly failed-run check.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'CRM Automation Services by Clickmasters: clean records, the right owner and the next step for every lead and deal, in the CRM you already use.' },
  ],
};

export default page;
