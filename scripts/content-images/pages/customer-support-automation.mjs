// scripts/content-images/pages/customer-support-automation.mjs
// Diagrams for /solutions/customer-support-automation (content/Solutions/customer-support-automation.ts).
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

// 1. Ticket lifecycle -------------------------------------------------------------
const LANES = [
  {
    label: 'EVERY REQUEST',
    steps: [
      ['Arrive', 'Email, chat, form, phone or social, into one help desk.'],
      ['Classify', 'Topic, product, urgency and customer tier.'],
      ['Route', 'Right queue and owner; the SLA clock starts.'],
      ['Answer', 'Self-service, an approved answer or a draft.'],
      ['Resolve', 'An agent checks, sends and solves.'],
    ],
    person: 4,
  },
  {
    label: 'AROUND THE TICKET',
    steps: [
      ['Update', 'Status messages without the customer chasing.'],
      ['Escalate', 'SLA risk, VIPs, complaints to a senior person.'],
      ['Close', 'Confirm it is solved; short survey.'],
      ['Learn', 'Unanswered questions become articles.'],
      ['Report', 'Resolution, reopens and satisfaction.'],
    ],
    person: 1,
  },
];
const lifecycle = compose(
  {
    kicker: 'Customer support automation',
    title: 'From first message to fewer repeat contacts',
    subtitle: 'One help desk of record, your routing and SLA rules, a person wherever judgment is needed.',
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
    svg += text(W / 2, ly + 48, 'Built inside the help desk your team already uses', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Zendesk, Freshdesk, Intercom, HubSpot, Gorgias. Customers can always reach a person.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Readiness questions ---------------------------------------------------------
const readiness = compose(
  {
    kicker: 'Are you ready?',
    title: 'Five questions before automating support',
    subtitle: 'Ask them in this order before choosing any tool.',
  },
  (top) => {
    const items = [
      { q: 'Do requests arrive in several inboxes and tools?', yes: 'One help desk of record first', yesNote: 'Every channel creates a ticket' },
      { q: 'Are tickets tagged inconsistently, or not at all?', yes: 'Agree a ticket taxonomy', yesNote: 'Few topics, clear owners' },
      { q: 'Is your help content out of date?', yes: 'Fix the top articles first', yesNote: 'AI answers only as well as they read' },
      { q: 'Do you get only a handful of tickets a day?', yes: 'Use the help desk\'s own rules', yesNote: 'No custom workflow needed yet' },
      { q: 'Do answers need refunds, credits or account changes?', yes: 'Decide what may be automated', yesNote: 'In writing, with limits' },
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
    subtitle: 'Taxonomy, routing, SLAs and what AI may answer are approved before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Channels, volumes, top ticket types, help content, current metrics.', foot: 'Gate: first ticket types agreed' },
      { title: 'Strategy & design', subtitle: 'Taxonomy, routing, SLAs, macros, AI scope, hand-off rules.', foot: 'Gate: support lead approves' },
      { title: 'Development', subtitle: 'Rules, workflows and AI built in your help desk and accounts.', foot: 'Gate: works on past tickets' },
      { title: 'Testing', subtitle: 'Real past tickets, edge cases, angry and urgent messages.', foot: 'Gate: agents sign off' },
      { title: 'Deployment', subtitle: 'One channel or ticket type at a time, agents briefed.', foot: 'Gate: owner and alerts live' },
      { title: 'Monitoring', subtitle: 'Resolution, reopens, hand-offs, answer quality, gaps.', foot: 'Ongoing: next ticket type' },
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
    title: 'Three mistakes that make support automation backfire',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['A bot with no way out', 'Customers loop, get angry and come back on another channel, now harder to help.', 'A person on request, on low confidence and on frustration, with the conversation passed on.'],
        ['Automating a messy taxonomy', 'Tickets land in the wrong queue and get passed around; SLAs are missed.', 'Agree topics, owners and routing rules first; measure reassignments.'],
        ['Counting deflection, not resolution', 'Tickets look closed, but customers return with the same problem.', 'Measure reopens, repeat contacts and satisfaction on automated answers.'],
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
    const title = textBlock(70, 210, 'Customer Support Automation', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Tickets classified, routed and answered inside your help desk, with a person wherever judgment is needed.', 1000, { size: 28, fill: C.muted });
    const chips = ['Zendesk', 'Freshdesk', 'Intercom', 'HubSpot', 'Gorgias'];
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
  lifecycle: 'Customer support automation from first message to fewer repeat contacts. Every request: it arrives by email, chat, form, phone or social into one help desk; it is classified by topic, product, urgency and customer tier; it is routed to the right queue and owner and the SLA clock starts; it is answered by self-service, an approved answer or a draft; and an agent checks, sends and solves it. Around the ticket: status updates go out without the customer chasing; SLA risks, VIPs and complaints are escalated to a senior person; the ticket is closed with a confirmation and a short survey; unanswered questions become help articles; and resolution, reopens and satisfaction are reported.',
  readiness: 'Five questions before automating support: if requests arrive in several inboxes and tools, set one help desk of record first; if tickets are tagged inconsistently or not at all, agree a ticket taxonomy with few topics and clear owners; if your help content is out of date, fix the top articles first because AI answers only as well as they read; if you get only a handful of tickets a day, use the help desk\'s own rules; and if answers need refunds, credits or account changes, decide in writing what may be automated and its limits.',
  process: 'Six phases of a customer support automation project with the gate after each: discovery (channels, volumes, top ticket types, help content and current metrics), strategy and design (taxonomy, routing, SLAs, macros, AI scope and hand-off rules approved by the support lead), development (rules, workflows and AI built in your help desk and accounts), testing on real past tickets, edge cases, angry and urgent messages (agents sign off), deployment one channel or ticket type at a time, and monitoring of resolution, reopens, hand-offs, answer quality and content gaps.',
  failures: 'Three common customer support automation mistakes: a bot with no way out, avoided by passing customers to a person on request, on low confidence and on frustration; automating a messy taxonomy, avoided by agreeing topics, owners and routing rules first and measuring reassignments; and counting deflection instead of resolution, avoided by measuring reopens, repeat contacts and satisfaction on automated answers.',
};

const H2 = {
  lifecycle: 'What Customer Support Automation Covers: From First Message to Fewer Repeat Contacts',
  readiness: 'Is Your Support Team Ready to Automate? Five Questions',
  process: 'How We Build Customer Support Automation: Six Phases, Each With a Gate',
  failures: 'Three Common Support Automation Mistakes and How to Avoid Them',
};

const page = {
  slug: 'solutions/customer-support-automation',
  contentDir: 'content/seo-content/customer-support-automation-seo',
  images: [
    { file: 'ticket-lifecycle.webp', heading: H2.lifecycle, w: W, h: lifecycle.h, svg: lifecycle.svg, alt: ALT.lifecycle },
    { file: 'readiness-questions.webp', heading: H2.readiness, w: W, h: readiness.h, svg: readiness.svg, alt: ALT.readiness },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Customer Support Automation by Clickmasters: tickets classified, routed and answered inside your help desk, with a person wherever judgment is needed.' },
  ],
};

export default page;
