// scripts/content-images/pages/ai-voice-agents.mjs
// Diagrams for /services/ai-voice-agents (content/services/ai-voice-agents.ts).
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

// 1. Anatomy of a call ----------------------------------------------------------
const STEPS = [
  ['Answer', 'Greets the caller, says it is an AI assistant and gives the recording notice.', 'DISCLOSE'],
  ['Listen', 'Turns speech into text, copes with accents and lets the caller interrupt.', 'LISTEN'],
  ['Look up', 'Checks the calendar, CRM or order system through narrow, approved tools.', 'TOOLS'],
  ['Act', 'Books, reschedules, takes a message or answers from approved content.', 'ACT'],
  ['Transfer', 'Passes the call to a person with a summary, or takes a callback.', 'HUMAN'],
  ['Log', 'Summary, outcome and transcript saved to your CRM or help desk.', 'LOG'],
];
const anatomy = compose(
  {
    kicker: 'How an AI voice agent handles a call',
    title: 'Answer, listen, look up, act, transfer, log',
    subtitle: 'Speech recognition, a language model and a voice do the talking. Your rules decide what it may do and when a person takes over.',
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
      const person = tag === 'HUMAN';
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
    svg += text(W / 2, ly + 48, 'A person is always one sentence away', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Callers can ask for a person at any point, and the agent passes on what it heard.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * bh + gapY + 40 + lh };
  }
);

// 2. Readiness questions ---------------------------------------------------------
const readiness = compose(
  {
    kicker: 'Do you need a voice agent?',
    title: 'Five questions before building an AI voice agent',
    subtitle: 'Ask them in this order. The first two stop more projects than any others.',
  },
  (top) => {
    const items = [
      { q: 'Are most calls complex, sensitive or emotional?', yes: 'Keep people on the phone', yesNote: 'Voice for overflow only' },
      { q: 'Do you not know why most people call?', yes: 'Track call reasons first', yesNote: 'Then pick the top few' },
      { q: 'Do calendars, CRM or phones lack an integration?', yes: 'Fix access first', yesNote: 'Calendar, CRM, phone system' },
      { q: 'Is the plan cold outbound calling?', yes: 'Stop: consent first', yesNote: 'Calling rules are strict' },
      { q: 'Would a better phone menu or callback form do?', yes: 'Try the simpler fix', yesNote: 'Voice AI where it falls short' },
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
    subtitle: 'You approve the call scope, script rules, transfers and disclosures before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Call reasons, volumes by hour, recordings and phone set-up reviewed.', foot: 'Gate: first call types agreed' },
      { title: 'Strategy & design', subtitle: 'Call flows, tools, transfers, disclosure, recording and voice.', foot: 'Gate: you approve the design' },
      { title: 'Development', subtitle: 'Number, tools and transfers connected; test calls written.', foot: 'Gate: works on a test line' },
      { title: 'Testing', subtitle: 'Real phones, accents, noise, interruptions and misuse.', foot: 'Gate: owners sign off' },
      { title: 'Deployment', subtitle: 'After-hours or overflow first, then wider.', foot: 'Gate: named owner, review set' },
      { title: 'Monitoring', subtitle: 'Transfers, hang-ups, outcomes, call reviews and cost.', foot: 'Ongoing: next call type' },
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
    title: 'Three mistakes that make callers hang up',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['No easy way to a person', 'Callers repeat "agent!" into a loop and hang up angry, or call back and wait again.', 'A person on request at any point, transfer with a summary, callback out of hours.'],
        ['Slow or talks over people', 'Long pauses and missed interruptions make the call feel broken.', 'Short replies, interruption handling, and tests on real phone lines, not a laptop.'],
        ['Calling without consent', 'Outbound AI calls without the right consent or disclosure create legal risk.', 'Inbound first; outbound only with recorded consent; say it is AI; recording notice.'],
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
    const title = textBlock(70, 210, 'AI Voice Agent Development Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Phone agents that answer, book and transfer to your team, say they are AI and log every call.', 1000, { size: 28, fill: C.muted });
    const chips = ['Inbound calls', 'Booking', 'Transfers', 'CRM', 'Consent'];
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
  anatomy: 'What AI Voice Agent Development Services Include',
  readiness: 'Do You Need an AI Voice Agent? Five Questions First',
  process: 'How We Build an AI Voice Agent: Six Phases, Each With a Gate',
  failures: 'Three Common AI Voice Agent Mistakes and How to Avoid Them',
};

const page = {
  slug: 'services/ai-voice-agents',
  contentDir: 'content/seo-content/ai-voice-agents-seo',
  images: [
    { file: 'call-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg,
      alt: 'How an AI voice agent handles a call: it answers, says it is an AI assistant and gives the recording notice; listens and lets the caller interrupt; looks up the calendar, CRM or order system through narrow, approved tools; books, reschedules, takes a message or answers from approved content; transfers to a person with a summary or takes a callback; and logs the summary, outcome and transcript in your CRM or help desk.' },
    { file: 'readiness-questions.webp', heading: H2.readiness, w: W, h: readiness.h, svg: readiness.svg,
      alt: 'Five questions before building an AI voice agent: if most calls are complex, sensitive or emotional, keep people on the phone and use voice for overflow only; if you do not know why most people call, track call reasons first; if calendars, CRM or phones lack an integration, fix access first; if the plan is cold outbound calling, stop and get consent first; and if a better phone menu or callback form would do, try that first.' },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg,
      alt: 'Six phases of an AI voice agent project with the gate after each: discovery (call reasons, volumes, recordings and phone set-up), strategy and design (you approve call flows, tools, transfers, disclosure and recording), development (number, tools and transfers connected, test calls written), testing on real phones with accents, noise, interruptions and misuse (owners sign off), deployment for after-hours or overflow calls first (named owner) and monitoring of transfers, hang-ups, outcomes, call reviews and cost.' },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg,
      alt: 'Three common AI voice agent mistakes: no easy way to a person, avoided by offering a person at any point, transferring with a summary and taking callbacks out of hours; being slow or talking over callers, avoided with short replies, interruption handling and tests on real phone lines; and calling without consent, avoided by starting with inbound calls, calling out only with recorded consent, saying it is AI and giving a recording notice.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Voice Agent Development Services by Clickmasters: phone agents that answer, book and transfer to your team, say they are AI and log every call.' },
  ],
};

export default page;
