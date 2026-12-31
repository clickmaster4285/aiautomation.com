// scripts/content-images/pages/ecommerce-industry.mjs
// Diagrams for /industries/ai-automation-for-ecommerce (content/Industries/ecommerce.ts).
// Every diagram shows content from the page itself; no company claims beyond the published process.
// Heights are computed from content; keep the `fig(..., height)` values in the page file in sync.
import { C, frame, box, sequence, table, text, rect, pill, textBlock, SERIF } from '../lib.mjs';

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

// 1. Where the work piles up ------------------------------------------------------
const LANES = [
  {
    label: 'ALONG THE ORDER',
    steps: [
      ['Order placed', 'Checkout on the store or a marketplace.', ''],
      ['Checks', 'Address, risk flags, notes, stock.', 'RULES'],
      ['Pick & ship', 'Warehouse or fulfilment app.', ''],
      ['Delivery', 'Tracking, and delays told early.', 'NOTICE'],
      ['After delivery', 'Returns, refunds and reviews.', ''],
    ],
  },
  {
    label: 'AROUND EVERY ORDER',
    steps: [
      ['Questions', 'Email, chat and social messages.', 'AI'],
      ['Returns', 'Requested, approved, refunded.', ''],
      ['Listings', 'Descriptions, attributes, safety.', 'AI'],
      ['Marketing', 'Reviews, back in stock, lifecycle.', ''],
      ['Finance', 'Payouts, refunds and fees matched.', ''],
    ],
  },
];
const anatomy = compose(
  {
    kicker: 'AI automation for e-commerce',
    title: 'Where the work piles up in an online store',
    subtitle: 'Along the order, and in the jobs around every order. Both grow with sales, not with team size.',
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
        const hl = Boolean(tag);
        svg += box(x, y, colW, bh, t, d, { titleSize: 30, subSize: 24, fill: hl ? C.brandSoft : C.paper });
        if (tag) {
          const tagOpts = { size: 16, fill: C.brand, color: C.paper };
          const tw = pill(0, 0, tag, tagOpts).w;
          svg += pill(x + colW - 20 - tw, y + bh - 20 - 38, tag, tagOpts).svg;
        }
      });
    });
    const ly = top + 2 * (labelH + bh) + laneGap + 40;
    const lh = 110;
    svg += rect(PAD, ly, W - PAD * 2, lh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ly + 48, 'Built in the store and tools you already use', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Refunds, fraud decisions, pricing and upset customers stay with a person.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. What to automate first ---------------------------------------------------------
const first = compose(
  {
    kicker: 'Choosing where to start',
    title: 'Six signals for what to automate first',
    subtitle: 'Score your store against all six. Where several point to the same process, start there.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [440, 660, 660],
      columns: ['Signal', 'What you see', 'Usually automate'],
      rows: [
        ['Repeated questions', 'Many tickets ask where an order is or how to return it', 'Answers from live order and tracking data'],
        ['Manual order checks', 'Someone opens every order looking for problems', 'Rules that sort orders; a person sees exceptions'],
        ['Copying between systems', 'Orders, refunds or listings typed into another tool', 'A connection between the two systems'],
        ['Follow-ups that slip', 'Review, back-in-stock and delay messages go out late', 'Messages triggered by real order events'],
        ['Peak-season backlogs', 'Work that is fine all year breaks during sales', 'Automations tested on past orders before the peak'],
        ['Returns by email', 'Back-and-forth to decide if a return is allowed', 'A return form checked against your policy'],
      ],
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
    title: 'Six phases from audit to live, each with a gate',
    subtitle: 'Data sources, rules, wording and approvals are agreed before anything goes live in your store.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Tickets, orders, returns and tools: where the work piles up.', foot: 'Gate: first process agreed' },
      { title: 'Design', subtitle: 'Data sources, rules, messages, approvals and running costs.', foot: 'Gate: you approve the wording' },
      { title: 'Build', subtitle: 'In your store and tools, in test mode.', foot: 'Gate: runs on test orders' },
      { title: 'Testing', subtitle: 'Past orders, edge cases, failures and hand-offs.', foot: 'Gate: your team signs off' },
      { title: 'Launch', subtitle: 'One process at a time, outside peak weeks.', foot: 'Gate: owner and alerts on' },
      { title: 'Monitoring', subtitle: 'Errors, hand-offs, complaints and costs.', foot: 'Ongoing: next process' },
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
    title: 'Three e-commerce automation mistakes that cost customers',
    subtitle: 'What happens, and the habit that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Automating on top of bad order data', 'Customers get fast, confident, wrong answers about their orders.', 'Fix tracking and order data first, then automate the answers.'],
        ['Letting automation make promises', 'Messages offer refunds or dates your policy does not allow.', 'Keep money and commitments with a person; agree the wording.'],
        ['Launching just before a sale period', 'Failures surface at the busiest and most expensive moment.', 'Test on past orders weeks ahead; one process at a time.'],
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
    const title = textBlock(70, 210, 'AI Automation for E-commerce', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Orders, support, returns and listings automated in your existing store and tools, with people in charge.', 1000, { size: 28, fill: C.muted });
    const chips = ['Orders', 'Customer questions', 'Returns', 'Listings'];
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
  anatomy: 'Where work piles up in an online store. Along the order: the order is placed; checks look at address, fraud flags and stock; the order is picked and shipped; delivery is tracked and delays are told to the customer; and after delivery come returns, refunds and reviews. Around the order: the same customer questions arrive in email, chat and social messages; returns are requested, approved and refunded; listings need descriptions, attributes and safety details; marketing sends review requests, back-in-stock and lifecycle emails; and finance matches payouts, refunds and fees to orders.',
  first: 'Six signals for choosing what to automate first in an online store. Repeated questions such as where is my order suggest answering from real order data. Manual order checks suggest rules that sort orders so a person only sees exceptions. Copying between systems suggests connecting the store to the spreadsheet, accounting or marketplace tool. Follow-ups that slip suggest triggered review, back-in-stock and delay messages. Peak-season backlogs suggest automations tested before the peak. Returns handled by email suggest a return request form checked against policy.',
  process: 'Six phases of an e-commerce automation project with the gate after each: discovery reviews tickets, orders, returns and tools to find where work piles up (gate: first process agreed); design sets data sources, rules, messages, approvals and costs (gate: you approve the design and wording); build works in your store and tools in test mode (gate: runs on test orders); testing uses past orders, edge cases and failures (gate: your team signs off); launch switches on one process at a time, outside peak weeks (gate: named owner and alerts on); and monitoring tracks errors, hand-offs and complaints.',
  failures: 'Three common e-commerce automation mistakes: automating answers on top of missing or late order data, so customers get confident wrong answers, avoided by fixing tracking and order data first; letting automation make promises your policy does not allow, such as refunds or delivery dates, avoided by keeping money and commitments with a person and wording messages with your team; and switching on new automations just before or during a sale period, so failures hit at the worst time, avoided by testing on past orders weeks ahead and launching one process at a time.',
};

const H2 = {
  anatomy: 'Where the Work Piles Up in an Online Store',
  first: 'What to Automate First: Follow the Questions and the Copying',
  process: 'How We Automate an Online Store: Six Phases, Each With a Gate',
  failures: 'Three E-commerce Automation Mistakes That Cost Customers',
};

const page = {
  slug: 'industries/ai-automation-for-ecommerce',
  contentDir: 'content/seo-content/ecommerce-industry-seo',
  images: [
    { file: 'store-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'first-automation.webp', heading: H2.first, w: W, h: first.h, svg: first.svg, alt: ALT.first },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Automation for E-commerce by Clickmasters: what online stores should automate first, from order questions and delays to returns and listings.' },
  ],
};

export default page;
