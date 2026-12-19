// scripts/content-images/pages/blog-failed-payment-recovery-automation.mjs
// Diagram for /blog/failed-payment-recovery-automation (content/blog/failed-payment-recovery-automation.ts).
// 1280px canvas for the article column. No statistics, no thresholds, no vendor names, no customer data, no company
// claims. Keep the `height` value in the article file in sync (1920 * h / 1280; generate.mjs prints the files).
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

const WHO = {
  billing: ['Billing', C.paper],
  rules: ['Rules', C.secondary],
  customer: ['Customer', C.brandSoft],
  person: ['Person', C.okSoft],
};

// The workflow, step by step ------------------------------------------------------------------------------------
const workflow = compose(
  {
    kicker: 'Failed payment recovery automation',
    title: 'From failed renewal to confirmed payment.',
    subtitle: 'The billing platform confirms payment. Rules decide. People handle exceptions.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Receive', 'Verify the signature; log the event ID; skip repeats', 'rules'],
      ['Read state', 'Fetch the invoice and subscription from billing', 'billing'],
      ['Classify', 'Map the decline code to an action', 'rules'],
      ['Retry', 'Temporary declines: billing retries on its schedule', 'billing'],
      ['Ask', 'Secure link to update the card or confirm payment', 'customer'],
      ['Access', 'Apply the written grace-period policy', 'rules'],
      ['Escalate', 'High-value and invoice-billed accounts', 'person'],
      ['Confirm', 'Invoice paid and subscription active, in billing', 'billing'],
      ['Close', 'Stop messages, restore access, update the CRM', 'rules'],
    ];
    const rowH = 92;
    const gap = 18;
    const tagW = 160;
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, IW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 40, t, { size: 25, weight: 700 });
      svg += text(PAD + 84, y + 72, d, { size: 20, fill: C.muted });
      svg += rect(PAD + IW - tagW - 20, y + 22, tagW, rowH - 44, { fill, stroke: who === 'billing' ? C.border : 'none', r: 24 });
      svg += text(PAD + IW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 20, weight: 700, anchor: 'middle' });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    y += 40;
    svg += box(PAD, y, IW, 170, 'Not paid until billing says paid.', 'An email reply, a card update or a page visit is not a payment. Messages stop and access returns only on confirmation.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 170;
    y += 24;
    svg += box(PAD, y, IW, 170, 'End of the retry window.', 'If the invoice is still unpaid, the end-of-cycle rule applies: stay past due, mark unpaid, pause or cancel.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Failed Payment Recovery Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Retry what can succeed, ask for what cannot, and restore access only when billing confirms payment.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Retry', C.secondary],
      ['Remind', C.brandSoft],
      ['Confirm', C.okSoft],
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
  'The failed payment recovery automation workflow: receive the billing event and verify its signature; log the event ID to skip duplicates; fetch the current invoice and subscription status from the billing platform; classify the decline with rules; let the billing platform retry temporary declines; send the customer a secure update or authentication link for the rest; apply the written access policy; route high-value or invoice-billed accounts to a person; confirm recovery only when the billing platform reports the invoice as paid; then stop messages, restore access and update the CRM; at the end of the retry window apply the end-of-cycle rule.';

const page = {
  slug: 'blog/failed-payment-recovery-automation',
  contentDir: 'content/seo-content/blog-failed-payment-recovery-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The failed payment recovery automation workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Failed Payment Recovery Automation, a Clickmasters guide: retry, remind, confirm.' },
  ],
};

export default page;
