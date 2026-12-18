// scripts/content-images/pages/blog-b2b-lead-routing.mjs
// Diagrams for /blog/b2b-lead-routing (content/blog/b2b-lead-routing.ts).
// 1280px canvas for the article column. No statistics, no thresholds, no platform or vendor names, no customer data, no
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

// 1. The lead routing decision flow: main path on the left, the exit paths on the right ---------------------------
const flow = compose(
  {
    kicker: 'B2B lead routing',
    title: 'From new lead to an accountable owner, stage by stage.',
    subtitle: 'The main path runs down the left. Each stage has a defined way out on the right.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Lead received and validated', 'Required fields, spam and duplicate checks', 'Invalid, spam or a duplicate', 'Held for review, or merged into the existing record'],
      ['Existing account checked', 'Company matched; account owner and open deals found', 'Account already has an owner', 'Routed to that owner; the general pool is skipped'],
      ['Qualification gate applied', 'Decides whether the lead is ready for sales', 'Not ready for sales yet', 'Nurture, or a manual review queue'],
      ['Team chosen', 'Segment, size, territory and skill rules in a set order', 'No rule matches', 'Fallback queue with a named owner'],
      ['Eligible rep picked', 'Availability and capacity checked; then rotation', 'Nobody available or at capacity', 'Fallback queue; the queue owner is alerted'],
      ['Owner notified; SLA starts', 'Task created, clock started, decision logged', 'No meaningful response in time', 'Reminder, then escalation or reassignment'],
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
    svg += box(PAD, y, IW, 160, 'Done means accepted and followed up, not just assigned.', 'Every decision is logged with the rule, the reason, the previous owner and the time.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'B2B Lead Routing', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Rule order, rep availability and capacity, response SLAs and fallback queues, from intake to follow-up.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Route', C.secondary],
      ['Assign', C.okSoft],
      ['Follow up', C.brandSoft],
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
  'B2B lead routing decision flow in six stages, each with an exit path: the lead is received and validated, or held for review or merged when it is invalid, spam or a duplicate; the existing account is checked, and a lead from an owned account goes straight to that owner; the qualification gate sends leads not ready for sales to nurture or review; segment, size, territory and skill rules choose the team, and a lead that matches no rule goes to a fallback queue with a named owner; availability and capacity decide the eligible rep before rotation, and if nobody is available the lead goes to the fallback queue and its owner is alerted; the owner is notified, a task is created, the SLA clock starts and the decision is logged, and a missed response triggers a reminder, then escalation or reassignment.';

const page = {
  slug: 'blog/b2b-lead-routing',
  contentDir: 'content/seo-content/blog-b2b-lead-routing-automation-seo',
  images: [
    { file: 'lead-routing-flow.webp', heading: 'Lead routing rules: order, precedence and tie-breaks', w: W, h: flow.h, svg: flow.svg, alt: FLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'B2B Lead Routing, a Clickmasters guide: route, assign, follow up.' },
  ],
};

export default page;
