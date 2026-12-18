// scripts/content-images/pages/blog-ecommerce-returns-automation.mjs
// Diagrams for /blog/ecommerce-returns-automation (content/blog/ecommerce-returns-automation.ts).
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

// 1. The returns lifecycle: main path on the left, the exit paths on the right ----------------------
const flow = compose(
  {
    kicker: 'Ecommerce returns automation',
    title: 'From return request to a closed case, stage by stage.',
    subtitle: 'The main path runs down the left. Each stage has a defined way out on the right.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Request received, order found', 'Customer and order matched on the order number and email', 'Order not found or details conflict', 'Customer asked for details; a person checks'],
      ['Eligibility checked', 'Window, item rules and condition checked against written policy', 'Outside policy or unclear', 'Sent for review; never refused or approved by guess'],
      ['Return authorized', 'Return reference created; label and instructions sent', 'High value or repeat pattern', 'A person approves before the label is sent'],
      ['Parcel tracked and received', 'Carrier scans and the warehouse receipt update the case', 'No scan after the expected date', 'Customer reminded; then a person decides'],
      ['Item inspected', 'Condition and missing parts recorded against each line', 'Wrong item, damage or parts missing', 'Partial refund or rejection goes to a person'],
      ['Resolved and closed', 'Refund, exchange or credit issued once; stock, CRM and customer updated', 'Refund fails or was already issued', 'Stopped and alerted; never retried blindly'],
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
    svg += box(PAD, y, IW, 160, 'Approving a return is not the same as releasing a refund.', 'Rules check policy, AI reads and drafts, people approve exceptions and refunds above your limits.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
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
    const title = textBlock(70, 200, 'Ecommerce Returns Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From return request to refund, exchange or store credit, with people in charge of the money.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Requested', C.secondary],
      ['Received', C.okSoft],
      ['Resolved', C.brandSoft],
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
  'Ecommerce returns workflow in six stages, each with its exit path: the request is matched to the order, or the customer is asked for details; eligibility is checked against written policy, or the case goes to review; the return is authorized and a label sent, unless it is high value or unusual and needs a person to approve; the parcel is tracked and received, with reminders and a person deciding if it never arrives; the item is inspected, and partial refunds or rejections go to a person; the refund, exchange or credit is issued once and every system updated, and a failed or duplicate refund is stopped and alerted.';

const page = {
  slug: 'blog/ecommerce-returns-automation',
  contentDir: 'content/seo-content/blog-ecommerce-returns-automation-seo',
  images: [
    { file: 'returns-workflow.webp', heading: 'The returns workflow from request to resolution', w: W, h: flow.h, svg: flow.svg, alt: FLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Ecommerce Returns Automation, a Clickmasters guide: requested, received, resolved.' },
  ],
};

export default page;
