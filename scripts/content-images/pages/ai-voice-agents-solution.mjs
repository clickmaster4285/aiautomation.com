// scripts/content-images/pages/ai-voice-agents-solution.mjs (the service page uses ai-voice-agents.mjs)
// Diagrams for /solutions/ai-voice-agents (content/Solutions/ai-voice-agents.ts).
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

// 1. Anatomy of a call -------------------------------------------------------------
const LANES = [
  {
    label: 'THE CONVERSATION',
    steps: [
      ['Caller speaks', 'In their own words, not a menu.'],
      ['Speech to text', 'Transcribed while they talk.'],
      ['End of turn', 'Knows when they have finished.'],
      ['Decide', 'The model picks the reply, within your rules.'],
      ['Reply', 'In a synthetic voice; stops if interrupted.'],
    ],
    person: -1,
  },
  {
    label: 'THE BUSINESS BEHIND IT',
    steps: [
      ['Identify', 'Confirms who is calling before details.'],
      ['Look up', 'Calendar, order, job or record.'],
      ['Answer', 'Only from approved information.'],
      ['Hand over', 'To a person with a summary, when rules say.'],
      ['Log', 'Outcome written to CRM or help desk.'],
    ],
    person: 3,
  },
];
const anatomy = compose(
  {
    kicker: 'AI voice agents',
    title: 'What happens on a call, on two levels at once',
    subtitle: 'The conversation is what callers hear. The business layer behind it decides whether the call was useful.',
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
    svg += text(W / 2, ly + 48, 'Disclosed as AI, with a person one sentence away', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Recording announced at the start; card details never taken by voice; every call logged.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Prioritisation factors --------------------------------------------------------
const PRIORITY_ROWS = [
  ['Volume', 'The call comes in every day', 'It comes in now and then'],
  ['Predictability', 'Most calls follow a few known paths', 'Every call is different'],
  ['Information needed', 'Answers are written down and approved', 'Answers live in people\'s heads'],
  ['System access', 'Calendar or records reachable by API', 'Staff check several screens'],
  ['Stakes', 'A mistake is easy to put right', 'It affects health, money or legal rights'],
  ['Callers', 'Routine and calm', 'Often upset, vulnerable or in an emergency'],
];
const priority = compose(
  {
    kicker: 'Choosing calls',
    title: 'Six factors for picking the first calls to hand over',
    subtitle: 'Score each call type on all six. Start where most of the left-hand column is true.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [420, 670, 670],
      columns: ['Factor', 'Points to handing it over first', 'Points to keeping it with people'],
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
    title: 'Six phases from call recordings to live calls',
    subtitle: 'Call flows, approved answers, hand-over rules and the opening are agreed before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Listen to real calls: call reasons, outcomes, volumes, systems.', foot: 'Gate: first call type agreed' },
      { title: 'Strategy & design', subtitle: 'Call flows, approved answers, hand-over rules, the opening.', foot: 'Gate: you approve in writing' },
      { title: 'Development', subtitle: 'Agent, phone line and system tools in your accounts.', foot: 'Gate: test calls handled' },
      { title: 'Testing', subtitle: 'Accents, noise, interruptions, outages and every hand-over.', foot: 'Gate: your team signs off' },
      { title: 'Deployment', subtitle: 'One call type or out-of-hours calls first, then more.', foot: 'Gate: owner and route to a person' },
      { title: 'Monitoring', subtitle: 'Call samples, transfers, errors and caller feedback.', foot: 'Ongoing: next call type' },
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
    title: 'Three mistakes that make voice agents backfire',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Answering beyond what it knows', 'It fills gaps with plausible guesses about prices, policies or availability.', 'Approved answers only; anything else goes to a person or a callback.'],
        ['Taking sensitive details by voice', 'Card numbers or health details end up in recordings and transcripts.', 'Secure payment links or transfers for cards; collect only what the call needs.'],
        ['Testing only on clean, scripted calls', 'Real callers with accents or noise are misheard or interrupted.', 'Test with real recordings and staff calling in; go live on one call type.'],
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
    const title = textBlock(70, 210, 'AI Voice Agents: Examples and Use Cases', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'The calls they handle well, which to hand over first, and the rules for every call.', 1000, { size: 28, fill: C.muted });
    const chips = ['After hours', 'Booking', 'Enquiries', 'Status', 'Triage'];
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
  anatomy: 'How an AI voice agent handles a call, on two levels. The conversation: the caller speaks; speech recognition turns speech into text as they talk; the agent detects the end of their turn; a language model decides the reply within your rules; and a synthetic voice speaks it, stopping if the caller interrupts. The business behind it: the agent identifies the caller, checks calendars, orders or records, answers only from approved information, transfers to a person with a summary when the rules say so, and logs the outcome in your CRM or help desk.',
  priority: 'Six factors for choosing which calls to hand to an AI voice agent first. Volume: hand over first if the call comes in every day, wait if only now and then. Predictability: first if most calls follow a few known paths, wait if every call is different. Information needed: first if the answers are written down and approved, wait if they live in people\'s heads. System access: first if the calendar or records can be reached by API, wait if staff must look in several screens. Stakes: first if a mistake is easy to put right, wait if it affects health, money or legal rights. Callers: first if callers are routine and calm, wait if they are often upset, vulnerable or in an emergency.',
  process: 'Six phases of an AI voice agent project with the gate after each: discovery listens to real calls and lists call reasons, outcomes and systems; strategy and design set the call flows, approved answers, hand-over rules and the opening, approved by you; development builds the agent, phone connection and system tools in your accounts; testing runs real call scenarios with accents, noise, interruptions and hand-overs until your team signs off; deployment starts with one call type or out-of-hours calls; and monitoring reviews calls, transfers, errors and caller feedback.',
  failures: 'Three common AI voice agent mistakes: letting it answer beyond what it knows, so it guesses prices, policies or availability, avoided by allowing approved answers only and passing anything else to a person; taking sensitive details such as card numbers or health details by voice, so they end up in recordings, avoided with secure payment links or transfers and collecting only what the call needs; and testing only on clean scripted calls, so real callers are misheard or talked over, avoided by testing with real call recordings and staff calling in, then going live on one call type.',
};

const H2 = {
  anatomy: 'What an AI Voice Agent Does on a Call',
  priority: 'Which Calls to Hand to an AI Voice Agent First: Six Factors',
  process: 'From Call Recordings to Live Calls: Six Phases, Each With a Gate',
  failures: 'Where AI Voice Agents Go Wrong: Three Mistakes to Avoid',
};

const page = {
  slug: 'solutions/ai-voice-agents',
  contentDir: 'content/seo-content/ai-voice-agents-solution-seo',
  images: [
    { file: 'call-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'call-priority.webp', heading: H2.priority, w: W, h: priority.h, svg: priority.svg, alt: ALT.priority },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Voice Agents by Clickmasters: examples and use cases, which calls to hand over first, and the rules for every call.' },
  ],
};

export default page;
