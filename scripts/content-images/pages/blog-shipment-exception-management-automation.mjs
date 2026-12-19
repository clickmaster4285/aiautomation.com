// scripts/content-images/pages/blog-shipment-exception-management-automation.mjs
// Diagram for /blog/shipment-exception-management-automation (content/blog/shipment-exception-management-automation.ts).
// 1280px canvas for the article column. Fourteen steps from a carrier tracking event to a verified, closed case on the left,
// each tagged with who does it (rules, AI with rules, a person, or the workflow). Exception types branch to the right into
// one queue that returns to the "take a permitted action" step. No statistics, carrier codes, vendor or company claims.
// Keep the `height` in the article file in sync (1920 * h / 1280).
import { C, frame, box, text, rect, pill, textBlock, numCircle, arrow, path, SERIF } from '../lib.mjs';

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

const WHO = {
  rules: ['Rules', C.paper],
  ai: ['AI + rules', C.secondary],
  person: ['Person', C.okSoft],
  flow: ['Workflow', C.paper],
};

const workflow = compose(
  {
    kicker: 'Shipment exception management automation',
    title: 'From a carrier event to a verified resolution.',
    subtitle: 'Rules detect and route. AI reads and drafts. People approve the actions that cost money.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Receive the carrier event', 'Webhook push or scheduled poll', 'flow'],
      ['Match it to the order', 'Tracking number to order, package, customer', 'rules'],
      ['Normalize the status', 'Internal category; raw event kept', 'rules'],
      ['Detect a real exception', 'Thresholds by carrier and service', 'rules'],
      ['Check for an open case', 'One case per package and problem', 'rules'],
      ['Gather the context', 'Order, history, address, messages', 'flow'],
      ['Find the likely cause', 'Reads carrier text, cites events', 'ai'],
      ['Set severity and deadline', 'From category, value and policy', 'rules'],
      ['Route to an owner', 'Operations, support or warehouse', 'rules'],
      ['Take a permitted action', 'Redelivery, address fix, escalation', 'person'],
      ['Send a verified update', 'Confirmed events, clear next step', 'ai'],
      ['Watch the next events', 'Carrier confirms, or it gets worse', 'rules'],
      ['Escalate if unresolved', 'Deadline missed or no movement', 'rules'],
      ['Close on a verified outcome', 'Delivered, collected or replaced', 'person'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 88;
    const gap = 16;
    const tagW = 136;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 38, t, { size: 25, weight: 700 });
      svg += text(PAD + 84, y + 69, d, { size: 20, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 21, tagW, rowH - 42, { fill, stroke: fill === C.paper ? C.border : 'none', r: 24 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 19, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    // Exceptions: from "Set severity and deadline" (row 8) to a stack of exception types, a queue, then back to "Take a permitted action" (row 10).
    const exTop = rows[4].top;
    const exH = 62;
    const exGap = 10;
    const kinds = ['Failed delivery attempt', 'Address problem', 'Customs hold', 'Damage reported', 'Possibly lost', 'Delivered, not received'];
    svg += text(EX, exTop - 16, 'Exceptions', { size: 22, weight: 700, fill: C.brand });
    let ey = exTop;
    kinds.forEach((k) => {
      svg += rect(EX, ey, EW, exH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 22, ey + exH / 2 + 7, k, { size: 20, weight: 700 });
      ey += exH + exGap;
    });
    const qTop = ey + 8;
    const qH = 92;
    svg += rect(EX, qTop, EW, qH, { fill: C.secondary, stroke: 'none', r: 14 });
    svg += text(EX + 22, qTop + 38, 'Exception queue', { size: 22, weight: 700 });
    svg += text(EX + 22, qTop + 68, 'Owner, evidence, deadline', { size: 18 });
    // Severity (row 8) -> exception stack
    svg += arrow(PAD + MW + 4, rows[7].mid, EX - 6, rows[7].mid, { stroke: C.brand });
    // stack -> queue
    svg += arrow(EX + EW / 2, ey - exGap + 2, EX + EW / 2, qTop - 2, { stroke: C.brand });
    // queue -> Take a permitted action (row 10). One path, one arrowhead (lib path() always adds marker-end).
    const qBottom = qTop + qH;
    const backY = rows[9].mid;
    svg += path(`M ${EX + EW / 2} ${qBottom + 2} L ${EX + EW / 2} ${backY} L ${PAD + MW + 6} ${backY}`, { stroke: C.brand });
    y += 40;
    svg += box(PAD, y, IW, 170, 'Nothing is promised that the carrier has not confirmed.', 'Customers hear confirmed events and agreed next steps. Predicted dates are labeled as estimates. A person approves any refund, replacement or carrier claim.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Shipment Exception Management Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Detect real exceptions, give each one an owner, and tell customers only what the carrier has confirmed.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Detect', C.secondary],
      ['Resolve', C.brandSoft],
      ['Inform', C.okSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 110, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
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

const WORKFLOW_ALT =
  'The shipment exception management automation workflow in fourteen steps: the workflow receives a carrier tracking event by webhook push or scheduled poll; rules match the tracking number to the order, package and customer, normalize the carrier status into an internal category while keeping the raw event, detect a real exception using thresholds for each carrier and service, and check for an open case so each package and problem has one case; the workflow gathers the order, tracking history, address and customer messages; AI with rules reads the carrier text and suggests the likely cause, citing the events; rules set severity and a response deadline and route the case to operations, support or the warehouse; a person takes a permitted action such as a redelivery request, address correction or carrier escalation; AI with rules drafts a customer update from confirmed events; rules watch the next carrier events and escalate if the deadline passes or the package stops moving; a person closes the case on a verified outcome. Exception types (failed delivery attempt, address problem, customs hold, damage reported, possibly lost, delivered but not received) go to an exception queue with an owner, evidence and a deadline, then back to the action step. Nothing is promised that the carrier has not confirmed.';

const page = {
  slug: 'blog/shipment-exception-management-automation',
  contentDir: 'content/seo-content/blog-shipment-exception-management-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The shipment exception management automation workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Shipment Exception Management Automation, a Clickmasters guide: detect, resolve, inform.' },
  ],
};

export default page;
