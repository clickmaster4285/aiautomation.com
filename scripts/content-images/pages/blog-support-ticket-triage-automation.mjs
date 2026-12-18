// scripts/content-images/pages/blog-support-ticket-triage-automation.mjs
// Diagrams for /blog/support-ticket-triage-automation (content/blog/support-ticket-triage-automation.ts).
// 1280px canvas for the article column. No statistics, no weights or thresholds, no vendor names, no customer data, no
// company claims. Keep the `height` value in the article file in sync (1920 * h / 1280; generate.mjs prints the files).
import { C, frame, box, text, rect, pill, textBlock, numCircle, arrow, SERIF } from '../lib.mjs';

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

// Text block centred vertically in a row of height h starting at top.
function midText(x, top, h, str, maxW, opts) {
  const probe = textBlock(x, 0, str, maxW, opts);
  const first = top + (h - probe.height) / 2 + opts.size * 0.95;
  return textBlock(x, first, str, maxW, opts).svg;
}

// 1. The triage flow: main path on the left, the exit paths on the right -------------------
const flow = compose(
  {
    kicker: 'Support ticket triage workflow',
    title: 'From incoming message to the right owner, with every exit path.',
    subtitle: 'The main path runs down the left. Each step has a defined way out on the right.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Ticket received and normalized', 'Email, form, chat or portal mapped to the same fields, with channel and time', 'Key fields missing or unreadable', 'Held in an intake queue that a named person owns'],
      ['Customer matched', 'Requester linked to one customer and account from the system of record', 'No match, or two possible matches', 'Marked unverified; no account data used until a person confirms'],
      ['Request classified', 'Category, product and language suggested from the message', 'Low confidence or two likely categories', 'Sent to the triage queue for a person to classify'],
      ['Priority and SLA applied by rules', 'Impact and urgency set the level; the policy sets the clock', 'Security, fraud or legal signals', 'Escalated straight to the named owner for that risk'],
      ['Routed and assigned', 'Queue chosen by rules, then an available agent with the skill', 'No one available with that skill', 'Fallback queue with an owner and a reassignment rule'],
      ['Decision recorded', 'Category, priority, queue, reason and confidence logged', 'Ticket reassigned or category corrected', 'Correction logged and reviewed in the weekly sample'],
    ];
    const leftW = 560;
    const gap = 30;
    const rightW = IW - leftW - gap;
    const rowH = 132;
    const rowGap = 40;
    const xR = PAD + leftW + gap;
    svg += text(PAD, top + 22, 'MAIN PATH', { size: 19, weight: 700, fill: C.ok });
    svg += text(xR, top + 22, 'WHEN THIS HAPPENS', { size: 19, weight: 700, fill: C.brand });
    let y = top + 44;
    steps.forEach(([title, detail, when, then], i) => {
      svg += rect(PAD, y, leftW, rowH, { fill: C.okSoft, stroke: 'none', r: 14 });
      svg += numCircle(PAD + 40, y + 44, i + 1, { r: 22 });
      svg += text(PAD + 78, y + 52, title, { size: 25, weight: 700 });
      svg += textBlock(PAD + 78, y + 86, detail, leftW - 100, { size: 20, fill: C.muted }).svg;
      svg += `<line x1="${PAD + leftW}" y1="${y + rowH / 2}" x2="${xR}" y2="${y + rowH / 2}" stroke="${C.brand}" stroke-width="3" stroke-dasharray="6 6"/>`;
      svg += rect(xR, y, rightW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += textBlock(xR + 24, y + 42, when, rightW - 48, { size: 21, weight: 700, fill: C.brand }).svg;
      svg += midText(xR + 24, y + 56, rowH - 64, then, rightW - 48, { size: 20, fill: C.ink });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + leftW / 2, y + 4, PAD + leftW / 2, y + rowGap - 6);
        y += rowGap;
      }
    });
    y += 34;
    svg += box(PAD, y, IW, 132, 'Classification is a prediction. Priority, SLA and routing are rules.', 'AI reads the message; documented rules and people make the decisions with consequences.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 132;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Support Ticket Triage Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Classify, prioritize, route and escalate customer requests, with people in charge of the risky ones.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Classify', C.secondary],
      ['Prioritize, route', C.okSoft],
      ['Escalate', C.brandSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 120, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
    });
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) +
      `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + sub.svg + boxes +
      `</svg>`
    );
  },
};

const FLOW_ALT =
  'Support ticket triage workflow: six steps from receiving and normalizing a ticket to recording the triage decision, each with its exit path, such as holding incomplete tickets in an owned intake queue, marking unmatched customers as unverified, sending low-confidence classifications to a person, escalating security or fraud signals to a named owner, using a fallback queue when no skilled agent is available and reviewing corrections each week.';

const page = {
  slug: 'blog/support-ticket-triage-automation',
  contentDir: 'content/seo-content/blog-support-ticket-triage-automation-seo',
  images: [
    { file: 'triage-flow.webp', heading: 'How support ticket triage automation works', w: W, h: flow.h, svg: flow.svg, alt: FLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Support Ticket Triage Automation, a Clickmasters guide: classify, prioritize and route, escalate.' },
  ],
};

export default page;
