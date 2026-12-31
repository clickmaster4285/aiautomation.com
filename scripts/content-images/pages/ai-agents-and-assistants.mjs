// scripts/content-images/pages/ai-agents-and-assistants.mjs
// Diagrams for /services/ai-agents-and-assistants (content/services/ai-agents-and-assistants.ts).
// Every diagram shows content from the page itself; no company claims beyond the published process.
// Heights are computed from content; keep the `fig(..., height)` values in the page file in sync
// (generate.mjs prints them).
import { C, frame, box, stack, sequence, decisionChain, table, text, textBlock, rect, pill, SERIF } from '../lib.mjs';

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

// 1. Services map ---------------------------------------------------------------
const SERVICES = [
  ['AI Chatbots', 'Website and messaging chat that answers from your content, captures details and books.', 'People ask in writing'],
  ['AI Voice Agents', 'Phone agents that answer and place calls, qualify, book and hand off with context.', 'People phone you'],
  ['AI Knowledge Assistants', 'Answers for staff from your own documents, with the source and access controls.', 'Staff hunt for answers'],
  ['AI Agent Development', 'Agents that look up, update and complete multi-step tasks in your systems, within limits.', 'Work needs actions'],
  ['Customer Support Automation', 'Triage, answers and escalation across your help desk, chat and email.', 'Tickets pile up'],
];
const servicesMap = compose(
  {
    kicker: 'AI agents and assistants',
    title: 'Five services, one front door: which job each one does',
    subtitle: 'Every assistant answers from your approved content and hands hard cases to a person.',
  },
  (top) => {
    const gapX = 30;
    const colW = (W - PAD * 2 - gapX * 2) / 3;
    const bh = 300;
    const hubH = 120;
    let svg = '';
    svg += rect(PAD, top, W - PAD * 2, hubH, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, top + 58, 'Your customers, your staff, your systems', { size: 38, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, top + 96, 'Grounded in your content. Limited to approved actions. A person takes what it should not handle.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    const gy = top + hubH + 50;
    SERVICES.forEach(([t, d, when], i) => {
      const row = Math.floor(i / 3);
      // Second row (2 boxes) is centred under the first.
      const offset = row === 1 ? (colW + gapX) / 2 : 0;
      const x = PAD + offset + (i % 3) * (colW + gapX);
      const y = gy + row * (bh + 30);
      svg += box(x, y, colW, bh - 70, t, d, { titleSize: 32, subSize: 25 });
      svg += rect(x, y + bh - 60, colW, 60, { fill: C.brandSoft, stroke: C.brandSoft, r: 14 });
      svg += text(x + 28, y + bh - 21, `Lead with it when: ${when}`, { size: 23, weight: 700, fill: C.brand });
    });
    return { svg, height: hubH + 50 + 2 * bh + 30 };
  }
);

// 2. System layers --------------------------------------------------------------
const layers = compose(
  {
    kicker: 'How it works',
    title: 'The six layers of every AI agent or assistant',
    subtitle: 'Chat, voice or internal: each build has the same layers. Most failures trace back to one of them.',
  },
  (top) => {
    const L = [
      { title: 'Channel', subtitle: 'Where people reach it: web chat, WhatsApp or Messenger, a phone number, Slack or Teams, your help desk.', tag: 'REACH' },
      { title: 'Understanding', subtitle: 'Speech-to-text for calls, then a language model works out what the person is asking for.', tag: 'LISTEN' },
      { title: 'Knowledge', subtitle: 'Answers retrieved from approved sources (help centre, policies, product data), with the source kept.', tag: 'GROUND' },
      { title: 'Actions', subtitle: 'Booking, lookups, CRM and ticket updates through APIs or MCP, each with the narrowest permission.', tag: 'ACT' },
      { title: 'Guardrails and handoff', subtitle: 'Scope limits, confidence checks and a route to a person with the full conversation attached.', tag: 'ESCALATE' },
      { title: 'Logging and review', subtitle: 'Every conversation and action recorded. Unanswered questions and handoffs reviewed by a named owner.', tag: 'OWN' },
    ];
    const rowH = 136;
    const gap = 18;
    return { svg: stack({ x: PAD, y: top, w: W - PAD * 2, layers: L, rowH, gap }), height: L.length * (rowH + gap) - gap };
  }
);

// 3. Which assistant: decision chain -------------------------------------------
const decision = compose(
  {
    kicker: 'Choosing what to build',
    title: 'Which assistant do you need? Ask in this order',
    subtitle: 'Start with the least autonomy that solves the problem. Add actions only when answers are reliable.',
  },
  (top) => {
    const items = [
      { q: 'Would a clearer FAQ page, search or form solve most of the questions?', yes: 'Fix the content first', yesNote: 'No AI needed yet' },
      { q: 'Do customers ask in writing, on your site or in messaging apps?', yes: 'AI chatbot', yesNote: 'Grounded in your content' },
      { q: 'Do customers phone you, or do leads need a call back fast?', yes: 'AI voice agent', yesNote: 'Answers, qualifies, books, transfers' },
      { q: 'Do staff lose time finding answers in internal documents?', yes: 'Knowledge assistant', yesNote: 'Permission-aware, cites the source' },
      { q: 'Does the work need several actions across systems, with a varying path?', yes: 'AI agent', yesNote: 'Limited tools, logged actions, approvals' },
    ];
    const rowH = 140;
    const gap = 40;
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
      { title: 'Discovery', subtitle: 'The questions, calls and tickets you get today, and the content that answers them.', foot: 'Gate: scope agreed' },
      { title: 'Strategy & mapping', subtitle: 'Sources, allowed actions, handoff rules and what it must never answer.', foot: 'Gate: you approve the plan' },
      { title: 'Development', subtitle: 'Built in your accounts and channels, grounded in the approved content.', foot: 'Gate: runs on test data' },
      { title: 'Testing', subtitle: 'Real past questions, edge cases, attempts to misuse it and handoff checks.', foot: 'Gate: your team signs off' },
      { title: 'Deployment', subtitle: 'Staged rollout. Documentation and access handed over.', foot: 'Gate: named owner, alerts on' },
      { title: 'Monitoring', subtitle: 'Review transcripts, unanswered questions and handoffs. Widen scope as it earns it.', foot: 'Ongoing: review transcripts' },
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
    title: 'Three mistakes that make AI assistants fail in public',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Answering from the model, not your content', 'It invents a policy, price or date that sounds right, and the customer relies on it.', 'Ground every answer in approved sources. If the sources do not cover it, say so and hand off.'],
        ['No clear way to reach a person', 'Customers loop, get angry and leave. Complaints and urgent cases are missed.', 'A handoff rule for every topic it should not handle, with the conversation passed on.'],
        ['Too much access too soon', 'An agent changes records or sends messages it should not, or a crafted message steers it.', 'Narrow permissions, approval for money and records, and a staged rollout.'],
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
    const title = textBlock(70, 210, 'AI Agents and Assistants', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Chatbots, voice agents, knowledge assistants, AI agents and support automation. Grounded in your content, with a person taking the hard cases.', 1000, { size: 28, fill: C.muted });
    const chips = ['Chatbots', 'Voice', 'Knowledge', 'Agents', 'Support'];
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
  map: 'What AI Agents and Assistants Are, and How They Differ',
  layers: 'How an AI Agent or Assistant Works',
  decision: 'Chatbot, Voice Agent, Knowledge Assistant or AI Agent: How to Choose',
  process: 'Our Process for AI Agents and Assistants: Six Phases, Each With a Gate',
  failures: 'Three Common AI Assistant Mistakes and How to Avoid Them',
};

const page = {
  slug: 'services/ai-agents-and-assistants',
  contentDir: 'content/seo-content/ai-agents-and-assistants-seo',
  images: [
    { file: 'services-map.webp', heading: H2.map, w: W, h: servicesMap.h, svg: servicesMap.svg,
      alt: 'Map of the five AI agent and assistant services and when each one leads: AI chatbots when people ask in writing, AI voice agents when people phone you, AI knowledge assistants when staff hunt for answers in documents, AI agent development when the work needs actions in your systems, and customer support automation when tickets pile up.' },
    { file: 'system-layers.webp', heading: H2.layers, w: W, h: layers.h, svg: layers.svg,
      alt: 'The six layers of an AI agent or assistant: channel (web chat, messaging, phone, Slack or Teams), understanding (speech-to-text and a language model), knowledge retrieved from approved sources, actions through APIs or MCP with narrow permissions, guardrails and handoff to a person, and logging and review by a named owner.' },
    { file: 'assistant-decision.webp', heading: H2.decision, w: W, h: decision.h, svg: decision.svg,
      alt: 'Decision chain for choosing an AI assistant: if a clearer FAQ, search or form would solve most questions, fix the content first; if customers ask in writing, build an AI chatbot; if they phone you, an AI voice agent; if staff lose time finding internal answers, a knowledge assistant; if the work needs several actions across systems with a varying path, an AI agent with limited tools and approvals.' },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg,
      alt: 'Six phases of an AI agent or assistant project with the gate after each: discovery (scope agreed), strategy and mapping (you approve the plan), development (runs on test data), testing on real past questions and misuse attempts (your team signs off), staged deployment (named owner and alerts on) and monitoring (ongoing review of transcripts and handoffs).' },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg,
      alt: 'Three common AI assistant mistakes: answering from the model instead of your content, which invents policies, avoided by grounding and handing off; no clear way to reach a person, which loses customers, avoided with handoff rules; and too much access too soon, which lets an agent change records or be steered, avoided with narrow permissions, approvals and a staged rollout.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Agents and Assistants by Clickmasters: chatbots, voice agents, knowledge assistants, AI agents and support automation.' },
  ],
};

export default page;
