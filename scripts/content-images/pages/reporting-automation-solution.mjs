// scripts/content-images/pages/reporting-automation-solution.mjs
// Diagrams for /solutions/reporting-automation (content/Solutions/reporting-automation.ts).
// The service page /services/ai-reporting-automation has its own script (ai-reporting-automation.mjs); do not merge them.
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

// 1. The reporting stack -------------------------------------------------------------
const LANES = [
  {
    label: 'THE REPORTING STACK',
    steps: [
      ['Sources', 'CRM, accounting, ads, shop, help desk.'],
      ['Connect', 'APIs and connectors, never manual exports.'],
      ['Store', 'One sheet, database or warehouse.'],
      ['Define', 'One agreed formula for every metric.'],
      ['Deliver', 'Dashboard, emailed pack or alert.'],
    ],
    person: -1,
  },
  {
    label: 'AROUND EVERY REPORT',
    steps: [
      ['Owner', 'A named person for each report.'],
      ['Checks', 'Totals tied back to each source.'],
      ['Alerts', 'Failed refreshes flagged, not hidden.'],
      ['Access', 'Each reader sees only their data.'],
      ['Review', 'A person reads it and decides.'],
    ],
    person: 4,
  },
];
const stack = compose(
  {
    kicker: 'Reporting automation',
    title: 'Five layers, and the controls around every report',
    subtitle: 'Data moves from source to reader without copying or pasting. People own the definitions and the decisions.',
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
    svg += text(W / 2, ly + 48, 'Built in the tools you already pay for', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Google Sheets, Excel, Data Studio, Power BI or Tableau, fed directly or through Zapier, Make, n8n or a connector.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Report inventory -----------------------------------------------------------------
const INVENTORY_ROWS = [
  ['Readers', 'Who opens it, and how often?', 'Nobody, or only its author: retire it'],
  ['Decision', 'What does someone do differently?', 'No answer: retire or merge it'],
  ['Overlap', 'Does another report show the same?', 'Yes: merge into one'],
  ['Effort', 'Hours spent building it each cycle', 'High: a strong first candidate'],
  ['Sources', 'Which systems, and can they connect?', 'Paper or screens only: fix access first'],
  ['Definitions', 'Do teams agree on each metric?', 'No: agree them before automating'],
];
const inventory = compose(
  {
    kicker: 'Report inventory',
    title: 'Six questions to ask of every report you produce',
    subtitle: 'List every recurring report first. Retire and merge before you automate what is left.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [380, 690, 690],
      columns: ['Question', 'What to find out', 'What the answer means'],
      rows: INVENTORY_ROWS,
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
    title: 'Six phases from report inventory to live reports',
    subtitle: 'Metric definitions, sources and checks are approved before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Inventory of recurring reports, readers, sources and hours spent.', foot: 'Gate: first report agreed' },
      { title: 'Strategy & design', subtitle: 'Metric definitions, sources, checks, layout and access.', foot: 'Gate: report owner approves' },
      { title: 'Development', subtitle: 'Connections, model, report and delivery in your accounts.', foot: 'Gate: ties to a past report' },
      { title: 'Testing', subtitle: 'Past periods rebuilt and compared; failed refreshes tested.', foot: 'Gate: readers sign off' },
      { title: 'Deployment', subtitle: 'Alongside the manual version for a cycle, then switched.', foot: 'Gate: owner and alerts live' },
      { title: 'Monitoring', subtitle: 'Refresh failures, check results, usage and requests.', foot: 'Ongoing: next report' },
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
    title: 'Three mistakes that make automated reports lose trust',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Two definitions of one metric', 'Sales and finance report different revenue, and meetings argue about numbers.', 'One written definition per metric, used by every report.'],
        ['A new dashboard for every request', 'Dozens of reports nobody maintains, each slightly different.', 'Check usage, add to an existing report first, retire what is unused.'],
        ['Automating around a manual export', 'Someone still downloads a file each week, and the report waits for them.', 'Connect to the source directly, or fix access before building.'],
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
    const title = textBlock(70, 210, 'Reporting Automation: Examples by Department', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Recurring reports built from your systems, checked and delivered on schedule, and how to automate one.', 1000, { size: 28, fill: C.muted });
    const chips = ['Sales', 'Finance', 'Marketing', 'Operations', 'Support'];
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
  stack: 'The reporting stack in five layers: sources such as the CRM, accounting, ad, shop and help desk systems; connections through APIs and connectors instead of manual exports; one store, which may be a sheet, a database or a warehouse; one agreed definition for every metric; and delivery as a dashboard, an emailed pack or an alert. Around every report: a named owner, checks that tie totals back to each source, alerts when a refresh fails, access so each reader sees only their data, and a person who reads the report and decides. It is built in tools such as Google Sheets, Excel, Data Studio, Power BI or Tableau.',
  inventory: 'Six questions to ask of every recurring report. Readers: who opens it and how often; if nobody, or only its author, retire it. Decision: what someone does differently because of it; if there is no answer, retire or merge it. Overlap: whether another report shows the same thing; if so, merge them. Effort: the hours spent building it each cycle; if high, it is a strong first candidate. Sources: which systems it uses and whether they can connect; if key data is only on paper or screens, fix access first. Definitions: whether teams agree on each metric; if not, agree them before automating.',
  process: 'Six phases of a reporting automation project with the gate after each: discovery inventories recurring reports, readers, sources and hours spent; strategy and design set metric definitions, sources, checks, layout and access, approved by the report owner; development builds the connections, model, report and delivery in your accounts and ties figures to a past report; testing rebuilds past periods, compares them and tests failed refreshes until readers sign off; deployment runs alongside the manual version for one cycle before switching; and monitoring tracks refresh failures, check results, usage and new requests.',
  failures: 'Three mistakes that make automated reports lose trust: two definitions of one metric, so sales and finance report different revenue, avoided with one written definition per metric used by every report; a new dashboard for every request, so dozens of slightly different reports go unmaintained, avoided by checking usage, adding to an existing report first and retiring unused ones; and automating around a manual export, so the report still waits for someone to download a file, avoided by connecting to the source directly or fixing access before building.',
};

const H2 = {
  stack: 'How Reporting Automation Works: Five Layers From Source to Reader',
  inventory: 'Before You Automate: Six Questions to Ask of Every Report',
  process: 'From Report Inventory to Live Reports: Six Phases, Each With a Gate',
  failures: 'Where Reporting Automation Goes Wrong: Three Mistakes to Avoid',
};

const page = {
  slug: 'solutions/reporting-automation',
  contentDir: 'content/seo-content/reporting-automation-solution-seo',
  images: [
    { file: 'reporting-stack.webp', heading: H2.stack, w: W, h: stack.h, svg: stack.svg, alt: ALT.stack },
    { file: 'report-inventory.webp', heading: H2.inventory, w: W, h: inventory.h, svg: inventory.svg, alt: ALT.inventory },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Reporting Automation by Clickmasters: examples by department of recurring reports built from your systems, checked and delivered on schedule, and how to automate one.' },
  ],
};

export default page;
