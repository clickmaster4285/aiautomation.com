// scripts/content-images/pages/ai-chatbots-solution.mjs (the service page uses ai-chatbots.mjs)
// Diagrams for /solutions/ai-chatbots (content/Solutions/ai-chatbots.ts).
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

// 1. Anatomy of a chat ------------------------------------------------------------
const LANES = [
  {
    label: 'WHAT THE CUSTOMER SEES',
    steps: [
      ['Opens chat', 'Told it is an AI, and how to reach a person.'],
      ['Asks', 'In their own words, often more than one thing.'],
      ['Gets an answer', 'Short, with a link to the source page.'],
      ['Gets it done', 'Booked, tracked or started, where allowed.'],
      ['Or a person', 'Handed over with the chat attached.'],
    ],
    person: 4,
  },
  {
    label: 'WHAT HAPPENS BEHIND IT',
    steps: [
      ['Understand', 'Works out what is being asked.'],
      ['Retrieve', 'Searches only approved content.'],
      ['Check', 'Answers only if the sources cover it.'],
      ['Act', 'Fixed tools: look up, book, open a ticket.'],
      ['Log', 'Chat, outcome and gaps saved for review.'],
    ],
    person: -1,
  },
];
const anatomy = compose(
  {
    kicker: 'AI chatbots',
    title: 'What happens in a chat, in front and behind',
    subtitle: 'The customer sees a conversation. Behind it, the chatbot answers only from content you approved, and acts only through tools you allowed.',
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
    svg += text(W / 2, ly + 48, 'You answer for what it says, so it says only what you approved', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'No source, no answer: the chatbot says it does not know and offers a person instead of guessing.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Use-case factors ---------------------------------------------------------------
const PRIORITY_ROWS = [
  ['Repeat questions', 'The same questions arrive every day', 'Each conversation is different'],
  ['Written answers', 'Answers exist in pages you keep current', 'Answers live in people\'s heads'],
  ['Typing suits it', 'Customers are happy to type, at any hour', 'People want to talk, or need to show something'],
  ['System access', 'Orders or calendars reachable by API', 'Staff check several screens'],
  ['Stakes', 'A wrong answer is easy to put right', 'It affects health, money or legal rights'],
  ['Clear end point', 'Answered, booked or handed over', 'Success is hard to tell'],
];
const priority = compose(
  {
    kicker: 'Choosing a use case',
    title: 'Six factors for picking the first chatbot use case',
    subtitle: 'Score each candidate on all six. Start where most of the left-hand column is true.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [420, 670, 670],
      columns: ['Factor', 'Points to starting here', 'Points to waiting'],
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
    title: 'Six phases from real questions to a live chatbot',
    subtitle: 'The use case, sources, actions, hand-over rules and opening message are agreed before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Real chats and emails: questions, volumes, outcomes, systems.', foot: 'Gate: first use case agreed' },
      { title: 'Strategy & design', subtitle: 'Approved sources, actions, hand-over rules, the opening.', foot: 'Gate: you approve in writing' },
      { title: 'Development', subtitle: 'Chatbot, content index and tools in your accounts.', foot: 'Gate: test questions answered' },
      { title: 'Testing', subtitle: 'Real, unanswerable and hostile questions; keyboard and mobile.', foot: 'Gate: your team signs off' },
      { title: 'Deployment', subtitle: 'One page, channel or audience first, then wider.', foot: 'Gate: owner and route to a person' },
      { title: 'Monitoring', subtitle: 'Chat reviews, hand-overs, gaps and content updates.', foot: 'Ongoing: next use case' },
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
    title: 'Three mistakes that make chatbots backfire',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Feeding it everything you have', 'Old PDFs and drafts contradict current policy, so answers conflict.', 'A short list of current, owned sources; retire the rest first.'],
        ['Counting deflection as success', 'Customers give up, and the chat still counts as resolved.', 'Measure outcomes, repeat contacts and reviewed chats, not chats closed.'],
        ['A widget that gets in the way', 'It pops up over checkout or traps keyboard users.', 'Opens on request, works by keyboard and screen reader, loads after the page.'],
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
    const title = textBlock(70, 210, 'AI Chatbots: Examples and Use Cases', 1060, { size: 52, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'What they handle well, how to pick the first use case, and the rules for every chat.', 1000, { size: 28, fill: C.muted });
    const chips = ['Website', 'WhatsApp', 'Questions', 'Bookings', 'Hand-over'];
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
  anatomy: 'What happens in an AI chatbot conversation, in front and behind. What the customer sees: they open the chat and are told it is an AI and how to reach a person; they ask in their own words; they get a short answer with a link to the source page; they get a task done, such as a booking or an order check, where allowed; or they are handed to a person with the chat attached. What happens behind it: the chatbot works out what is being asked, searches only approved content, answers only if those sources cover the question, acts only through fixed tools such as look-ups, bookings and tickets, and logs the chat, the outcome and any gaps for review.',
  priority: 'Six factors for choosing the first AI chatbot use case. Repeat questions: start here if the same questions arrive every day, wait if each conversation is different. Written answers: start if the answers exist in pages you keep current, wait if they live in people\'s heads. Typing suits it: start if customers are happy to type at any hour, wait if people want to talk or need to show something. System access: start if orders or calendars can be reached by API, wait if staff check several screens. Stakes: start if a wrong answer is easy to put right, wait if it affects health, money or legal rights. Clear end point: start if a chat ends answered, booked or handed over, wait if success is hard to tell.',
  process: 'Six phases of an AI chatbot project with the gate after each: discovery reviews real chats and emails for questions, volumes, outcomes and systems; strategy and design set the approved sources, actions, hand-over rules and opening message, approved by you; development builds the chatbot, the content index and its tools in your accounts; testing runs real, unanswerable and hostile questions and checks keyboard and mobile use until your team signs off; deployment starts on one page, channel or audience; and monitoring reviews chats, hand-overs and content gaps.',
  failures: 'Three common AI chatbot mistakes: feeding it everything you have, so old documents contradict current policy, avoided with a short list of current, owned sources; counting deflection as success, so customers who give up still count as resolved, avoided by measuring outcomes, repeat contacts and reviewed chats; and a widget that gets in the way, popping up over checkout or trapping keyboard users, avoided by opening on request, working by keyboard and screen reader and loading after the page.',
};

const H2 = {
  anatomy: 'How an AI Chatbot Works in a Conversation',
  priority: 'How to Choose Your First Chatbot Use Case: Six Factors',
  process: 'From Real Questions to a Live Chatbot: Six Phases, Each With a Gate',
  failures: 'Where AI Chatbots Go Wrong: Three Mistakes to Avoid',
};

const page = {
  slug: 'solutions/ai-chatbots',
  contentDir: 'content/seo-content/ai-chatbots-solution-seo',
  images: [
    { file: 'chat-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'use-case-priority.webp', heading: H2.priority, w: W, h: priority.h, svg: priority.svg, alt: ALT.priority },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Chatbots by Clickmasters: examples and use cases, how to pick the first use case, and the rules for every chat.' },
  ],
};

export default page;
