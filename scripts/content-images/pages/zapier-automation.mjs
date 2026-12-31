// scripts/content-images/pages/zapier-automation.mjs
// Diagrams for /platforms/zapier-automation-services (content/Platforms/zapier-automation-service.ts).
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

// 1. Anatomy of a well-built Zap ---------------------------------------------------
const LANES = [
  {
    label: 'THE ZAP',
    steps: [
      ['Trigger', 'A form entry, payment or new record. Instant if possible.', 'FREE'],
      ['Filter', 'Stops runs that should not continue.', 'FREE'],
      ['Lookup', 'Finds the existing record, so nothing is duplicated.', 'TASK'],
      ['Format', 'Cleans dates, names and codes between apps.', 'FREE'],
      ['Act', 'Creates and updates records, sends messages.', 'TASK'],
    ],
  },
  {
    label: 'AROUND THE ZAP',
    steps: [
      ['Paths', 'Different cases follow different steps.', 'FREE'],
      ['AI step', 'Reads or drafts free text, only where rules cannot.', '1-5x'],
      ['Error path', 'A named owner gets the details.', 'TASK'],
      ['Replay', 'Failed runs re-run once the cause is fixed.', ''],
      ['Owner & docs', 'Named owner, clear names, written up.', ''],
    ],
  },
];
const anatomy = compose(
  {
    kicker: 'Zapier automation',
    title: 'What goes into a well-built Zap',
    subtitle: 'Filters and lookups come early. Errors go to a person. Free steps are marked; task steps are what you pay for.',
  },
  (top) => {
    const n = 5;
    const gap = 40;
    const colW = (W - PAD * 2 - gap * (n - 1)) / n;
    const bh = 240;
    const labelH = 56;
    const laneGap = 50;
    let svg = '';
    LANES.forEach((lane, li) => {
      const y0 = top + li * (labelH + bh + laneGap);
      svg += pill(PAD, y0, lane.label, { size: 20 }).svg;
      lane.steps.forEach(([t, d, tag], i) => {
        const x = PAD + i * (colW + gap);
        const y = y0 + labelH;
        const ai = tag === '1-5x';
        svg += box(x, y, colW, bh, t, d, { titleSize: 30, subSize: 24, fill: ai ? C.brandSoft : C.paper });
        if (tag) {
          const label = tag === '1-5x' ? '1-5x TASKS' : tag;
          const tagOpts = { size: 16, fill: tag === 'FREE' ? C.secondary : C.brand, color: tag === 'FREE' ? C.ink : C.paper };
          const tw = pill(0, 0, label, tagOpts).w;
          svg += pill(x + colW - 20 - tw, y + 20, label, tagOpts).svg;
        }
        if (li === 0 && i < n - 1) svg += arrow(x + colW + 4, y + bh / 2, x + colW + gap - 4, y + bh / 2);
      });
    });
    const ly = top + 2 * (labelH + bh) + laneGap + 40;
    const lh = 110;
    svg += rect(PAD, ly, W - PAD * 2, lh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ly + 48, 'Built in your Zapier account, with your connections', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Every run in Zap history, failures alerted to a named person, task use estimated before launch.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Task usage -----------------------------------------------------------------
const taskUsage = compose(
  {
    kicker: 'Tasks and cost',
    title: 'What uses Zapier tasks, and what does not',
    subtitle: 'Based on Zapier’s help centre, December 2026. Check the current pricing page before choosing a plan.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [520, 620, 620],
      columns: ['Step', 'Uses tasks?', 'Design tip'],
      rows: [
        ['Trigger', 'No', 'Use instant triggers where speed matters'],
        ['Filter, Paths, Formatter, Delay', 'No', 'Filter early, before any action runs'],
        ['Action that succeeds', 'Yes, one per run', 'One Zap per job; no near-copies'],
        ['Search', 'Usually one', 'Search first, then update, not create'],
        ['AI by Zapier step', '1, 3 or 5 times the rate', 'Choose the model tier on purpose'],
        ['Steps that never ran', 'No', 'A failed step stops later task use'],
      ],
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
    title: 'Six phases from audit to live Zaps, each with a gate',
    subtitle: 'Task use is estimated before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'The process, the apps and any Zaps already running.', foot: 'Gate: scope agreed' },
      { title: 'Design', subtitle: 'Triggers, steps, lookups, error paths and task estimate.', foot: 'Gate: you approve the design' },
      { title: 'Build', subtitle: 'Zaps in your account, with clear names and folders.', foot: 'Gate: runs on test records' },
      { title: 'Testing', subtitle: 'Real records, failures, duplicates and missing fields.', foot: 'Gate: your team signs off' },
      { title: 'Launch', subtitle: 'Zaps switched on one at a time, alerts and replay set.', foot: 'Gate: named owner' },
      { title: 'Monitoring', subtitle: 'Errors, held runs and task use reviewed; changes made.', foot: 'Ongoing: next Zap' },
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
    title: 'Three Zapier mistakes that cost time and tasks',
    subtitle: 'What happens, and the habit that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Zaps on one person’s logins', 'They leave or change a password, and several Zaps stop at once.', 'Shared or service-account connections, and a named owner for each Zap.'],
        ['Create steps without a lookup', 'Every run adds a new record, and the CRM fills with duplicates.', 'Search first; update the existing record, create only if none is found.'],
        ['Nobody watching errors', 'Failed and held runs pile up unseen until a customer complains.', 'An error path that alerts a named person, Autoreplay and a weekly check.'],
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
    const title = textBlock(70, 210, 'Zapier Automation Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Zaps built, fixed and looked after, with error alerts and sensible task use.', 1000, { size: 28, fill: C.muted });
    const chips = ['Multi-step Zaps', 'Audits', 'Webhooks', 'AI steps'];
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
  anatomy: 'Anatomy of a well-built Zap: a trigger starts the run, a filter stops runs that should not continue, a lookup finds the existing record so nothing is duplicated, Formatter steps clean the data, Paths branch on the result, actions update your apps, an optional AI by Zapier step reads or drafts text, and an error path alerts a named owner so failed runs can be replayed.',
  tasks: 'What uses Zapier tasks and what does not, with a design tip for each: triggers use no tasks, so use instant triggers where speed matters; Filter, Paths, Formatter and Delay steps use no tasks, so filter early; each action that succeeds uses one task per run, so keep one Zap per job; a search usually uses one, so search first and update rather than create; an AI by Zapier step uses 1, 3 or 5 times the rate, so choose the model tier on purpose; and steps that never ran use none.',
  process: 'Six phases of a Zapier automation project with the gate after each: discovery reviews the process, apps and any existing Zaps (gate: scope agreed); design maps triggers, steps, lookups, error paths and estimated task use (gate: you approve the design); build creates the Zaps in your account with clear names and folders (gate: runs on test records); testing uses real records, failures and duplicates (gate: your team signs off); launch switches Zaps on one at a time with alerts and Autoreplay set (gate: named owner); and monitoring reviews errors and task use and makes changes.',
  failures: 'Three common Zapier mistakes: building Zaps on one person\'s logins, so they stop when that person leaves, avoided with shared or service-account connections and a named owner; using create steps without a lookup, which fills your CRM with duplicates, avoided by searching first and updating the existing record; and nobody watching errors, so failed runs pile up unseen, avoided with an error path that alerts a named person, Autoreplay and a weekly check.',
};

const H2 = {
  anatomy: 'What a Zapier Expert Does That a Quick Zap Does Not',
  tasks: 'How Zapier Counts Tasks, and How We Design Zaps to Use Fewer',
  process: 'How We Build Zaps: Six Phases, Each With a Gate',
  failures: 'Three Zapier Mistakes That Cost Time and Tasks',
};

const page = {
  slug: 'platforms/zapier-automation-services',
  contentDir: 'content/seo-content/zapier-automation-seo',
  images: [
    { file: 'zap-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'task-usage.webp', heading: H2.tasks, w: W, h: taskUsage.h, svg: taskUsage.svg, alt: ALT.tasks },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Zapier Automation Services by Clickmasters: Zaps built, fixed and looked after, with error alerts and sensible task use.' },
  ],
};

export default page;
