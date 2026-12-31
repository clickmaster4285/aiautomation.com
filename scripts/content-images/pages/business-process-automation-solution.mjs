// scripts/content-images/pages/business-process-automation-solution.mjs (the service page uses business-process-automation.mjs)
// Diagrams for /solutions/business-process-automation (content/Solutions/business-process-automation.ts).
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

// 1. Anatomy of a business process ---------------------------------------------------
const LANES = [
  {
    label: 'THE PROCESS',
    steps: [
      ['Request', 'A form, email or system event starts it.'],
      ['Hand off', 'The next team gets the task with context.'],
      ['Approve', 'A named approver decides, with the facts.'],
      ['Update', 'Each system of record updated once.'],
      ['Close', 'Requester told; the record is kept.'],
    ],
    person: 2,
  },
  {
    label: 'AROUND THE PROCESS',
    steps: [
      ['Map', 'Steps, exceptions and owners as they are.'],
      ['Agree', 'One version, with the waste removed.'],
      ['Own', 'A named owner approves every change.'],
      ['Measure', 'Cycle time, rework, backlog, exceptions.'],
      ['Improve', 'The next change, tested before release.'],
    ],
    person: 2,
  },
];
const anatomy = compose(
  {
    kicker: 'Business process automation',
    title: 'From request to record, across teams and systems',
    subtitle: 'One agreed process, a named owner, approvals kept where they matter, and every system updated once.',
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
    svg += text(W / 2, ly + 48, 'Built on the systems you already run', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Microsoft 365, Google Workspace, your CRM, ERP, HR and service desk, joined by Power Automate, Zapier, Make or n8n.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Prioritisation factors --------------------------------------------------------
const PRIORITY_ROWS = [
  ['Volume', 'It runs every day or week', 'A few times a month or less'],
  ['Hand-offs', 'Several teams or systems touch it', 'One person does it start to finish'],
  ['Errors and rework', 'Mistakes, chasing and re-keying are common', 'It rarely goes wrong'],
  ['Clear rules', 'Most cases follow agreed rules', 'Every case is a judgement call'],
  ['System access', 'The systems have APIs or connectors', 'Key steps live in screens or paper'],
  ['Risk', 'Mistakes are visible and reversible', 'A wrong step is costly or hard to undo'],
];
const priority = compose(
  {
    kicker: 'Choosing a process',
    title: 'Six factors for picking the first process to automate',
    subtitle: 'Score each candidate process on all six. Start where most of the left-hand column is true.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [420, 670, 670],
      columns: ['Factor', 'Points to automating it first', 'Points to waiting'],
      rows: PRIORITY_ROWS,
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
    title: 'Six phases from process map to live, each with a gate',
    subtitle: 'The process map, owners, approvals and controls are agreed before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Map the process as it runs: steps, systems, owners, exceptions.', foot: 'Gate: first process agreed' },
      { title: 'Strategy & design', subtitle: 'One agreed version, systems of record, approvals, controls.', foot: 'Gate: process owner approves' },
      { title: 'Development', subtitle: 'Forms, hand-offs, approvals and system updates in your accounts.', foot: 'Gate: works on test cases' },
      { title: 'Testing', subtitle: 'Real past cases, exceptions, rejections, outages, access rights.', foot: 'Gate: teams sign off' },
      { title: 'Deployment', subtitle: 'One team or site first, alongside the old way briefly.', foot: 'Gate: owner and alerts live' },
      { title: 'Monitoring', subtitle: 'Cycle time, backlog, exceptions, rework and control checks.', foot: 'Ongoing: next process' },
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
    title: 'Three mistakes that make process automation backfire',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Starting with the biggest process', 'The project drags on, the scope keeps growing and nothing goes live.', 'One bounded process with one owner first; reuse what you build for the next.'],
        ['No system of record for each field', 'Two systems overwrite each other and nobody knows which value is right.', 'Decide which system owns each field; everything else reads from it.'],
        ['Automating away a control', 'An approval or a check between two people quietly disappears.', 'List the controls before building and keep each one, with an audit trail.'],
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
    const title = textBlock(70, 210, 'Business Process Automation: Examples by Department', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'End-to-end processes across teams and systems, and how to choose the first one to automate.', 1000, { size: 28, fill: C.muted });
    const chips = ['Finance', 'HR', 'IT', 'Operations', 'Sales'];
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
  anatomy: 'How business process automation works from request to record. The process: a request starts from a form, email or system event; the next team gets the task with its context; a named approver decides with the facts in front of them; each system of record is updated once; and the requester is told and the record is kept. Around the process: steps, exceptions and owners are mapped as they really run; one version is agreed with the waste removed; a named owner approves every change; cycle time, rework, backlog and exceptions are measured; and the next change is tested before release.',
  priority: 'Six factors for choosing the first process to automate. Volume: automate first if it runs every day or week, wait if only a few times a month. Hand-offs: first if several teams or systems touch it, wait if one person does it start to finish. Errors and rework: first if mistakes, chasing and re-keying are common, wait if it rarely goes wrong. Clear rules: first if most cases follow agreed rules, wait if every case is a judgement call. System access: first if the systems have APIs or connectors, wait if key steps live in screens or on paper. Risk: first if mistakes are visible and reversible, wait if a wrong step is costly or hard to undo.',
  process: 'Six phases of a business process automation project with the gate after each: discovery maps the process as it runs, with steps, systems, owners and exceptions; strategy and design agree one version, the system of record for each field, approvals and controls, approved by the process owner; development builds forms, hand-offs, approvals and system updates in your accounts; testing uses real past cases, exceptions, rejections, outages and access rights (teams sign off); deployment starts with one team or site alongside the old way briefly; and monitoring tracks cycle time, backlog, exceptions, rework and control checks.',
  failures: 'Three common business process automation mistakes: starting with the biggest process, avoided by automating one bounded process with one owner first and reusing what you build; having no system of record for each field, avoided by deciding which system owns each field so everything else reads from it; and automating away a control such as an approval or a check between two people, avoided by listing the controls before building and keeping each one with an audit trail.',
};

const H2 = {
  anatomy: 'What Business Process Automation Covers: From Request to Record',
  priority: 'How to Choose Which Process to Automate First: Six Factors',
  process: 'From Process Map to Live Process: Six Phases, Each With a Gate',
  failures: 'Where Business Process Automation Goes Wrong: Three Mistakes to Avoid',
};

const page = {
  slug: 'solutions/business-process-automation',
  contentDir: 'content/seo-content/business-process-automation-solution-seo',
  images: [
    { file: 'process-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'priority-factors.webp', heading: H2.priority, w: W, h: priority.h, svg: priority.svg, alt: ALT.priority },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Business Process Automation by Clickmasters: examples by department of end-to-end processes across teams and systems, and how to choose the first one to automate.' },
  ],
};

export default page;
