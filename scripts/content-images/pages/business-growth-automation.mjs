// scripts/content-images/pages/business-growth-automation.mjs
// Diagrams for /services/business-growth-automation (content/services/business-growth-automation.ts).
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

// 1. Services map: the lead-to-revenue pipeline ------------------------------
const STAGES = [
  ['Marketing Automation', 'Nurture, campaigns and segments that keep future buyers warm.', 'Attract & nurture'],
  ['AI Lead Generation', 'Every enquiry answered, qualified and routed while it is fresh.', 'Capture & qualify'],
  ['Appointment Automation', 'Self-serve booking, confirmations, reminders and rescheduling.', 'Book & show up'],
  ['Sales Automation', 'Follow-up, pipeline updates, proposals and quotes.', 'Follow up & close'],
];
const servicesMap = compose(
  {
    kicker: 'Business growth automation',
    title: 'Five services, one pipeline: where each one works',
    subtitle: 'Each stage hands the lead to the next. The CRM underneath keeps the record they all share.',
  },
  (top) => {
    const gap = 44;
    const colW = (W - PAD * 2 - gap * 3) / 4;
    const bh = 330;
    let svg = '';
    STAGES.forEach(([t, d, stage], i) => {
      const x = PAD + i * (colW + gap);
      svg += rect(x, top, colW, 56, { fill: C.brandSoft, stroke: C.brandSoft, r: 14 });
      svg += text(x + 24, top + 37, `${i + 1}. ${stage}`, { size: 23, weight: 700, fill: C.brand });
      svg += box(x, top + 72, colW, bh - 72, t, d, { titleSize: 29, subSize: 24 });
      if (i < STAGES.length - 1) svg += arrow(x + colW + 6, top + 72 + (bh - 72) / 2, x + colW + gap - 6, top + 72 + (bh - 72) / 2);
    });
    const cy = top + bh + 50;
    const ch = 170;
    svg += rect(PAD, cy, W - PAD * 2, ch, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, cy + 70, 'CRM Automation: the record every stage reads and writes', { size: 36, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, cy + 118, 'Contacts, owners, deal stages and activity kept current without re-keying, so nothing falls between stages.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: bh + 50 + ch };
  }
);

// 2. System layers --------------------------------------------------------------
const layers = compose(
  {
    kicker: 'How it works',
    title: 'The six layers of a growth automation system',
    subtitle: 'Whatever the CRM or platform, each build has the same layers. Most leaks trace back to one of them.',
  },
  (top) => {
    const L = [
      { title: 'Sources', subtitle: 'Web forms, ads, chat, calls, email, referrals and events: every place a lead can arrive.', tag: 'ARRIVE' },
      { title: 'Capture and consent', subtitle: 'One record per person, duplicates merged, source and marketing consent stored with the contact.', tag: 'RECORD' },
      { title: 'Qualification and enrichment', subtitle: 'Rules plus AI to read the enquiry, add firmographic data where lawful, and score fit and intent.', tag: 'SORT' },
      { title: 'Routing and actions', subtitle: 'Right owner, a booking link or call, a nurture track, a task: each with stop rules.', tag: 'ACT' },
      { title: 'CRM as the system of record', subtitle: 'Stages, owners and activity written back automatically. People update it only when they decide something.', tag: 'TRUTH' },
      { title: 'Reporting and feedback', subtitle: 'Source to booked meeting to revenue, so you can see which channels and rules actually pay.', tag: 'LEARN' },
    ];
    const rowH = 136;
    const gap = 18;
    return { svg: stack({ x: PAD, y: top, w: W - PAD * 2, layers: L, rowH, gap }), height: L.length * (rowH + gap) - gap };
  }
);

// 3. Where is revenue leaking: decision chain --------------------------------
const decision = compose(
  {
    kicker: 'Choosing where to start',
    title: 'Where is revenue leaking? Ask in this order',
    subtitle: 'Fix the earliest leak first. Automation on top of a bad record or a slow response multiplies the problem.',
  },
  (top) => {
    const items = [
      { q: 'Can one person handle every lead well today, with time to spare?', yes: 'Do not automate yet', yesNote: 'Write the process down first' },
      { q: 'Is the CRM unreliable: duplicates, missing owners, stale stages?', yes: 'CRM automation', yesNote: 'Fix the record everything uses' },
      { q: 'Do new leads wait hours, or get lost after hours and at weekends?', yes: 'AI lead generation', yesNote: 'Respond, qualify, route' },
      { q: 'Do meetings take back-and-forth to book, or often no-show?', yes: 'Appointment automation', yesNote: 'Self-serve booking, reminders' },
      { q: 'Do deals stall because follow-up depends on memory?', yes: 'Sales automation', yesNote: 'Tasks, sequences, quotes' },
      { q: 'Do most leads not buy yet and go cold?', yes: 'Marketing automation', yesNote: 'Consent-based nurture' },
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
    title: 'Six phases from audit to live, each with a gate',
    subtitle: 'You approve the plan before anything is built. Timelines are set in the proposal after discovery.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Lead sources, response times, CRM state and where leads are lost today.', foot: 'Gate: first leak agreed' },
      { title: 'Strategy & mapping', subtitle: 'Fields, owners, routing rules, consent, stop rules and handoffs.', foot: 'Gate: you approve the plan' },
      { title: 'Development', subtitle: 'Built in your CRM and tools, on the platform agreed in the plan.', foot: 'Gate: runs on test data' },
      { title: 'Testing', subtitle: 'Test leads through every route, duplicates, opt-outs and edge cases.', foot: 'Gate: your team signs off' },
      { title: 'Deployment', subtitle: 'Switched on in stages. Documentation and access handed over.', foot: 'Gate: named owner, alerts on' },
      { title: 'Monitoring', subtitle: 'Watch routing, bounces, complaints and conversion by stage.', foot: 'Ongoing: review the funnel' },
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
    title: 'Three mistakes that turn growth automation against you',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Automating volume, not response', 'More cold email and texts, spam complaints rise, and your domain or number gets filtered.', 'Consent first, authenticated sending, one-click unsubscribe, and fast replies to people who asked.'],
        ['Building on a dirty CRM', 'Leads go to the wrong rep, people get the same email twice, and reports cannot be trusted.', 'Merge duplicates, set field owners and required fields before anything else runs.'],
        ['No stop rules', 'Sequences keep emailing someone who replied, booked or became a customer.', 'Stop or switch tracks when a person replies, books, buys or opts out.'],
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
    const title = textBlock(70, 210, 'Business Growth Automation', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Lead generation, sales, marketing, CRM and appointment automation, built as one pipeline in your own CRM.', 1000, { size: 28, fill: C.muted });
    const chips = ['Leads', 'Sales', 'Marketing', 'CRM', 'Booking'];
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
  map: 'What Business Growth Automation Is, and What It Is Not',
  layers: 'How a Business Growth Automation System Works',
  decision: 'Where to Start: Finding the Leak in Your Pipeline',
  process: 'Our Business Growth Automation Process: Six Phases, Each With a Gate',
  failures: 'Three Common Growth Automation Mistakes and How to Avoid Them',
};

const page = {
  slug: 'services/business-growth-automation',
  contentDir: 'content/seo-content/business-growth-automation-seo',
  images: [
    { file: 'services-map.webp', heading: H2.map, w: W, h: servicesMap.h, svg: servicesMap.svg,
      alt: 'The lead-to-revenue pipeline and the service at each stage: marketing automation to attract and nurture, AI lead generation to capture and qualify, appointment automation to book and reduce no-shows, and sales automation to follow up and close, with CRM automation underneath as the record every stage reads and writes.' },
    { file: 'system-layers.webp', heading: H2.layers, w: W, h: layers.h, svg: layers.svg,
      alt: 'The six layers of a business growth automation system: sources, capture and consent, qualification and enrichment, routing and actions with stop rules, the CRM as the system of record, and reporting from source to revenue.' },
    { file: 'leak-decision.webp', heading: H2.decision, w: W, h: decision.h, svg: decision.svg,
      alt: 'Decision chain for where to start: if one person handles every lead well, do not automate yet; if the CRM is unreliable, start with CRM automation; if new leads wait or get lost, AI lead generation; if meetings are hard to book or no-show, appointment automation; if deals stall on follow-up, sales automation; if most leads go cold, consent-based marketing automation.' },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg,
      alt: 'Six phases of a business growth automation project with the gate after each: discovery (first leak agreed), strategy and mapping (you approve the plan), development (runs on test data), testing with test leads, duplicates and opt-outs (your team signs off), staged deployment (named owner and alerts on) and monitoring of the funnel.' },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg,
      alt: 'Three common growth automation mistakes: automating volume instead of response, which raises spam complaints, avoided with consent, authenticated sending and one-click unsubscribe; building on a dirty CRM, which misroutes leads, avoided by merging duplicates and setting field owners; and no stop rules, which keeps emailing people who replied or bought, avoided by stopping sequences on reply, booking, purchase or opt-out.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Business Growth Automation by Clickmasters: lead generation, sales, marketing, CRM and appointment automation.' },
  ],
};

export default page;
