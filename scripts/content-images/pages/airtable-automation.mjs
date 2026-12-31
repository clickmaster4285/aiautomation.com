// scripts/content-images/pages/airtable-automation.mjs
// Diagrams for /platforms/airtable-automation-services (content/Platforms/airtable-automation-service.ts).
// Every diagram shows content from the page itself; no company claims beyond the published process.
// Heights are computed from content; keep the `fig(..., height)` values in the page file in sync.
import { C, frame, box, sequence, table, text, rect, pill, textBlock, SERIF } from '../lib.mjs';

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

// 1. Anatomy of a well-run Airtable base ------------------------------------------------
const LANES = [
  {
    label: 'THE DATA',
    steps: [
      ['One table per thing', 'Clients, projects, tasks, people.', ''],
      ['Linked records', 'Connected, not copied text.', ''],
      ['Lookups & rollups', 'Only where a view needs them.', ''],
      ['One status field', 'Agreed values per record.', ''],
      ['Archive', 'Old records moved out on a schedule.', ''],
    ],
    arrows: false,
  },
  {
    label: 'AROUND THE DATA',
    steps: [
      ['Automations', 'Clear trigger, named owner.', ''],
      ['Scripts', 'Logic built-in actions cannot do.', 'LIMITS'],
      ['Interfaces', 'Each team sees what it needs.', ''],
      ['Integrations', 'Narrow tokens and webhooks.', 'API'],
      ['Limits checked', 'Runs, records and API, monthly.', ''],
    ],
    arrows: false,
  },
];
const anatomy = compose(
  {
    kicker: 'Airtable automation',
    title: 'What goes into a well-run Airtable base',
    subtitle: 'Automations are one layer. The data model underneath decides whether they keep working.',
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
        const hl = Boolean(tag);
        svg += box(x, y, colW, bh, t, d, { titleSize: 30, subSize: 24, fill: hl ? C.brandSoft : C.paper });
        if (tag) {
          const tagOpts = { size: 16, fill: C.brand, color: C.paper };
          const tw = pill(0, 0, tag, tagOpts).w;
          svg += pill(x + colW - 20 - tw, y + bh - 20 - 38, tag, tagOpts).svg;
        }
      });
    });
    const ly = top + 2 * (labelH + bh) + laneGap + 40;
    const lh = 110;
    svg += rect(PAD, ly, W - PAD * 2, lh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ly + 48, 'Built in your Airtable workspace, within your plan', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Runs and API calls estimated before launch, and automations turned off before anything is deleted.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Audit checks ----------------------------------------------------------------
const audit = compose(
  {
    kicker: 'Base audit',
    title: 'Six checks in an Airtable base audit',
    subtitle: 'What we look at before adding anything to an existing base. Risks come first in the report.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [380, 690, 690],
      columns: ['Area', 'What we look for', 'Why it matters'],
      rows: [
        ['Structure', 'Typed text that should be linked records; tables doing several jobs', 'Automations match text and break when names change'],
        ['Computed fields', 'Lookups, rollups and formulas the base does not need', 'Every change recalculates them and the base slows down'],
        ['Automations', 'Overlapping triggers, duplicate sends, turned-off ones still counting', 'Runs are wasted and people get the same message twice'],
        ['Scripts', 'Unexplained code, hard-coded keys, scripts near the limits', 'Failures nobody can diagnose, and keys that leak'],
        ['Integrations', 'Polling tools, over-scoped tokens, webhooks about to expire', 'API limits are hit and other connections fail'],
        ['Access', 'Former staff and freelancers who can edit; data shown too widely', 'Changes and data exposure nobody approved'],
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
    title: 'Six phases from audit to live, each with a gate',
    subtitle: 'Tables, links, automations and run estimates are agreed before anything is built.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery & audit', subtitle: 'Base, plan, automations, scripts, integrations, access.', foot: 'Gate: scope agreed' },
      { title: 'Design', subtitle: 'Tables, links, fields, interfaces, run and API estimates.', foot: 'Gate: you approve the design' },
      { title: 'Build', subtitle: 'In a copy of the base: migration, automations, integrations.', foot: 'Gate: runs on test records' },
      { title: 'Testing', subtitle: 'Real records, edge cases, limits and failures.', foot: 'Gate: your team signs off' },
      { title: 'Launch', subtitle: 'One table or process at a time; old automations off, not deleted.', foot: 'Gate: named owner' },
      { title: 'Monitoring', subtitle: 'Run history, failures, record counts and API errors.', foot: 'Ongoing: next process' },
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
    title: 'Three Airtable mistakes that make bases slow and fragile',
    subtitle: 'What happens, and the habit that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Automating one wide table', 'Automations match typed text and break when a name changes.', 'Separate tables and linked records first, then automate.'],
        ['Triggering on every edit', 'Runs are used up and automations stop before the month ends.', 'Trigger on conditions, combine actions, estimate runs.'],
        ['Tools that poll the whole base', 'API limits are hit and other integrations fail.', 'Webhooks for changes, batched writes, one narrow token each.'],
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
    const title = textBlock(70, 210, 'Airtable Automation Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Bases designed, automated, connected and fixed by Airtable consultants, in your workspace.', 1000, { size: 28, fill: C.muted });
    const chips = ['Base design', 'Automations', 'Scripts', 'Integrations'];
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
  anatomy: 'Anatomy of a well-run Airtable base. The data: separate tables for clients, projects, tasks and people, connected with linked records; lookups and rollups only where a view or automation needs them; one status field per record with agreed values; and old records archived so the base stays under its plan limit. Around the data: automations triggered by a clear condition, each with a named owner; scripts for logic the built-in actions cannot handle; interfaces that show each team only what it needs; integrations through personal access tokens with the narrowest scopes; and run, record and API limits checked monthly.',
  audit: 'Six checks in an Airtable base audit: structure, looking for typed text that should be linked records and tables doing several jobs; computed fields, looking for lookups, rollups and formulas that slow the base; automations, looking for overlapping triggers, duplicate sends and turned-off automations still counting toward the limit; scripts, looking for unexplained code, hard-coded keys and scripts close to Airtable\'s limits; integrations, looking for polling tools that waste API calls, over-scoped tokens and expiring webhooks; and access, looking for former staff and freelancers who can still edit and sensitive data shown too widely.',
  process: 'Six phases of an Airtable automation project with the gate after each: discovery and audit review the base, plan, automations, scripts, integrations and access (gate: scope agreed); design sets tables, linked records, fields, automations, interfaces and run and API estimates (gate: you approve the design); build works in a copy of the base with migration scripts, automations and integrations (gate: runs on test records); testing covers real records, edge cases, limits and failures (gate: your team signs off); launch switches over one table or process at a time, with old automations turned off but kept (gate: named owner); and monitoring checks run history, failures, record counts and API errors.',
  failures: 'Three common Airtable mistakes: automating a base built as one wide table, so automations match typed text and break when names change, avoided by separating tables and using linked records first; triggering automations on every edit, so runs are used up and the workspace\'s automations stop before the month ends, avoided by triggering on conditions, combining actions and estimating runs before launch; and connecting tools that poll the whole base, so API limits are hit and other integrations fail, avoided by using webhooks for changes, batching writes and giving each integration its own narrow token.',
};

const H2 = {
  anatomy: 'What an Airtable Consultant Does That a Template Does Not',
  audit: 'Airtable Audits: Fixing a Base That Has Grown Messy',
  process: 'How We Build Airtable Automation: Six Phases, Each With a Gate',
  failures: 'Three Airtable Mistakes That Make Bases Slow and Fragile',
};

const page = {
  slug: 'platforms/airtable-automation-services',
  contentDir: 'content/seo-content/airtable-automation-seo',
  images: [
    { file: 'base-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'audit-checks.webp', heading: H2.audit, w: W, h: audit.h, svg: audit.svg, alt: ALT.audit },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Airtable Automation Services by Clickmasters: bases designed, automated, connected and fixed by Airtable consultants, in your workspace.' },
  ],
};

export default page;
