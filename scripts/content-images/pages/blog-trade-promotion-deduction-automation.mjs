// scripts/content-images/pages/blog-trade-promotion-deduction-automation.mjs
// Diagrams for the trade promotion deduction post (content/blog/trade-promotion-deduction-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: eleven validation steps from retailer claim to accounting disposition, each tagged with who or what
//    performs it; on the right, what AI does (never approves or disputes alone) and what people decide.
// 2. example: the hypothetical Harbor Grocers deductions against promotions HG-0412 and HG-0415, claimed versus valid,
//    the outcome of each, and the funding cap consumed (same figures as the article).
// No statistics, retailer, vendor or company claims. Keep the `height` values in the article file in sync (1920 * h / 1280).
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
  ocr: ['OCR and AI', C.secondary],
  rules: ['Rules', C.paper],
  integration: ['Integration', C.paper],
  workflow: ['Workflow', C.paper],
  person: ['People', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Trade promotion deductions',
    title: 'From retailer claim to accounting disposition',
    subtitle: 'AI reads and suggests. Rules check the approved promotion. People approve, dispute and post.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Capture the deduction', 'Remittance, EDI 812 or 820, portal, email', 'integration'],
      ['Extract claim details', 'Reference, amount, reason, invoice, SKU', 'ocr'],
      ['Normalize the reason code', 'Retailer code to your deduction type', 'ai'],
      ['Match invoice and promotion', 'Open invoice, approved promotion ID', 'rules'],
      ['Check eligibility', 'Customer, ship-to, SKU, governing date', 'rules'],
      ['Check rate and funding cap', 'Agreed rate, quantity, spend to date', 'rules'],
      ['Check performance evidence', 'Shipments, scans, proof of display', 'rules'],
      ['Find duplicates and anomalies', 'Same claim, same units, double dip', 'rules'],
      ['Route by result and confidence', 'Auto-match queue or analyst review', 'workflow'],
      ['Approve, dispute, post', 'Within authority, with disposition', 'person'],
      ['Keep the audit trail', 'Evidence, decisions, outcomes, reports', 'workflow'],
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
    const kTop = rows[1].top + 20;
    const ai = ['Reads remittances and backup', 'Maps reason codes', 'Suggests promotion matches', 'Summarizes evidence'];
    svg += text(EX, kTop - 16, 'AI reads and suggests', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    ai.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 16, ky + tH / 2 + 7, k, { size: 17, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[6].top + 20;
    const people = ['Ambiguous promotion terms', 'Disputes and write-offs', 'Credits above your limit', 'Missing or weak proof'];
    svg += text(EX, oTop - 16, 'People decide', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    people.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 16, oy + tH / 2 + 7, o, { size: 17, weight: 700 });
      oy += tH + 8;
    });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'Every decision traces to a term and a record.', 'The deduction, the approved promotion term it was checked against and the shipment or performance evidence. AI never approves or disputes on its own.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Hypothetical deductions',
    title: 'Five retailer claims checked against two promotions',
    subtitle: 'Northfield Snacks and Harbor Grocers are fictional. All figures are illustrative, not a client result.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    // Promotion terms.
    const terms = [
      ['HG-0412 billback', '$0.60 per unit on SKUs 10011 and 10012, shipments April 1 to 30, funding cap $18,000.'],
      ['HG-0415 display', '$2,500 for an end-cap in 40 stores, paid only with proof of performance.'],
    ];
    terms.forEach(([t, d]) => {
      svg += text(PAD, y + 22, t, { size: 18, weight: 700, fill: C.muted });
      const b = textBlock(PAD + 220, y + 22, d, IW - 220, { size: 19 });
      svg += b.svg;
      y += Math.max(b.height, 24) + 18;
    });
    y += 16;
    const cols = [PAD + 24, PAD + 520, PAD + 700, PAD + IW - 24];
    svg += rect(PAD, y, IW, 56, { fill: C.secondary, stroke: 'none', r: 12 });
    svg += text(cols[0], y + 36, 'Deduction', { size: 18, weight: 700 });
    svg += text(cols[1], y + 36, 'Claimed', { size: 18, weight: 700 });
    svg += text(cols[2], y + 36, 'Valid', { size: 18, weight: 700 });
    svg += text(cols[3], y + 36, 'Outcome', { size: 18, weight: 700, anchor: 'end' });
    y += 64;
    const lines = [
      ['D1 7781: 10,000 units × $0.60', '$6,000', '$6,000', 'Accept', C.okSoft],
      ['D2 7795: 8,000 units × $0.75', '$6,000', '$4,800', 'Split', C.secondary],
      ['D3 7802: wrong SKU, May ship', '$1,800', '$0', 'Dispute', C.brandSoft],
      ['D4 7811: repeats D1', '$6,000', '$0', 'Dispute', C.brandSoft],
      ['D5 7820: display, no proof', '$2,500', 'Pending', 'Hold', C.secondary],
      ['Total deducted', '$22,300', '$10,800', '$9,000 disputed', C.brandSoft],
    ];
    const lh = 64;
    lines.forEach(([c, e, b, r, fill], i) => {
      const last = i === lines.length - 1;
      svg += rect(PAD, y, IW, lh, { fill: C.paper, stroke: C.border, r: 12 });
      svg += text(cols[0], y + 40, c, { size: 19, weight: last ? 700 : 400 });
      svg += text(cols[1], y + 40, e, { size: 19, weight: 700 });
      svg += text(cols[2], y + 40, b, { size: 19, weight: 700 });
      const pw = last ? 200 : 140;
      svg += rect(cols[3] - pw, y + 14, pw, 36, { fill, stroke: 'none', r: 18 });
      svg += text(cols[3] - pw / 2, y + 38, r, { size: 16, weight: 700, anchor: 'middle' });
      y += lh + 8;
    });
    y += 40;
    svg += text(PAD, y, 'HG-0412 funding cap after validation', { size: 24, weight: 700 });
    y += 30;
    const bx = PAD;
    const bw = IW;
    const bh = 56;
    const used = (10800 / 18000) * bw;
    svg += rect(bx, y, bw, bh, { fill: C.secondary, stroke: C.border, r: 12 });
    svg += rect(bx, y, used, bh, { fill: C.okSoft, stroke: 'none', r: 12 });
    svg += text(bx + 20, y + 36, 'Accepted $10,800', { size: 18, weight: 700 });
    svg += text(bx + bw - 20, y + 36, 'Remaining $7,200', { size: 18, weight: 700, anchor: 'end' });
    y += bh + 14;
    svg += text(PAD, y + 20, 'Had every billback claim been accepted, $19,800 would have exceeded the $18,000 cap.', { size: 18, fill: C.muted });
    y += 60;
    svg += box(PAD, y, IW, 170, 'Check the approved terms, not the claimed amount.', 'Each claim is recalculated from the promotion record: eligible SKUs, governing date, agreed rate, cap and proof. Only the difference is disputed.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Trade Promotion Deduction Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Validate every retailer claim against the approved promotion before it is accepted or disputed.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Match', C.secondary],
      ['Validate', C.brandSoft],
      ['Decide', C.okSoft],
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
  'Trade promotion deduction validation workflow in eleven steps: the deduction is captured from a remittance, EDI 812 or 820, retailer portal or email; claim details such as reference, amount, reason code, invoice and SKU are extracted; the retailer reason code is normalized to an internal deduction type; the deduction is matched to the open invoice and the approved promotion; customer, ship-to, SKU and governing date eligibility are checked; the claimed rate and quantity are recalculated and checked against the funding cap and spend to date; shipment, scan or proof-of-performance evidence is checked; duplicate and double-dip claims are flagged; the result is routed by rule outcome and confidence to an auto-match queue or analyst review; people approve, dispute or write off within their authority and the accounting disposition is posted; and the evidence, decisions and outcomes are kept for audit and reporting. AI reads, maps reason codes, suggests matches and summarizes evidence but never approves or disputes on its own.';

const EXAMPLE_ALT =
  'Hypothetical deductions from the fictional retailer Harbor Grocers against the fictional brand Northfield Snacks. Promotion HG-0412 is a $0.60 per unit billback on SKUs 10011 and 10012 for shipments April 1 to 30 with an $18,000 funding cap; promotion HG-0415 is a $2,500 display allowance paid only with proof of performance. D1, 10,000 units at $0.60, claimed and valid $6,000, accepted. D2, 8,000 units at $0.75, claimed $6,000, valid $4,800, $1,200 disputed. D3, $1,800 for an ineligible SKU and units shipped in May, valid $0, disputed. D4 repeats D1, $6,000, disputed as a duplicate. D5, $2,500 display allowance with no proof, held pending proof. Total deducted $22,300: $10,800 accepted, $9,000 disputed and $2,500 pending. The funding cap shows $10,800 used and $7,200 remaining; accepting every billback claim would have reached $19,800, above the cap.';

const page = {
  slug: 'blog/trade-promotion-deduction-automation',
  contentDir: 'content/seo-content/blog-trade-promotion-deduction-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Trade promotion deduction validation workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'example.webp', heading: 'Hypothetical deductions checked against approved promotions', w: W, h: example.h, svg: example.svg, alt: EXAMPLE_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Trade Promotion Deduction Automation, a Clickmasters guide: match, validate, decide.' },
  ],
};

export default page;
