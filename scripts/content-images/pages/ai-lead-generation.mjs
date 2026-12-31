// scripts/content-images/pages/ai-lead-generation.mjs
// Diagrams for /services/ai-lead-generation (content/services/ai-lead-generation.ts).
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

// 1. The lead pipeline ----------------------------------------------------------
const STEPS = [
  ['Capture', 'Every enquiry becomes one CRM record, with source and consent.', 'AUTO'],
  ['Respond', 'A reply that answers the question, within seconds, at any hour.', 'AI'],
  ['Qualify', 'A short conversation: need, timing, budget range, location.', 'AI'],
  ['Enrich and score', 'Company and role added; scored against your ideal customer, with reasons.', 'AI + RULES'],
  ['Route', 'Sales-ready leads to the right rep or calendar, with context.', 'PERSON'],
  ['Nurture', 'Useful follow-up that stops on reply, booking or opt-out.', 'AUTO'],
];
const pipeline = compose(
  {
    kicker: 'AI lead generation pipeline',
    title: 'Capture, respond, qualify, score, route, nurture',
    subtitle: 'Each part replaces a step that usually depends on someone remembering to do it.',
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
    svg += text(W / 2, ly + 48, 'Every step is logged in the CRM you already use', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Your salespeople close. The system gets them to the right leads sooner, with the context attached.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * bh + gapY + 40 + lh };
  }
);

// 2. Readiness questions ---------------------------------------------------------
const readiness = compose(
  {
    kicker: 'Are you ready?',
    title: 'Five questions before automating lead qualification',
    subtitle: 'Ask them in this order. The first one stops more projects than any other.',
  },
  (top) => {
    const items = [
      { q: 'Does one person answer every lead well, with time to spare?', yes: 'Keep it manual for now', yesNote: 'Write the process down' },
      { q: 'Is the CRM full of duplicates and leads with no owner?', yes: 'Fix the CRM first', yesNote: 'Then automate replies' },
      { q: 'Can nobody say what a qualified lead looks like?', yes: 'Define it first', yesNote: 'From won and lost deals' },
      { q: 'Do you lack consent to text or call your leads?', yes: 'Collect consent first', yesNote: 'Or reply by email only' },
      { q: 'Is each deal large, complex and rare?', yes: 'AI prepares, a person replies', yesNote: 'Research and a draft, not a bot' },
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
    subtitle: 'You approve the questions, scoring and messages before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Lead sources, reply times and past enquiries; where leads are lost.', foot: 'Gate: first channel agreed' },
      { title: 'Strategy & design', subtitle: 'Questions, scoring rules, routing, hand-overs and stop rules.', foot: 'Gate: sales lead approves' },
      { title: 'Development', subtitle: 'Flows in your CRM and workflow tool; AI steps with approved facts.', foot: 'Gate: works on test leads' },
      { title: 'Testing', subtitle: 'Duplicates, opt-outs, out-of-area, after hours, off-topic questions.', foot: 'Gate: sales and marketing sign off' },
      { title: 'Deployment', subtitle: 'One channel first, a person reviewing early conversations.', foot: 'Gate: named owner, alerts on' },
      { title: 'Monitoring', subtitle: 'Reply times, score accuracy, hand-overs and opt-outs.', foot: 'Ongoing: next channel' },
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
    title: 'Three mistakes that get lead systems switched off',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Automating before defining a qualified lead', 'Reps get a flood of "hot" leads that are not, stop trusting the scores and go back to the inbox.', 'Define fit from won and lost deals, show the reasons with every score, let reps correct them.'],
        ['An assistant that will not let go', 'It invents prices, pretends to be a person, or traps a buyer who wants to talk to someone.', 'Approved facts only, says it is an AI, hands over on request or when unsure.'],
        ['Follow-up with no stop rules', 'People who booked, replied or opted out keep getting messages, complain, and your domain gets filtered.', 'Every sequence stops on reply, booking or opt-out, with one suppression list across tools.'],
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
    const title = textBlock(70, 210, 'AI Lead Generation Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Reply to every inbound lead in seconds, qualify and score it, and route it to the right rep, in your own CRM.', 1000, { size: 28, fill: C.muted });
    const chips = ['Forms and ads', 'Chat', 'Voice', 'Scoring', 'Routing'];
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
  pipeline: 'What AI Lead Generation Services Include',
  readiness: 'Is AI Lead Qualification Right for You Yet? Five Questions',
  process: 'How We Build AI Lead Generation Systems: Six Phases, Each With a Gate',
  failures: 'Three Common AI Lead Generation Mistakes and How to Avoid Them',
};

const page = {
  slug: 'services/ai-lead-generation',
  contentDir: 'content/seo-content/ai-lead-generation-seo',
  images: [
    { file: 'lead-pipeline.webp', heading: H2.pipeline, w: W, h: pipeline.h, svg: pipeline.svg,
      alt: 'The AI lead generation pipeline: capture every enquiry as one CRM record with source and consent, respond within seconds, qualify through a short conversation, enrich and score against the ideal customer profile, route sales-ready leads to the right rep or calendar, and nurture the rest until they reply, book or opt out, with every step logged in the CRM.' },
    { file: 'readiness-questions.webp', heading: H2.readiness, w: W, h: readiness.h, svg: readiness.svg,
      alt: 'Five questions before automating lead qualification: if one person already answers every lead well with time to spare, keep it manual; if the CRM is full of duplicates and records without owners, fix the CRM first; if nobody can say what a qualified lead looks like, define it from won and lost deals; if you lack consent to text or call leads, collect it or reply by email only; and if each deal is large and complex, let AI prepare while a person makes the first contact.' },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg,
      alt: 'Six phases of an AI lead generation project with the gate after each: discovery (lead sources, response times and losses mapped), strategy and design (you approve the questions, scoring rules, routing and messages), development (runs on test leads), testing through every route including duplicates and opt-outs (sales signs off), supervised go-live (a person reviews early conversations) and monitoring of response time, qualification accuracy and opt-outs.' },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg,
      alt: 'Three common AI lead generation mistakes: automating before defining a qualified lead, avoided by defining fit from won and lost deals and showing score reasons; an assistant that will not let go, avoided by answering only from approved facts, disclosing that it is an AI and handing over on request; and follow-up with no stop rules, avoided by stopping every sequence on reply, booking or opt-out with one shared suppression list.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Lead Generation Services by Clickmasters: reply to every inbound lead in seconds, qualify and score it, and route it to the right rep in your own CRM.' },
  ],
};

export default page;
