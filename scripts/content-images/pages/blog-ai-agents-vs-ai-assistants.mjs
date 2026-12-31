// scripts/content-images/pages/blog-ai-agents-vs-ai-assistants.mjs
// Diagrams for /blog/ai-agents-vs-ai-assistants (content/blog/ai-agents-vs-ai-assistants.ts).
// The article column is ~768 CSS px wide, so these are drawn on a 1280px canvas (shown at ~0.6x) with
// large text, not the 1920px canvas the full-width service diagrams use. Every box repeats the article's
// own words; no company claims. Keep the `height` values in the article file in sync (generate.mjs prints them).
import { C, frame, box, arrow, path, text, rect, pill, textBlock, decisionChain, SERIF } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

function compose(head, body) {
  const { top } = frame({ w: W, ...head, h: 1000 });
  const b = body(top);
  const h = Math.ceil(top + b.height + 130);
  const f = frame({ w: W, ...head, h });
  return { h, svg: () => f.svg(b.svg) };
}

/** A row of boxes joined by arrows. Returns { svg, height }. */
function flowRow(y, steps, { h, gap = 44, titleSize = 27, subSize = 22, fills = [] }) {
  const bw = (IW - gap * (steps.length - 1)) / steps.length;
  let svg = '';
  steps.forEach(([t, s], i) => {
    const x = PAD + i * (bw + gap);
    const f = fills[i] || {};
    svg += box(x, y, bw, h, t, s, { titleSize, subSize, ...f });
    if (i < steps.length - 1) svg += arrow(x + bw + 5, y + h / 2, x + bw + gap - 7, y + h / 2);
  });
  return { svg, height: h, bw };
}

// 1. Who decides the next step ------------------------------------------------------
const lanes = compose(
  {
    kicker: 'The short answer',
    title: 'AI assistant vs AI agent: who decides the next step?',
    subtitle: 'An assistant responds to a person. An agent is given a goal and tools, and works through the steps.',
  },
  (top) => {
    let svg = '';
    let y = top;
    // Assistant lane
    const p1 = pill(PAD, y, 'AI ASSISTANT', { size: 22, fill: C.secondary, color: C.ink });
    svg += p1.svg;
    svg += text(PAD + p1.w + 20, y + 31, 'A person stays in charge of every step', { size: 26, fill: C.muted });
    y += 70;
    const a = flowRow(y, [
      ['A person asks', 'A customer or staff member types or says what they need.'],
      ['It answers or drafts', 'From your approved content: help articles, policies, documents.'],
      ['The person decides', 'They act on the answer, edit the draft or ask again.'],
    ], { h: 240, fills: [{}, { fill: C.secondary }, {}] });
    svg += a.svg;
    y += a.height + 70;
    // Agent lane
    const p2 = pill(PAD, y, 'AI AGENT', { size: 22 });
    svg += p2.svg;
    svg += text(PAD + p2.w + 20, y + 31, 'The agent chooses its steps, within limits', { size: 26, fill: C.muted });
    y += 70;
    const g = flowRow(y, [
      ['A goal is set', 'By a person, a schedule or an event such as a new email.'],
      ['It picks a step', 'Reads the situation and chooses a tool.'],
      ['It uses a tool', 'Look up, update or book, only where it has permission.'],
      ['Done or approval', 'Finishes, asks a person to approve, or hands over.'],
    ], { h: 290, gap: 40, titleSize: 26, subSize: 21, fills: [{}, {}, { fill: C.brandSoft, stroke: C.brandSoft }, { fill: C.okSoft, stroke: C.okSoft }] });
    svg += g.svg;
    // Loop back from "uses a tool" to "picks a step".
    const bw = g.bw;
    const x2 = PAD + 1 * (bw + 40) + bw / 2;
    const x3 = PAD + 2 * (bw + 40) + bw / 2;
    const ly = y + g.height + 50;
    svg += `<path d="M ${x3} ${y + g.height + 4} L ${x3} ${ly} L ${x2} ${ly} L ${x2} ${y + g.height + 10}" stroke="${C.brand}" stroke-width="3" fill="none" marker-end="url(#arrow)"/>`;
    svg += text((x2 + x3) / 2, ly + 34, 'Repeat until the goal is reached', { size: 23, weight: 700, fill: C.brand, anchor: 'middle' });
    y += g.height + 90;
    return { svg, height: y - top };
  }
);

// 2. How an agent acts in your systems ----------------------------------------------
const toolCall = compose(
  {
    kicker: 'How an agent acts',
    title: 'The model asks. Your systems decide.',
    subtitle: 'With function calling, the model only requests a tool. Your application checks permissions and runs it.',
  },
  (top) => {
    const steps = [
      ['Model requests a tool', 'It names the tool and its inputs, for example: look up order 1042.'],
      ['Your app checks', 'Is this tool allowed for this task, this user and this record?'],
      ['Your app runs it', 'In the CRM, order system or calendar, through its API or MCP.'],
      ['Result goes back', 'The model reads the result and decides the next step.'],
      ['Approval if costly', 'Refunds, cancellations and messages sent in your name wait for a person.'],
      ['Every action logged', 'So someone can review what was done and why.'],
    ];
    const cols = 3;
    const gapX = 44;
    const gapY = 64;
    const bh = 250;
    const bw = (IW - gapX * (cols - 1)) / cols;
    let svg = '';
    steps.forEach(([t, s], i) => {
      const row = Math.floor(i / cols);
      const col = i % cols;
      const x = PAD + col * (bw + gapX);
      const y = top + row * (bh + gapY);
      const fill = i === 1 || i === 4 ? { fill: C.brandSoft, stroke: C.brandSoft } : {};
      svg += box(x, y, bw, bh, `${i + 1}. ${t}`, s, { titleSize: 27, subSize: 22, ...fill });
      if (col < cols - 1 && i < steps.length - 1) svg += arrow(x + bw + 5, y + bh / 2, x + bw + gapX - 7, y + bh / 2);
      if (col === cols - 1 && i < steps.length - 1) {
        const nx = PAD + bw / 2;
        svg += path(`M ${x + bw / 2} ${y + bh + 4} L ${x + bw / 2} ${y + bh + gapY / 2} L ${nx} ${y + bh + gapY / 2} L ${nx} ${y + bh + gapY - 6}`);
      }
    });
    const note = textBlock(PAD, top + 2 * bh + gapY + 56, 'Highlighted steps are where you keep control: permissions live in your systems, not in the prompt.', IW, { size: 24, weight: 700, fill: C.brand });
    svg += note.svg;
    return { svg, height: 2 * bh + gapY + 40 + note.height };
  }
);

// 3. Which one does your business need ------------------------------------------------
const decision = compose(
  {
    kicker: 'Choosing',
    title: 'Which one does your business need?',
    subtitle: 'Ask in this order. Start with the least autonomy that does the job.',
  },
  (top) => {
    const items = [
      { q: 'Is the job mainly answering questions?', yes: 'An AI assistant', yesNote: 'Answers from your own content' },
      { q: 'Can you write every step down as rules?', yes: 'A workflow', yesNote: 'With an AI step where needed' },
      { q: 'Could a wrong action cost money or upset a customer?', yes: 'Agent with approval', yesNote: 'A person confirms each action' },
      { q: 'Low-risk, easy to undo and well tested?', yes: 'Agent acting alone', yesNote: 'Logged, with narrow tools' },
    ];
    const rowH = 160;
    const gap = 44;
    return { svg: decisionChain({ x: PAD, y: top, w: IW, items, rowH, gap, qW: 540 }), height: items.length * (rowH + gap) - gap };
  }
);

// Open Graph ---------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'AI Agents vs AI Assistants', 1060, { size: 68, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'What each one does, what it is allowed to touch, and which one a business should start with.', 1000, { size: 30, fill: C.muted });
    // Two contrasting cards.
    const y = 410;
    const cw = 500;
    const a = box(70, y, cw, 170, 'AI assistant', 'Answers and drafts when a person asks.', { titleSize: 30, subSize: 22, fill: C.secondary, stroke: C.secondary });
    const g = box(70 + cw + 60, y, cw, 170, 'AI agent', 'Works toward a goal and acts through tools.', { titleSize: 30, subSize: 22, fill: C.brandSoft, stroke: C.brandSoft });
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      `<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C.muted}"/></marker></defs>` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) +
      `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + sub.svg + a + g +
      arrow(70 + cw + 8, y + 85, 70 + cw + 52, y + 85) +
      `</svg>`
    );
  },
};

const H2 = {
  lanes: 'AI agents vs AI assistants: the short answer',
  tool: 'How each one works',
  decision: 'Which one does your business need?',
};

const page = {
  slug: 'blog/ai-agents-vs-ai-assistants',
  contentDir: 'content/seo-content/blog-ai-agents-vs-ai-assistants-seo',
  images: [
    { file: 'who-decides.webp', heading: H2.lanes, w: W, h: lanes.h, svg: lanes.svg,
      alt: 'AI assistant vs AI agent, who decides the next step: with an assistant, a person asks, the assistant answers or drafts from approved content, and the person decides what happens; with an agent, a goal is set by a person, schedule or event, the agent picks a step, uses a tool where it has permission, repeats until the goal is reached, then finishes, asks a person to approve or hands over.' },
    { file: 'tool-call.webp', heading: H2.tool, w: W, h: toolCall.h, svg: toolCall.svg,
      alt: 'How an AI agent acts in your systems: the model requests a tool with its inputs, your application checks whether it is allowed, your application runs it in the CRM, order system or calendar through its API or MCP, the result goes back to the model, costly actions such as refunds wait for a person to approve, and every action is logged for review.' },
    { file: 'which-one.webp', heading: H2.decision, w: W, h: decision.h, svg: decision.svg,
      alt: 'Which one does your business need: if the job is mainly answering questions, an AI assistant; if every step can be written as rules, a workflow with an AI step; if a wrong action could cost money or upset a customer, an agent with a person approving; if the action is low-risk, easy to undo and well tested, an agent acting alone with logs and narrow tools.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Agents vs AI Assistants, a Clickmasters guide: an assistant answers and drafts when a person asks; an agent works toward a goal and acts through tools.' },
  ],
};

export default page;
