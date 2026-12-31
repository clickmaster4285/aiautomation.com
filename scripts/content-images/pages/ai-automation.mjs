// scripts/content-images/pages/ai-automation.mjs
// Diagrams for /services/ai-automation (content/services/ai-automation.ts).
// Every diagram shows content from the page itself; no company claims beyond the published process.
// Heights are computed from content; keep the `fig(..., height)` values in the page file in sync
// (generate.mjs prints them).
import { C, frame, box, stack, sequence, decisionChain, table, text, textBlock, rect, pill, SERIF } from '../lib.mjs';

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

// 1. Services map ---------------------------------------------------------------
const SERVICES = [
  ['AI Workflow Automation', 'Multi-step flows between apps, with AI steps that read, classify or draft.', 'Systems have APIs'],
  ['Business Process Automation', 'Whole processes across teams: intake, approvals, hand-offs, exceptions.', 'Problem spans teams'],
  ['Robotic Process Automation', 'Bots that click and type through screens of legacy software and portals.', 'No API available'],
  ['AI Reporting Automation', 'Scheduled reports and dashboards from source systems, with AI summaries.', 'Reports built by hand'],
  ['Custom AI Development', 'Bespoke AI features and tools in code, on proven models.', 'Platforms fall short'],
  ['AI Strategy & Advisory', 'Use-case selection, tool choice and a roadmap for the first build.', 'Unsure where to start'],
];
const servicesMap = compose(
  {
    kicker: 'AI process automation',
    title: 'Six services, one process: which job each one does',
    subtitle: 'Rules for fixed steps, AI for reading and drafting, a person for judgment calls.',
  },
  (top) => {
    const colW = (W - PAD * 2 - 60) / 3;
    const bh = 300;
    const hubH = 120;
    let svg = '';
    // Hub bar
    svg += rect(PAD, top, W - PAD * 2, hubH, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, top + 58, 'Your process, end to end', { size: 38, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, top + 96, 'Built in your own tools and accounts. A person approves anything that needs judgment.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    const gy = top + hubH + 50;
    SERVICES.forEach(([t, d, when], i) => {
      const x = PAD + (i % 3) * (colW + 30);
      const y = gy + Math.floor(i / 3) * (bh + 30);
      svg += box(x, y, colW, bh - 70, t, d, { titleSize: 32, subSize: 25 });
      svg += rect(x, y + bh - 60, colW, 60, { fill: C.brandSoft, stroke: C.brandSoft, r: 14 });
      svg += text(x + 28, y + bh - 21, `Lead with it when: ${when}`, { size: 23, weight: 700, fill: C.brand });
    });
    return { svg, height: hubH + 50 + 2 * bh + 30 };
  }
);

// 2. System layers --------------------------------------------------------------
const layers = compose(
  {
    kicker: 'How it works',
    title: 'The five layers of every AI process automation',
    subtitle: 'Whatever the platform, each build has the same layers. Most failures trace back to one of them.',
  },
  (top) => {
    const L = [
      { title: 'Triggers', subtitle: 'What starts a run: a form, a new email, a record change, a file in a folder or a schedule.', tag: 'START' },
      { title: 'Connections', subtitle: 'APIs and webhooks where the system offers them. RPA where it does not. MCP connectors for AI tool access.', tag: 'READ / WRITE' },
      { title: 'Logic and AI steps', subtitle: 'Rules for fixed decisions. AI models extract, classify and draft, each step with a confidence check.', tag: 'DECIDE' },
      { title: 'Human approval', subtitle: 'Above a threshold, low-confidence or needing judgment: a person approves with the context attached.', tag: 'APPROVE' },
      { title: 'Logging and monitoring', subtitle: 'Every run recorded, failures alert a named owner, exceptions go to a queue instead of being dropped.', tag: 'OWN' },
    ];
    const rowH = 136;
    const gap = 18;
    return { svg: stack({ x: PAD, y: top, w: W - PAD * 2, layers: L, rowH, gap }), height: L.length * (rowH + gap) - gap };
  }
);

// 3. Approach decision chain ----------------------------------------------------
const decision = compose(
  {
    kicker: 'Choosing an approach',
    title: 'Rules, RPA, AI or an agent? Ask in this order',
    subtitle: 'The cheapest automation that works is the right one. Ask these for each step of the process.',
  },
  (top) => {
    const items = [
      { q: 'Does the task change often, or run only a few times a month?', yes: 'Do not automate yet', yesNote: 'Fix or document the process first' },
      { q: 'Do both systems have an API or webhooks?', yes: 'Workflow integration', yesNote: 'Zapier, Make, n8n or code' },
      { q: 'No API, but the screens are stable?', yes: 'RPA bot', yesNote: 'Clicks and types like a person' },
      { q: 'Are the inputs free text, emails, PDFs or scans?', yes: 'Add an AI step', yesNote: 'With a confidence check and review queue' },
      { q: 'Is the goal clear but the path different every time?', yes: 'Consider an AI agent', yesNote: 'Limited tools, logged actions, approvals' },
    ];
    const rowH = 140;
    const gap = 40;
    return { svg: decisionChain({ x: PAD, y: top, w: W - PAD * 2, items, rowH, gap, qW: 900 }), height: items.length * (rowH + gap) - gap };
  }
);

// 4. Process phases -------------------------------------------------------------
const process = compose(
  {
    kicker: 'Our process',
    title: 'Six phases from audit to production, each with a gate',
    subtitle: 'You approve the plan before anything is built. Timelines are set in the proposal after discovery.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Current process, tools, volumes and where errors happen today.', foot: 'Gate: process agreed' },
      { title: 'Strategy & mapping', subtitle: 'Triggers, decision points, actions, integrations and approval points.', foot: 'Gate: you approve the plan' },
      { title: 'Development', subtitle: 'Built in your accounts, on the platform agreed in the plan.', foot: 'Gate: runs on test data' },
      { title: 'Testing', subtitle: 'Normal cases, edge cases and failure scenarios, including bad inputs.', foot: 'Gate: your team signs off' },
      { title: 'Deployment', subtitle: 'Live in your environment. Documentation and access handed over.', foot: 'Gate: named owner, alerts on' },
      { title: 'Monitoring', subtitle: 'Watch runs, fix what breaks, adjust as the process changes.', foot: 'Ongoing: review exceptions' },
    ];
    const boxH = 290;
    const gapY = 70;
    return { svg: sequence({ x: PAD, y: top, w: W - PAD * 2, steps, perRow: 3, boxH, gapY }), height: 2 * boxH + gapY };
  }
);

// 5. Failure modes --------------------------------------------------------------
const failures = compose(
  {
    kicker: 'Failure modes',
    title: 'Three mistakes that stall AI automation after launch',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Automating a broken process', 'The automation repeats the same delays and errors faster, and people work around it.', 'Map and simplify the process first. If it cannot be written down, it is not ready.'],
        ['No human checkpoint on AI output', 'An AI step misreads a document and the error flows into invoices, records or emails.', 'Confidence thresholds; low-confidence items go to a person with the source attached.'],
        ['Nobody owns it after launch', 'A login expires or an API changes, runs fail quietly, and the team goes back to manual work.', 'A named owner, failure alerts to a shared channel and a scheduled exception review.'],
      ],
      size: 26,
      headSize: 22,
      pad: 26,
    });
    return { svg: t.svg, height: t.height };
  }
);

// 6. Open Graph -----------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION', { size: 18 });
    const title = textBlock(70, 210, 'AI Process Automation Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Workflows, business processes, RPA, reporting, custom AI and strategy. Built in your tools, with a person approving judgment calls.', 1000, { size: 28, fill: C.muted });
    const chips = ['Workflows', 'RPA', 'Reporting', 'Custom AI', 'Strategy'];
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
  map: 'What AI Process Automation Is, and What It Is Not',
  layers: 'How an AI Process Automation System Works',
  decision: 'Rules, RPA, AI or an Agent: Choosing the Right Approach',
  process: 'Our AI Process Automation Process: Six Phases, Each With a Gate',
  failures: 'Three Common AI Automation Mistakes and How to Avoid Them',
};

const page = {
  slug: 'services/ai-automation',
  contentDir: 'content/seo-content/ai-automation-seo',
  images: [
    { file: 'services-map.webp', heading: H2.map, w: W, h: servicesMap.h, svg: servicesMap.svg,
      alt: 'Map of the six AI process automation services and when each one leads: AI workflow automation when systems have APIs, business process automation when the problem spans teams, RPA when no API is available, AI reporting automation when reports are built by hand, custom AI development when platforms fall short, and AI strategy and advisory when you are unsure where to start.' },
    { file: 'system-layers.webp', heading: H2.layers, w: W, h: layers.h, svg: layers.svg,
      alt: 'The five layers of an AI process automation system: triggers, connections through APIs, webhooks, RPA or MCP, logic and AI steps with confidence checks, human approval, and logging and monitoring with a named owner.' },
    { file: 'approach-decision.webp', heading: H2.decision, w: W, h: decision.h, svg: decision.svg,
      alt: 'Decision chain for choosing an automation approach: if the task changes often or runs rarely, do not automate yet; if both systems have an API, use a workflow integration; if there is no API but screens are stable, use an RPA bot; if inputs are free text or documents, add an AI step with a confidence check; if the path varies every time, consider an AI agent with approvals.' },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg,
      alt: 'Six phases of an AI process automation project with the gate after each: discovery (process agreed), strategy and mapping (you approve the plan), development (runs on test data), testing (your team signs off), deployment (named owner and alerts on) and monitoring (ongoing exception review).' },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg,
      alt: 'Three common AI automation mistakes: automating a broken process, which repeats errors faster, avoided by mapping and simplifying first; no human checkpoint on AI output, which lets misreads flow into records, avoided with confidence thresholds and review; and nobody owning it after launch, which leads to silent failures, avoided with a named owner, alerts and scheduled reviews.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Process Automation Services by Clickmasters: workflows, RPA, reporting, custom AI and strategy.' },
  ],
};

export default page;
