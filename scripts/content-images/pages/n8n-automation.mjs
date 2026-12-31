// scripts/content-images/pages/n8n-automation.mjs
// Diagrams for /platforms/n8n-automation-services (content/Platforms/n8n-automation-service.ts).
// Every diagram shows content from the page itself; no company claims beyond the published process.
// Heights are computed from content; keep the `fig(..., height)` values in the page file in sync.
import { C, frame, box, sequence, stack, table, text, rect, arrow, pill, textBlock, SERIF } from '../lib.mjs';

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

// 1. Anatomy of a well-built n8n workflow ------------------------------------------------
const LANES = [
  {
    label: 'THE WORKFLOW',
    steps: [
      ['Trigger', 'Webhook, form, app event or schedule starts one execution.', ''],
      ['Check & route', 'IF and Switch nodes send each item the right way.', ''],
      ['Nodes & code', 'App nodes, HTTP calls and short Code steps.', ''],
      ['AI Agent', 'Reads text and calls only approved tools.', 'AI'],
      ['Write once', 'Records created or updated, tracked by ID.', ''],
    ],
  },
  {
    label: 'AROUND THE WORKFLOW',
    steps: [
      ['Error workflow', 'Error Trigger alerts a named person with the details.', ''],
      ['Retries', 'Retry on fail for brief outages; error output for the rest.', ''],
      ['Credentials', 'Stored encrypted, shared by role, never in node fields.', ''],
      ['Versions', 'Git-backed environments where the plan includes them.', ''],
      ['Owner & docs', 'Named owner, clear names, written up.', ''],
    ],
  },
];
const anatomy = compose(
  {
    kicker: 'n8n automation',
    title: 'What goes into a well-built n8n workflow',
    subtitle: 'One execution per run, however many steps. Every failure reaches a person. Credentials stay encrypted.',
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
        const ai = tag === 'AI';
        svg += box(x, y, colW, bh, t, d, { titleSize: 30, subSize: 24, fill: ai ? C.brandSoft : C.paper });
        if (tag) {
          const tagOpts = { size: 16, fill: C.brand, color: C.paper };
          const tw = pill(0, 0, tag, tagOpts).w;
          svg += pill(x + colW - 20 - tw, y + bh - 20 - 38, tag, tagOpts).svg;
        }
        if (li === 0 && i < n - 1) svg += arrow(x + colW + 4, y + bh / 2, x + colW + gap - 4, y + bh / 2);
      });
    });
    const ly = top + 2 * (labelH + bh) + laneGap + 40;
    const lh = 110;
    svg += rect(PAD, ly, W - PAD * 2, lh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ly + 48, 'Built in your n8n, on n8n Cloud or on servers you control', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Executions kept long enough to investigate, failures alerted, the instance patched on a schedule.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Self-hosted production setup ---------------------------------------------------
const hosting = compose(
  {
    kicker: 'Self-hosting',
    title: 'A self-hosted n8n setup that survives real use',
    subtitle: 'Queue mode, as described in n8n’s hosting docs, December 2026. Small setups can run a single instance.',
  },
  (top) => {
    const layers = [
      { title: 'Reverse proxy and TLS', subtitle: 'HTTPS only; public access limited to the webhooks and forms that need it.', tag: 'EDGE' },
      { title: 'Main instance', subtitle: 'The editor, triggers and webhooks. Hands each execution to the queue.', tag: 'n8n' },
      { title: 'Redis', subtitle: 'Holds the queue of waiting executions. If it loses jobs, they are marked as crashed.', tag: 'QUEUE' },
      { title: 'Workers and task runners', subtitle: 'Run the executions; Code steps run in isolated task runners.', tag: 'SCALE OUT' },
      { title: 'PostgreSQL', subtitle: 'Workflows, credentials and execution data. Not SQLite in queue mode.', tag: 'DATA' },
      { title: 'Backups, encryption key, updates', subtitle: 'Tested restores, the key stored safely, security releases applied promptly.', tag: 'YOUR JOB' },
    ];
    const rowH = 128;
    const gap = 18;
    return { svg: stack({ x: PAD, y: top, w: W - PAD * 2, layers, rowH, gap }), height: layers.length * (rowH + gap) - gap };
  }
);

// 3. Process phases -------------------------------------------------------------
const process = compose(
  {
    kicker: 'Our process',
    title: 'Six phases from audit to live workflows, each with a gate',
    subtitle: 'Hosting, licence and security are settled before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'The process, the apps, the data rules and any n8n already running.', foot: 'Gate: scope and hosting agreed' },
      { title: 'Design', subtitle: 'Nodes, AI steps, error workflows, executions estimate.', foot: 'Gate: you approve the design' },
      { title: 'Set up & build', subtitle: 'Cloud or self-hosted instance; workflows built and named.', foot: 'Gate: runs on test data' },
      { title: 'Testing', subtitle: 'Real records, outages, bad data and AI edge cases.', foot: 'Gate: your team signs off' },
      { title: 'Launch', subtitle: 'Workflows published one at a time, alerts set.', foot: 'Gate: named owner' },
      { title: 'Monitoring', subtitle: 'Failures, executions, updates and security releases.', foot: 'Ongoing: next workflow' },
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
    title: 'Three n8n mistakes that put data and workflows at risk',
    subtitle: 'What happens, and the habit that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Self-hosting with no one patching it', 'The instance falls behind on security releases while its editor and webhooks are open to the internet.', 'A named owner, a patching schedule, and public access only where it is needed.'],
        ['No error workflow', 'A failed execution sits in the list, and nobody notices until a customer does.', 'An error workflow on every production workflow, alerting a named person.'],
        ['Losing the encryption key', 'A restored or moved instance cannot decrypt any stored credentials.', 'Set the key explicitly, store it safely, and test a restore.'],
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
    const title = textBlock(70, 210, 'n8n Automation Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'n8n workflows built, secured and looked after, on n8n Cloud or servers you control.', 1000, { size: 28, fill: C.muted });
    const chips = ['Self-hosting', 'Workflows', 'AI agents', 'Security'];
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
  anatomy: 'Anatomy of a well-built n8n workflow: a webhook, form, app event or schedule starts one execution; IF and Switch nodes route each item; app nodes, HTTP calls and short Code steps do the work; an optional AI Agent reads or drafts text and calls only the tools it is given; records are written once and tracked by ID. Around the workflow: an error workflow alerts a named person, retries handle brief outages, credentials are stored encrypted and shared by role, Git-backed environments hold versions where the plan includes them, and each workflow has a named owner and documentation.',
  hosting: 'A self-hosted n8n setup in queue mode: a reverse proxy with HTTPS limits public access to the webhooks and forms that need it; the main instance runs the editor, triggers and webhooks and hands executions to the queue; Redis holds waiting executions; workers run them, with Code steps in isolated task runners; PostgreSQL stores workflows, credentials and execution data; and backups, the encryption key and prompt security updates remain the owner’s job.',
  process: 'Six phases of an n8n automation project with the gate after each: discovery covers the process, apps, data rules and any existing n8n (gate: scope and hosting agreed); design maps nodes, AI steps, error workflows and estimated executions (gate: you approve the design); set-up and build create the cloud or self-hosted instance and the workflows (gate: runs on test data); testing uses real records, outages, bad data and AI edge cases (gate: your team signs off); launch publishes workflows one at a time with alerts (gate: named owner); and monitoring covers failures, executions, updates and security releases.',
  failures: 'Three common n8n mistakes: self-hosting with no one patching it, so the instance falls behind on security releases while exposed to the internet, avoided with a named owner, a patching schedule and limited public access; no error workflow, so failed executions go unnoticed, avoided with an error workflow that alerts a named person; and losing the encryption key, so a restored instance cannot decrypt stored credentials, avoided by setting the key explicitly, storing it safely and testing a restore.',
};

const H2 = {
  anatomy: 'What an n8n Expert Does That a Quick Workflow Does Not',
  hosting: 'Self-Hosting n8n: The Setup, and What You Take On',
  process: 'How We Build n8n Workflows: Six Phases, Each With a Gate',
  failures: 'Three n8n Mistakes That Put Data and Workflows at Risk',
};

const page = {
  slug: 'platforms/n8n-automation-services',
  contentDir: 'content/seo-content/n8n-automation-seo',
  images: [
    { file: 'workflow-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'self-hosting-setup.webp', heading: H2.hosting, w: W, h: hosting.h, svg: hosting.svg, alt: ALT.hosting },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'n8n Automation Services by Clickmasters: n8n workflows built, secured and looked after, on n8n Cloud or servers you control.' },
  ],
};

export default page;
