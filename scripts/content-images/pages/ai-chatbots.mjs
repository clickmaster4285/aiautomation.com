// scripts/content-images/pages/ai-chatbots.mjs
// Diagrams for /services/ai-chatbots (content/services/ai-chatbot-automation.ts).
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

// 1. Anatomy of a grounded chatbot ----------------------------------------------
const STEPS = [
  ['Ask', 'A customer writes on your website, WhatsApp, Messenger or in your app.', 'CUSTOMER'],
  ['Search', 'The chatbot finds the passages in your approved content that match.', 'RAG'],
  ['Answer', 'Written only from what it found, with a link to the source page.', 'AI'],
  ['Act', 'An allowed action: look up an order, check a slot, book, create a ticket.', 'LIMITED'],
  ['Hand over', 'Silent content, a sensitive topic or a request: a person takes over.', 'PERSON'],
  ['Review', 'Wrong answers and gaps found, content fixed, test set run again.', 'TEAM'],
];
const anatomy = compose(
  {
    kicker: 'How a grounded chatbot answers',
    title: 'Ask, search, answer, act, hand over, review',
    subtitle: 'The model writes the words. Your content, your rules and your team decide what it may say and do.',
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
    svg += text(W / 2, ly + 48, 'If the content is silent, the chatbot says so', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'It never invents prices, policies or discounts, and never blocks the way to a person.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * bh + gapY + 40 + lh };
  }
);

// 2. Readiness questions ---------------------------------------------------------
const readiness = compose(
  {
    kicker: 'Are you ready?',
    title: 'Five questions before building an AI chatbot',
    subtitle: 'Ask them in this order. The first one stops more chatbot projects than any other.',
  },
  (top) => {
    const items = [
      { q: 'Would a clearer FAQ, search or form answer most questions?', yes: 'Fix the content first', yesNote: 'Cheaper and easier to keep right' },
      { q: 'Is your help content outdated or contradictory?', yes: 'Clean it up first', yesNote: 'The chatbot repeats what it reads' },
      { q: 'Do most questions need judgment or a refund decision?', yes: 'Keep them with people', yesNote: 'Automate only the triage' },
      { q: 'Will nobody own the chatbot after launch?', yes: 'Name an owner first', yesNote: 'Unowned chatbots drift out of date' },
      { q: 'Does your help desk already include an AI agent?', yes: 'Start there', yesNote: 'Custom only where it falls short' },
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
    subtitle: 'You approve scope, actions and handover rules before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Real conversations and tickets read; questions grouped; content checked.', foot: 'Gate: first scope agreed' },
      { title: 'Strategy & design', subtitle: 'Scope, tone, actions, handover rules and platform.', foot: 'Gate: you approve the design' },
      { title: 'Development', subtitle: 'Content indexed, actions connected with limited access, test set written.', foot: 'Gate: works in test' },
      { title: 'Testing', subtitle: 'Agreed questions, missing information, attempts to break the rules.', foot: 'Gate: your team signs off' },
      { title: 'Deployment', subtitle: 'One channel and part of the traffic first, a person reviewing.', foot: 'Gate: named owner, alerts on' },
      { title: 'Monitoring', subtitle: 'Wrong answers, handovers and content gaps; test set re-run.', foot: 'Ongoing: next scope' },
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
    title: 'Three mistakes that get chatbots switched off',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Answering beyond your content', 'It invents a policy, price or discount that sounds right, and the customer holds you to it.', 'Approved content only, "I don\'t know" when it is silent, promises kept for people.'],
        ['No easy way to a person', 'Customers loop through the same answers, get angry and leave or complain in public.', 'A person on request, on low confidence and for sensitive topics, with the conversation.'],
        ['Launched and left', 'Content changes, the chatbot quotes last year\'s prices, and nobody notices for weeks.', 'A named owner, weekly review of wrong answers and gaps, test set re-run after changes.'],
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
    const title = textBlock(70, 210, 'AI Chatbot Development Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Custom chatbots that answer from your own content, take allowed actions and hand over to your team.', 1000, { size: 28, fill: C.muted });
    const chips = ['Website', 'WhatsApp', 'RAG', 'Handover', 'Test set'];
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
  anatomy: 'What AI Chatbot Development Services Include',
  readiness: 'Do You Need an AI Chatbot? Five Questions First',
  process: 'How We Build an AI Chatbot: Six Phases, Each With a Gate',
  failures: 'Three Common AI Chatbot Mistakes and How to Avoid Them',
};

const page = {
  slug: 'services/ai-chatbots',
  contentDir: 'content/seo-content/ai-chatbots-seo',
  images: [
    { file: 'chatbot-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg,
      alt: 'How a grounded AI chatbot answers: a customer asks in a website or messaging channel, the chatbot searches your approved content, answers only from what it finds with a link to the source, takes an allowed action such as an order lookup or booking, and hands over to a person with the full conversation when the content is silent, the topic is sensitive or the customer asks, with every conversation logged for review.' },
    { file: 'readiness-questions.webp', heading: H2.readiness, w: W, h: readiness.h, svg: readiness.svg,
      alt: 'Five questions before building an AI chatbot: if a clearer FAQ, search or form would answer most questions, fix the content first; if your help content is outdated or contradictory, clean it up first; if most questions need judgment or a refund decision, route them to people and automate only the triage; if nobody will own the chatbot after launch, name an owner first; and if your help desk already includes an AI agent, start there before a custom build.' },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg,
      alt: 'Six phases of an AI chatbot project with the gate after each: discovery (real conversations and tickets read, scope agreed), strategy and design (you approve scope, tone, actions and handover rules), development (content indexed, actions connected, test set written), testing against the agreed questions and off-topic attempts (your team signs off), supervised launch on part of the traffic (named owner, alerts on) and monitoring of wrong answers, handovers and content gaps.' },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg,
      alt: 'Three common AI chatbot mistakes: answering beyond your content, avoided by answering only from approved content and saying when it does not know; no easy way to a person, avoided by handing over on request, on low confidence and for sensitive topics with the conversation attached; and launched and left, avoided by a named owner, weekly review and re-running the test set after every change.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Custom AI Chatbot Development Services by Clickmasters: chatbots that answer from your own content, take allowed actions and hand over to your team.' },
  ],
};

export default page;
