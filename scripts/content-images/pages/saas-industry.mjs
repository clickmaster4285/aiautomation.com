// scripts/content-images/pages/saas-industry.mjs
// Diagrams for /industries/ai-automation-for-saas (content/Industries/saas.ts).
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

// 1. Where work piles up -------------------------------------------------------------
const LANES = [
  {
    label: 'ACQUIRE AND ONBOARD',
    steps: [
      ['Sign-up', 'Logged, matched, enriched.', 'RULES'],
      ['Routing', 'Sales or self-serve by rules.', 'RULES'],
      ['Trial', 'Steps based on what users did.', ''],
      ['Set-up', 'Accounts, seats and imports.', ''],
      ['First value', 'Tracked; success steps in.', 'PERSON'],
    ],
  },
  {
    label: 'RETAIN AND BILL',
    steps: [
      ['Support', 'Docs answers, bugs triaged.', 'RULES'],
      ['Usage', 'Signals reach the CRM.', 'RULES'],
      ['Payments', 'Retries and card reminders.', 'RULES'],
      ['Renewal', 'Notices on time, terms agreed.', 'PERSON'],
      ['Cancel', 'As easy as signing up.', 'RULES'],
    ],
  },
];
const anatomy = compose(
  {
    kicker: 'AI automation for SaaS',
    title: 'Where work piles up in a SaaS company',
    subtitle: 'The subscription loop: customers are won at sign-up, again at first value and again at every renewal.',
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
    svg += text(W / 2, ly + 48, 'Built on the billing, CRM and help desk you already run', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Prices, discounts, credits and decisions about accounts stay with people.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. What to automate first ---------------------------------------------------------
const first = compose(
  {
    kicker: 'Choosing where to start',
    title: 'Six signals for what to automate first',
    subtitle: 'Score your company against all six. Where several point to the same process, start there.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [440, 660, 660],
      columns: ['Signal', 'What you see', 'Usually automate'],
      rows: [
        ['Sign-ups waiting', 'Nobody decides quickly who follows up', 'Routing rules and account matching'],
        ['Re-typed contracts', 'Deal and seat details typed into billing', 'A connection from CRM to billing'],
        ['Repeat questions', 'The same how-to questions every day', 'Answers from your docs, person on hand'],
        ['Payment chasing', 'Failed payments chased from a spreadsheet', 'Retries, card reminders, a clear sequence'],
        ['Late warnings', 'Low usage noticed at renewal time', 'Usage alerts in the CRM with an owner'],
        ['Monthly rebuilds', 'Reports rebuilt in spreadsheets', 'Reports from the systems of record'],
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
    subtitle: 'Rules, wording and approvals are agreed before anything messages a customer or changes a subscription.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Customer loop, systems of record, account matching, decisions.', foot: 'Gate: first process agreed' },
      { title: 'Design', subtitle: 'Data flow, rules, wording, billing policies and approvals.', foot: 'Gate: process owner approves' },
      { title: 'Build', subtitle: 'In your accounts, with test customers and test-mode billing.', foot: 'Gate: runs on test cases' },
      { title: 'Testing', subtitle: 'Plan changes, failed payments, cancellations, failures.', foot: 'Gate: teams sign off' },
      { title: 'Launch', subtitle: 'One segment or one process first, alongside the old way.', foot: 'Gate: owner and alerts on' },
      { title: 'Monitoring', subtitle: 'Errors, hand-off times, recovered payments, running costs.', foot: 'Ongoing: next process' },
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
    title: 'Three mistakes that cost customers',
    subtitle: 'What happens, and the habit that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['A health score built on guesses', 'It is wrong a few times and success managers stop looking at it.', 'Start with a few checkable usage facts and alerts with a named owner.'],
        ['Cancelling harder than signing up', 'Loops, hidden buttons or required calls anger customers and break renewal rules.', 'Online cancellation, one optional offer and a confirmation.'],
        ['AI answering beyond the docs', 'It promises a feature, a roadmap date or a credit nobody approved.', 'Answer only from approved content; route billing and roadmap questions to people.'],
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
    const title = textBlock(70, 210, 'AI Automation for SaaS Companies', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Sign-ups, onboarding, support, failed payments and renewals automated. Prices, credits and decisions stay with people.', 1000, { size: 28, fill: C.muted });
    const chips = ['Trial routing', 'Support triage', 'Failed payments', 'Renewals'];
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
  anatomy: 'Where work piles up in a SaaS company. Acquire and onboard: sign-ups and demo requests are logged and enriched; accounts are routed to sales or self-serve by your rules; trials get onboarding steps based on what the user has done; new customers get accounts, seats and imports set up; and the first useful result is tracked, with a success manager deciding when to step in. Retain and bill: support questions are answered from your docs and bugs triaged to engineering; usage signals reach the CRM; failed payments are retried and customers reminded; renewals and price-change notices go out on time, with a person approving terms; and cancellations are processed as easily as sign-ups. Prices, discounts, credits and account decisions stay with people.',
  first: 'Six signals for choosing what to automate first in a SaaS company. Sign-ups waiting for someone to decide who follows up suggest routing rules and account matching. Contract and seat details re-typed from the CRM into billing suggest a connection between them. Repeat how-to questions in support suggest answers from your docs with a person on hand. Failed payments chased by hand suggest retries, card-update reminders and a clear sequence. Success managers learning about low usage too late suggest usage alerts in the CRM. Reports rebuilt in spreadsheets every month suggest automated reports from the systems of record.',
  process: 'Six phases of a SaaS automation project with the gate after each: discovery maps the customer loop, systems of record, account matching and the decisions that need a person (gate: first process agreed); design sets data flow, rules, message wording, billing policies and approvals (gate: the process owner approves); build works in your accounts with test customers and test-mode billing (gate: runs on test cases); testing covers plan changes, failed payments, cancellations, edge cases and failures (gate: sales, success, support and finance sign off); launch starts with one segment or one process alongside the old way (gate: named owner and alerts on); and monitoring tracks errors, hand-off times, recovered payments and running costs.',
  failures: 'Three common SaaS automation mistakes: building a health score from weighted guesses before the underlying usage data is trusted, so success managers ignore it, avoided by starting with a few checkable facts and alerts with an owner; making cancellation harder than sign-up with loops, hidden buttons or required calls, which breaks automatic renewal rules and angers customers, avoided by offering online cancellation, one optional offer and a confirmation; and letting an AI assistant answer beyond the docs, promising features, roadmap dates or credits, avoided by answering only from approved content and routing billing, account and roadmap questions to people.',
};

const H2 = {
  anatomy: 'Where Work Piles Up in a SaaS Company',
  first: 'What to Automate First: Follow the Hand-Offs Between Systems',
  process: 'How We Automate SaaS Operations: Six Phases, Each With a Gate',
  failures: 'Three SaaS Automation Mistakes That Cost Customers',
};

const page = {
  slug: 'industries/ai-automation-for-saas',
  contentDir: 'content/seo-content/saas-industry-seo',
  images: [
    { file: 'saas-lifecycle.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'first-automation.webp', heading: H2.first, w: W, h: first.h, svg: first.svg, alt: ALT.first },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Automation for SaaS Companies by Clickmasters: sign-ups, onboarding, support, failed payments and renewals automated in the tools you already run, with prices, credits and decisions kept with people.' },
  ],
};

export default page;
