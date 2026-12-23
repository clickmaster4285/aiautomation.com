// scripts/content-images/pages/blog-b2b-credit-hold-management-automation.mjs
// Diagrams for the credit hold management post (content/blog/b2b-credit-hold-management-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: fifteen steps from ERP credit block to confirmed fulfillment, each tagged with who or what performs it; on
//    the right, what AI prepares and what authorized people decide. Separates the release request from the release.
// 2. example: three hypothetical blocked orders at a fictional distributor (same figures as the article): trigger, owner,
//    decision and the final status as confirmed by the ERP.
// No statistics, vendor or company claims. Keep the `height` values in the article file in sync (1920 * h / 1280).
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
  ai: ['AI', C.secondary],
  rules: ['Rules', C.paper],
  integration: ['Integration', C.paper],
  workflow: ['Workflow', C.paper],
  person: ['People', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Credit hold management',
    title: 'From blocked sales order to confirmed release',
    subtitle: 'Rules check the policy. AI prepares the evidence. Authorized people decide. The ERP confirms the release.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Detect the blocked order', 'ERP event, hold list or scheduled read', 'integration'],
      ['Capture hold reason and time', 'As the ERP recorded them', 'integration'],
      ['Open one case', 'Linked to the order and customer', 'workflow'],
      ['Retrieve account and order', 'Current values, with read time', 'integration'],
      ['Assemble exposure', 'As your credit policy defines it', 'rules'],
      ['Check payments and disputes', 'Receipts, unapplied cash, open disputes', 'rules'],
      ['Flag missing or stale data', 'Gaps and mismatches between systems', 'rules'],
      ['Classify by hold reason', 'Each reason has its own path', 'ai'],
      ['Route to the credit owner', 'By reason, amount and authority', 'workflow'],
      ['Prepare a decision summary', 'Evidence with sources, no verdict', 'ai'],
      ['Authorized decision', 'Keep, escalate, partial or release', 'person'],
      ['Update the ERP', 'Only after authorization, once', 'integration'],
      ['Verify the hold changed', 'Read the order status back', 'rules'],
      ['Confirm fulfillment queue', 'Order visible to the warehouse', 'integration'],
      ['Keep the audit history', 'Evidence, decision, release record', 'workflow'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 80;
    const gap = 12;
    const tagW = 170;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 34, t, { size: 22, weight: 700 });
      svg += text(PAD + 84, y + 62, d, { size: 17, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 19, tagW, rowH - 38, { fill, stroke: fill === C.paper ? C.border : 'none', r: 22 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 6, label, { size: 16, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    const tH = 56;
    const kTop = rows[2].top + 20;
    const ai = ['Classifies the hold reason', 'Summarizes account history', 'Finds missing information', 'Drafts the decision summary', 'Drafts updates to sales'];
    svg += text(EX, kTop - 16, 'AI prepares', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    ai.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 16, ky + tH / 2 + 7, k, { size: 17, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[9].top + 10;
    const people = ['Release over the limit', 'Keep or escalate the hold', 'Partial release', 'Limit or terms changes', 'Policy exceptions'];
    svg += text(EX, oTop - 16, 'Authorized people decide', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    people.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 16, oy + tH / 2 + 7, o, { size: 17, weight: 700 });
      oy += tH + 8;
    });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'An approved release request is not a released order.', 'The order counts as released only when the ERP shows the hold removed and the order back in the fulfillment queue.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Hypothetical blocked orders',
    title: 'Three holds, three different paths',
    subtitle: 'Bayline Industrial Supply and its customers are fictional. Figures are illustrative, not a client result.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const cases = [
      {
        name: 'Crestview Builders · SO-88120 · $14,500',
        rows: [
          ['Trigger', 'Exposure $156,500 against a $150,000 limit'],
          ['Evidence', '$40,000 received today with remittance; not yet posted'],
          ['Owner', 'Credit analyst, with cash application'],
          ['Decision', 'Post the payment first, then let the ERP re-check'],
          ['Final', 'Re-check passes; ERP shows released; in pick queue'],
        ],
        tag: ['Released', C.okSoft],
      },
      {
        name: 'Harlow Mechanical · SO-88134 · $27,500',
        rows: [
          ['Trigger', 'Exposure $97,500 against an $80,000 limit'],
          ['Evidence', 'Nothing overdue, no disputes, steady payment history'],
          ['Owner', 'Credit manager (over-limit up to $25,000 in policy)'],
          ['Decision', 'One-time release approved, reason recorded'],
          ['Final', 'Release confirmed by ERP read-back; in pick queue'],
        ],
        tag: ['Released', C.okSoft],
      },
      {
        name: 'Pinecrest Hospitality · SO-88141 · $6,200',
        rows: [
          ['Trigger', '$18,400 more than 60 days past due'],
          ['Evidence', 'No dispute, no payment, promised date missed'],
          ['Owner', 'Credit manager, with collections'],
          ['Decision', 'Keep the hold; customer told what releases it'],
          ['Final', 'Remains on hold, review date set'],
        ],
        tag: ['On hold', C.brandSoft],
      },
    ];
    cases.forEach((c) => {
      const h = 64 + c.rows.length * 40 + 20;
      svg += rect(PAD, y, IW, h, { fill: C.paper, stroke: C.border, r: 14 });
      svg += text(PAD + 24, y + 42, c.name, { size: 21, weight: 700 });
      const [label, fill] = c.tag;
      svg += rect(PAD + IW - 24 - 150, y + 18, 150, 38, { fill, stroke: 'none', r: 19 });
      svg += text(PAD + IW - 24 - 75, y + 43, label, { size: 16, weight: 700, anchor: 'middle' });
      let ry = y + 64;
      c.rows.forEach(([k, v]) => {
        svg += text(PAD + 24, ry + 26, k, { size: 17, weight: 700, fill: C.muted });
        svg += text(PAD + 150, ry + 26, v, { size: 18 });
        ry += 40;
      });
      y += h + 20;
    });
    y += 20;
    svg += box(PAD, y, IW, 170, 'The hold reason decides the path.', 'A posting delay, an over-limit order and a genuine overdue balance need different evidence, different owners and different outcomes.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'B2B Credit Hold Management Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From blocked sales order to an authorized, verified release back into fulfillment.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Investigate', C.secondary],
      ['Decide', C.brandSoft],
      ['Verify', C.okSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 100, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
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
  'Credit hold management workflow in fifteen steps: the blocked sales order is detected; the ERP hold reason and timestamp are captured; one case is opened for the order and customer; current account and order data are retrieved with their read time; exposure is assembled as the credit policy defines it; payments, unapplied cash and disputes are checked; missing or stale data is flagged; the case is classified by hold reason and routed to the credit owner; a decision summary with sources is prepared; an authorized person decides to keep, escalate, partly release or release; the ERP is updated only after authorization; the order status is read back to verify the hold changed; the order is confirmed in the fulfillment queue; and the audit history is kept. AI classifies, summarizes and drafts. Authorized people decide releases over the limit, partial releases, keeping or escalating holds, limit changes and policy exceptions. An approved release request is not a released order until the ERP confirms it.';

const EXAMPLE_ALT =
  'Three hypothetical blocked orders at the fictional distributor Bayline Industrial Supply. Crestview Builders, order SO-88120 for $14,500: exposure of $156,500 against a $150,000 limit, but $40,000 was received today with remittance and not yet posted; the payment is posted first and the ERP re-check releases the order, confirmed in the pick queue. Harlow Mechanical, order SO-88134 for $27,500: exposure of $97,500 against an $80,000 limit with nothing overdue and no disputes; the credit manager, whose policy authority covers over-limit amounts up to $25,000, approves a one-time release and the ERP read-back confirms it. Pinecrest Hospitality, order SO-88141 for $6,200: $18,400 more than 60 days past due with no dispute and a missed promised payment; the hold is kept, the customer is told what will release it and a review date is set.';

const page = {
  slug: 'blog/b2b-credit-hold-management-automation',
  contentDir: 'content/seo-content/blog-b2b-credit-hold-management-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Credit hold management workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'example.webp', heading: 'Three hypothetical blocked orders', w: W, h: example.h, svg: example.svg, alt: EXAMPLE_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'B2B Credit Hold Management Automation, a Clickmasters guide: investigate, decide, verify.' },
  ],
};

export default page;
