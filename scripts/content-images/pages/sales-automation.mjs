// scripts/content-images/pages/sales-automation.mjs
// Diagrams for /solutions/sales-automation (content/Solutions/sales-automation.ts).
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

// 1. Deal lifecycle ---------------------------------------------------------------
const LANES = [
  {
    label: 'WINNING THE DEAL',
    steps: [
      ['Meet', 'Meeting booked; a brief from the CRM.'],
      ['Follow up', 'Recap and next steps drafted for the rep.'],
      ['Progress', 'Stage tasks and exit criteria.'],
      ['Propose', 'Quote from the CRM; discounts approved.'],
      ['Close', 'Contract signed; deal marked won.'],
    ],
    person: 3,
  },
  {
    label: 'AFTER THE SIGNATURE',
    steps: [
      ['Hand off', 'Onboarding, invoicing and project set up.'],
      ['Kick off', 'Welcome, owners and first tasks.'],
      ['Check in', 'Usage and health signals to the owner.'],
      ['Renew', 'Renewal reminders well before the date.'],
      ['Report', 'Pipeline, forecast, win and loss reasons.'],
    ],
    person: 3,
  },
];
const lifecycle = compose(
  {
    kicker: 'Sales automation',
    title: 'From qualified lead to renewal',
    subtitle: 'Your stages and approval rules, the CRM as the record, a rep on every relationship.',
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
    svg += text(W / 2, ly + 48, 'Built inside the CRM your sales team already uses', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'HubSpot, Salesforce, Pipedrive, Zoho, GoHighLevel. Reps approve what prospects receive.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Readiness questions ---------------------------------------------------------
const readiness = compose(
  {
    kicker: 'Are you ready?',
    title: 'Five questions before automating sales',
    subtitle: 'Ask them in this order before choosing any tool.',
  },
  (top) => {
    const items = [
      { q: 'Do your pipeline stages mean different things to different reps?', yes: 'Write exit criteria first', yesNote: 'What must be true to move on' },
      { q: 'Is the CRM out of date or half filled in?', yes: 'Fix the data first', yesNote: 'Automation repeats bad data' },
      { q: 'Do quotes and discounts go out without approval?', yes: 'Agree approval limits', yesNote: 'Who signs off what, in writing' },
      { q: 'Do you close only a few deals a month?', yes: 'Use CRM tasks and templates', yesNote: 'No custom workflow needed yet' },
      { q: 'Do you plan automated cold email or LinkedIn outreach?', yes: 'Check rules and reputation first', yesNote: 'Consent, sending limits, platform terms' },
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
    subtitle: 'Stages, approval limits and what may be sent automatically are agreed before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Pipeline, stages, deal data, rep time, handoffs, where deals stall.', foot: 'Gate: first workflow agreed' },
      { title: 'Strategy & design', subtitle: 'Exit criteria, tasks, approvals, templates, handoff, what is sent.', foot: 'Gate: sales lead approves' },
      { title: 'Development', subtitle: 'Workflows, quotes and handoffs built in your CRM and accounts.', foot: 'Gate: works on test deals' },
      { title: 'Testing', subtitle: 'Real past deals, edge cases, stop rules, approval paths.', foot: 'Gate: reps sign off' },
      { title: 'Deployment', subtitle: 'One team, stage or workflow at a time; reps briefed.', foot: 'Gate: owner and alerts live' },
      { title: 'Monitoring', subtitle: 'Stalled deals, cycle time, approvals, replies, opt-outs.', foot: 'Ongoing: next workflow' },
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
    title: 'Three mistakes that make sales automation backfire',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Automating a fuzzy pipeline', 'Stages mean different things, tasks fire at the wrong time and the forecast is wrong.', 'Exit criteria for every stage and required fields before a deal can move.'],
        ['Sequences that never stop', 'Prospects are chased after replying or buying; complaints damage your email reputation.', 'Stop on reply, meeting, purchase or opt-out; volume limits; reps approve first emails.'],
        ['Dropping the ball after the win', 'Onboarding and invoicing start late, and the customer repeats everything.', 'Closed-won starts a handoff with a checklist, an owner and the deal context.'],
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
    const title = textBlock(70, 210, 'Sales Automation Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Follow-up, quotes, approvals and handoffs built into your CRM, so reps spend their time with buyers.', 1000, { size: 28, fill: C.muted });
    const chips = ['HubSpot', 'Salesforce', 'Pipedrive', 'Zoho', 'GoHighLevel'];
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
  lifecycle: 'Sales automation from qualified lead to renewal. Winning the deal: a meeting is booked with a brief from the CRM; a recap and next steps are drafted for the rep; stage tasks and exit criteria move the deal on; a quote is built from the CRM and discounts are approved by a person; and the contract is signed and the deal marked won. After the signature: onboarding, invoicing and the project are set up; a kickoff assigns owners and first tasks; usage and health signals go to the account owner; renewal reminders go out well before the date, handled by a person; and pipeline, forecast and win and loss reasons are reported.',
  readiness: 'Five questions before automating sales: if pipeline stages mean different things to different reps, write exit criteria first; if the CRM is out of date or half filled in, fix the data first because automation repeats bad data; if quotes and discounts go out without approval, agree approval limits in writing; if you close only a few deals a month, use CRM tasks and templates; and if you plan automated cold email or LinkedIn outreach, check consent, sending limits and platform terms first.',
  process: 'Six phases of a sales automation project with the gate after each: discovery (pipeline, stages, deal data, rep time, handoffs and where deals stall), strategy and design (exit criteria, tasks, approvals, templates, handoff and what is sent automatically, approved by the sales lead), development (workflows, quotes and handoffs built in your CRM and accounts), testing on real past deals, edge cases, stop rules and approval paths (reps sign off), deployment one team, stage or workflow at a time, and monitoring of stalled deals, cycle time, approvals, replies and opt-outs.',
  failures: 'Three common sales automation mistakes: automating a fuzzy pipeline, avoided with exit criteria for every stage and required fields before a deal can move; sequences that never stop, avoided by stopping on reply, meeting, purchase or opt-out, limiting volume and having reps approve first emails; and dropping the ball after the win, avoided by starting a handoff with a checklist, an owner and the deal context when a deal closes.',
};

const H2 = {
  lifecycle: 'What Sales Automation Covers: From Qualified Lead to Renewal',
  readiness: 'Is Your Sales Process Ready to Automate? Five Questions',
  process: 'How We Build Sales Automation: Six Phases, Each With a Gate',
  failures: 'Three Common Sales Automation Mistakes and How to Avoid Them',
};

const page = {
  slug: 'solutions/sales-automation',
  contentDir: 'content/seo-content/sales-automation-seo',
  images: [
    { file: 'deal-lifecycle.webp', heading: H2.lifecycle, w: W, h: lifecycle.h, svg: lifecycle.svg, alt: ALT.lifecycle },
    { file: 'readiness-questions.webp', heading: H2.readiness, w: W, h: readiness.h, svg: readiness.svg, alt: ALT.readiness },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Sales Automation Services by Clickmasters: follow-up, quotes, approvals and handoffs built into your CRM, so reps spend their time with buyers.' },
  ],
};

export default page;
