// scripts/content-images/pages/data-and-integration.mjs
// Diagrams for /services/data-and-integration (content/services/data-and-integration.ts).
// Every diagram shows content from the page itself; no company claims beyond the published process.
// Heights are computed from content; keep the `fig(..., height)` values in the page file in sync
// (generate.mjs prints them).
import { C, frame, box, stack, sequence, decisionChain, table, text, textBlock, rect, arrow, pill, SERIF } from '../lib.mjs';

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

// 1. Services map: three stretches into one system of record ------------------
const STRETCHES = [
  ['Systems in step', 'API and app integration', 'CRM, ERP, accounting, shop, helpdesk and databases kept in step on Zapier, Make, n8n or code.'],
  ['Documents into data', 'Document Automation', 'Invoices, forms, contracts and emails read, checked and filed.'],
  ['AI connected to data', 'AI Integration Services', 'GPT, Claude or Gemini given controlled access to live records, results validated.'],
];
const servicesMap = compose(
  {
    kicker: 'Data integration',
    title: 'Three stretches of work, one source of truth',
    subtitle: 'Data is captured once, checked, and written to the system that owns it. Everything else reads from there.',
  },
  (top) => {
    const gap = 50;
    const colW = (W - PAD * 2 - gap * 2) / 3;
    const bh = 290;
    let svg = '';
    STRETCHES.forEach(([stage, t, d], i) => {
      const x = PAD + i * (colW + gap);
      svg += rect(x, top, colW, 56, { fill: C.brandSoft, stroke: C.brandSoft, r: 14 });
      svg += text(x + 24, top + 37, `${i + 1}. ${stage}`, { size: 24, weight: 700, fill: C.brand });
      svg += box(x, top + 72, colW, bh - 72, t, d, { titleSize: 32, subSize: 25 });
      svg += arrow(x + colW / 2, top + bh + 8, x + colW / 2, top + bh + 52);
    });
    const ry = top + bh + 60;
    const rh = 150;
    svg += rect(PAD, ry, W - PAD * 2, rh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ry + 64, 'Systems of record: CRM, ERP, accounting, helpdesk, storage', { size: 36, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ry + 108, 'One owner system per field. Changes are written there first and passed on.', { size: 25, fill: '#D9D6D6', anchor: 'middle' });
    const by = ry + rh + 24;
    const bh2 = 90;
    svg += rect(PAD, by, W - PAD * 2, bh2, { fill: C.secondary, stroke: C.border });
    svg += text(W / 2, by + 56, 'Underneath: validation, human review, logs, alerts and least-privilege access', { size: 27, weight: 600, fill: C.ink, anchor: 'middle' });
    return { svg, height: bh + 60 + rh + 24 + bh2 };
  }
);

// 2. System layers --------------------------------------------------------------
const layers = compose(
  {
    kicker: 'How it works',
    title: 'The six layers of a data integration system',
    subtitle: 'Whatever the tools, each build has the same layers. Most bad data traces back to one of them.',
  },
  (top) => {
    const L = [
      { title: 'Sources', subtitle: 'Inboxes and attachments, uploads, scans, web forms, and the apps your team already uses.', tag: 'ARRIVE' },
      { title: 'Capture and connection', subtitle: 'Documents collected; apps connected by API, webhook or export, each with only the access it needs.', tag: 'CONNECT' },
      { title: 'Understanding', subtitle: 'OCR and language models read documents and free text, classify them and find fields by meaning.', tag: 'READ' },
      { title: 'Validation and review', subtitle: 'Checks against formats, orders and records, duplicate detection, and a review queue for anything uncertain.', tag: 'CHECK' },
      { title: 'System of record and sync', subtitle: 'One owner system per field. Record IDs matched so a retry never creates a duplicate.', tag: 'TRUTH' },
      { title: 'Monitoring and audit', subtitle: 'A log of what came in and changed, alerts on failure, and failed items kept for re-run.', tag: 'WATCH' },
    ];
    const rowH = 136;
    const gap = 18;
    return { svg: stack({ x: PAD, y: top, w: W - PAD * 2, layers: L, rowH, gap }), height: L.length * (rowH + gap) - gap };
  }
);

// 3. Where does data break: decision chain -----------------------------------
const decision = compose(
  {
    kicker: 'Choosing where to start',
    title: 'Where does your data break? Ask in this order',
    subtitle: 'Fix the source of truth first. Connecting systems that disagree spreads the disagreement faster.',
  },
  (top) => {
    const items = [
      { q: 'Is the volume low, and does the data change rarely?', yes: 'Do not integrate yet', yesNote: 'Documented manual step or export' },
      { q: 'Do two systems disagree about the same customer, product or price?', yes: 'Agree the source of truth', yesNote: 'Field owners, clean-up, then sync' },
      { q: 'Does the data arrive in PDFs, scans, emails or forms?', yes: 'Document automation', yesNote: 'Read, check, review, file' },
      { q: 'Must the same records match across two or more apps?', yes: 'App-to-app integration', yesNote: 'Zapier, Make, n8n or code' },
      { q: 'Do people or AI need to read, summarize or answer from the data?', yes: 'AI integration', yesNote: 'Controlled access, validated output' },
      { q: 'Do people rebuild the same reports by hand from several systems?', yes: 'Reporting automation', yesNote: 'Once the data underneath agrees' },
    ];
    const rowH = 140;
    const gap = 36;
    return { svg: decisionChain({ x: PAD, y: top, w: W - PAD * 2, items, rowH, gap, qW: 900 }), height: items.length * (rowH + gap) - gap };
  }
);

// 4. Process phases -------------------------------------------------------------
const process = compose(
  {
    kicker: 'Our process',
    title: 'Seven steps from discovery to live, each with a gate',
    subtitle: 'You approve the architecture and field map before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Systems, APIs, exports, database access and data sensitivity.', foot: 'Gate: source of truth agreed' },
      { title: 'Architecture', subtitle: 'Connector, platform or code; real-time or batch; one-way or two-way.', foot: 'Gate: approach approved' },
      { title: 'API & data mapping', subtitle: 'Fields, formats, matching, validation and failure handling.', foot: 'Gate: field map signed off' },
      { title: 'Development', subtitle: 'Connections, transforms, validation, logs and alerts in your accounts.', foot: 'Gate: runs on test data' },
      { title: 'Testing', subtitle: 'Real records, duplicates, timeouts, API errors and safe retries.', foot: 'Gate: your team signs off' },
      { title: 'Deployment', subtitle: 'Switched on in stages. Documentation and access handed over.', foot: 'Gate: named owner, alerts on' },
      { title: 'Monitoring', subtitle: 'Failures, exceptions, duplicates and usage, with rules adjusted.', foot: 'Ongoing: next flow to fix' },
    ];
    const boxH = 330;
    const gapY = 70;
    return { svg: sequence({ x: PAD, y: top, w: W - PAD * 2, steps, perRow: 4, boxH, gapX: 40, gapY }), height: 2 * boxH + gapY };
  }
);

// 5. Failure modes --------------------------------------------------------------
const failures = compose(
  {
    kicker: 'Failure modes',
    title: 'Three mistakes that fill your systems with bad data',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['No agreed source of truth', 'Two systems overwrite each other, a two-way sync loops, and nobody knows which value is right.', 'Name one owner system per field before building, and sync one way wherever you can.'],
        ['Failures that happen silently', 'An expired connection or changed field stops the sync, and the gap is found weeks later.', 'Log every run, alert a named owner, and keep failed items so they can be re-run.'],
        ['Connections with too much access', 'A read-only job holds an admin token; if it leaks or misbehaves, everything is exposed.', 'Least-privilege access per connection, credentials in your accounts, tokens rotated.'],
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
    const title = textBlock(70, 210, 'Data Integration Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'CRM, ERP, databases, cloud apps and AI tools connected, in your own systems.', 1000, { size: 28, fill: C.muted });
    const chips = ['APIs', 'CRM & ERP', 'Databases', 'Sync', 'AI'];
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
  map: 'What Data Integration Services Cover, and What They Do Not',
  layers: 'How a Data Integration System Works',
  decision: 'Where to Start: Finding Where Your Data Breaks',
  process: 'Our Data Integration Process: Seven Steps, Each With a Gate',
  failures: 'Three Common Data Integration Mistakes and How to Avoid Them',
};

const page = {
  slug: 'services/data-and-integration',
  contentDir: 'content/seo-content/data-and-integration-seo',
  images: [
    { file: 'services-map.webp', heading: H2.map, w: W, h: servicesMap.h, svg: servicesMap.svg,
      alt: 'How data moves in a connected business: CRM, ERP, accounting, e-commerce and helpdesk apps are kept in step by API and application integrations, documents such as invoices and forms go through document automation, and AI models connect through AI integration services, all writing into an agreed system of record with validation, logs and human review underneath.' },
    { file: 'system-layers.webp', heading: H2.layers, w: W, h: layers.h, svg: layers.svg,
      alt: 'The six layers of a data integration system: sources, capture and connection, understanding with OCR and AI, validation and human review, the system of record and sync, and monitoring and audit.' },
    { file: 'data-decision.webp', heading: H2.decision, w: W, h: decision.h, svg: decision.svg,
      alt: 'Decision chain for where to start: if the volume is low and infrequent, keep a documented manual step or export; if two systems disagree on the same record, agree the source of truth first; if data arrives in documents, document automation; if the same records must match across apps, an app-to-app integration; if people or AI need to read and answer from the data, AI integration; if people rebuild reports by hand, reporting automation.' },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg,
      alt: 'Seven steps of a data integration project with the gate after each: business and system discovery (source of truth agreed), integration architecture planning (approach and timing approved), API and data mapping (field map signed off), development and configuration (runs on test data), validation and testing with real records and failures (your team signs off), staged deployment (named owner and alerts on) and monitoring and ongoing optimization.' },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg,
      alt: 'Three common data integration mistakes: no agreed source of truth, which makes systems overwrite each other, avoided by naming one owner system per field; silent failures, which leave gaps found weeks later, avoided with logs, alerts and re-runnable failed items; and connections with too much access, which expose everything if a token leaks, avoided with least-privilege access and token rotation.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Data Integration Services from Clickmasters: CRM, ERP, databases, cloud apps and AI tools connected, with validation, logs and alerts.' },
  ],
};

export default page;
