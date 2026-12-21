// scripts/content-images/pages/blog-sales-proposal-automation.mjs
// Diagram for the sales proposal automation blog post (content/blog/sales-proposal-automation.ts).
// 1280px canvas for the article column. Nine stages from the CRM trigger to the handoff on the left, each tagged with
// who does it. On the right, what comes from systems of record and what stops the proposal for a person.
// No statistics, vendor or company claims. Keep the `height` in the article file in sync (1920 * h / 1280).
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
  crm: ['CRM or rep', C.paper],
  integration: ['Integration', C.paper],
  ai: ['AI drafts', C.brandSoft],
  rules: ['Rules', C.paper],
  person: ['Person', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Sales proposal automation',
    title: 'From CRM opportunity to signed proposal',
    subtitle: 'Systems fill the facts, AI drafts the narrative, people approve the exceptions.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['CRM trigger', 'Proposal stage or a rep request', 'crm'],
      ['Collect and validate', 'Missing data becomes a task', 'integration'],
      ['Draft', 'Fixed fields plus AI narrative, rep reviews', 'ai'],
      ['Pricing validation', 'Price book and approved quote', 'rules'],
      ['Internal approval', 'Rules route, people decide', 'person'],
      ['Generate and deliver', 'Lock, render and send one version', 'integration'],
      ['Track and follow up', 'Status events, reminders with stop rules', 'integration'],
      ['Revisions', 'Each change is a new version', 'person'],
      ['CRM update and handoff', 'Close, then delivery and finance', 'integration'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 88;
    const gap = 16;
    const tagW = 150;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 38, t, { size: 25, weight: 700 });
      svg += text(PAD + 84, y + 69, d, { size: 19, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 21, tagW, rowH - 42, { fill, stroke: fill === C.paper ? C.border : 'none', r: 24 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 18, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    const tH = 56;
    const kTop = rows[0].top + 40;
    const kept = ['Client name and contacts', 'Prices and payment terms', 'Approved scope and clauses', 'Version ID and expiry'];
    svg += text(EX, kTop - 16, 'From systems of record', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    kept.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[4].top + 40;
    const stops = ['Scope not confirmed', 'Price not in price book', 'Item not in the library', 'Changed terms or dates'];
    svg += text(EX, oTop - 16, 'Stops for a person', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    stops.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[4].mid, EX - 6, rows[4].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 200, 'Approve one version. Viewed is not signed.', 'Approvals point to a locked version ID. Any change creates a new version, and reminders stop when the proposal is signed, declined, expired or withdrawn.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 200;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Sales Proposal Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From CRM opportunity to an approved, signed client proposal.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Validate', C.secondary],
      ['Approve', C.brandSoft],
      ['Hand off', C.okSoft],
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
  'Sales proposal workflow in nine stages: a CRM rule or a rep starts the proposal; integration checks required fields and creates a task for the account owner when data is missing; the template fills fixed fields and AI drafts narrative sections from approved content for the rep to review; rules check prices against the price book and the approved quote; rules route exceptions and people approve; integration locks, renders and sends one version; status events update the CRM and reminders follow stop rules; a person handles revisions, each as a new version; and integration closes the opportunity and hands off to delivery and finance. Client name and contacts, prices and payment terms, approved scope and clauses, and the version ID and expiry come from systems of record. Scope not confirmed, a price not in the price book, an item not in the library, and changed terms or dates stop the proposal for a person. Approve one version; viewed is not signed.';

const page = {
  slug: 'blog/sales-proposal-automation',
  contentDir: 'content/seo-content/blog-sales-proposal-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Sales proposal workflow from CRM trigger to handoff', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Sales Proposal Automation, a Clickmasters guide: validate, approve, hand off.' },
  ],
};

export default page;
