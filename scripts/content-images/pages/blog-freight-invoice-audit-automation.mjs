// scripts/content-images/pages/blog-freight-invoice-audit-automation.mjs
// Diagrams for the freight invoice audit post (content/blog/freight-invoice-audit-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: sixteen steps from carrier invoice to payment, each tagged with who or what performs it; on the right,
//    what AI does (never declares a contractual charge invalid) and what people decide.
// 2. example: the hypothetical LTL invoice, expected versus billed by line, and the detention timeline that shows why
//    the detention charge is unsupported (same figures as the article).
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
  person: ['People', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Freight invoice audit',
    title: 'From carrier invoice to approved payment',
    subtitle: 'AI reads. Rules match and calculate. People decide disputed terms. Integrations post only approved results.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Receive the invoice', 'Email, EDI 210, portal, upload', 'integration'],
      ['Identify carrier and invoice', 'Carrier, invoice and PRO numbers', 'rules'],
      ['Extract charge lines', 'Codes, descriptions, amounts', 'ai'],
      ['Match to the shipment', 'PRO, bill of lading, references', 'rules'],
      ['Check for duplicates', 'Received, open or already paid', 'rules'],
      ['Retrieve the agreement', 'Version in effect on the ship date', 'integration'],
      ['Calculate expected charges', 'Rate, discount, minimum, fuel', 'rules'],
      ['Compare line by line', 'Billed versus expected', 'rules'],
      ['Check accessorial evidence', 'Trigger, rule and proof', 'rules'],
      ['Apply tolerances', 'Per line, per invoice, by charge', 'rules'],
      ['Categorize and assign', 'Type, owner, due date', 'ai'],
      ['Approve valid invoices', 'Within authority limits', 'person'],
      ['Hold or route disputes', 'Per policy and carrier terms', 'person'],
      ['Post to the ERP', 'Once, with the audit result', 'integration'],
      ['Track disputes and credits', 'Credit, correction or upheld', 'integration'],
      ['Retain the audit record', 'Invoice, evidence, decisions', 'integration'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 80;
    const gap = 12;
    const tagW = 190;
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
    const kTop = rows[1].top + 40;
    const ai = ['Reads varied invoice formats', 'Maps charge descriptions', 'Suggests ambiguous matches', 'Summarizes evidence', 'Drafts dispute letters'];
    svg += text(EX, kTop - 16, 'AI reads and drafts', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    ai.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 16, ky + tH / 2 + 7, k, { size: 17, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[9].top + 10;
    const people = ['Disputed contract terms', 'Exceptional charges', 'Missing evidence', 'Credits and adjustments', 'High-value exceptions'];
    svg += text(EX, oTop - 16, 'People decide', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    people.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 16, oy + tH / 2 + 7, o, { size: 17, weight: 700 });
      oy += tH + 8;
    });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'Every flag traces to a line, a term and a record.', 'The invoice line, the contract term that applies and the shipment evidence. AI never declares a charge invalid on its own.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Hypothetical LTL invoice',
    title: 'Expected versus billed, line by line',
    subtitle: '4,200 lb, class 70, Columbus to Charlotte. All figures are illustrative, not a client result.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const cols = [PAD + 24, PAD + 560, PAD + 790, PAD + IW - 24];
    svg += rect(PAD, y, IW, 56, { fill: C.secondary, stroke: 'none', r: 12 });
    svg += text(cols[0], y + 36, 'Charge', { size: 18, weight: 700 });
    svg += text(cols[1], y + 36, 'Expected', { size: 18, weight: 700 });
    svg += text(cols[2], y + 36, 'Billed', { size: 18, weight: 700 });
    svg += text(cols[3], y + 36, 'Result', { size: 18, weight: 700, anchor: 'end' });
    y += 64;
    const lines = [
      ['Net line-haul (42 cwt × $38.50, less 70%)', '$485.10', '$485.10', 'Pass', C.okSoft],
      ['Fuel surcharge (30.0% of net line-haul)', '$145.53', '$145.53', 'Pass', C.okSoft],
      ['Liftgate (requested on the bill of lading)', '$85.00', '$85.00', 'Pass', C.okSoft],
      ['Detention (6 × 15 min × $25)', '$0.00', '$150.00', 'Unsupported', C.brandSoft],
      ['Total', '$715.63', '$865.63', '+$150.00', C.brandSoft],
    ];
    const lh = 64;
    lines.forEach(([c, e, b, r, fill], i) => {
      const last = i === lines.length - 1;
      svg += rect(PAD, y, IW, lh, { fill: C.paper, stroke: C.border, r: 12 });
      svg += text(cols[0], y + 40, c, { size: 19, weight: last ? 700 : 400 });
      svg += text(cols[1], y + 40, e, { size: 19, weight: 700 });
      svg += text(cols[2], y + 40, b, { size: 19, weight: 700 });
      svg += rect(cols[3] - 170, y + 14, 170, 36, { fill, stroke: 'none', r: 18 });
      svg += text(cols[3] - 85, y + 38, r, { size: 16, weight: 700, anchor: 'middle' });
      y += lh + 8;
    });
    y += 40;
    svg += text(PAD, y, 'Detention evidence at delivery', { size: 24, weight: 700 });
    y += 40;
    // Timeline 9:30 to 13:00.
    const tx0 = PAD + 20;
    const tx1 = PAD + IW - 20;
    const t0 = 9.5 * 60;
    const t1 = 13 * 60;
    const X = (h, m) => tx0 + ((h * 60 + m - t0) / (t1 - t0)) * (tx1 - tx0);
    const ty = y + 70;
    svg += rect(X(10, 40), ty - 22, X(12, 40) - X(10, 40), 44, { fill: C.secondary, stroke: 'none', r: 10 });
    svg += rect(X(10, 40), ty - 22, X(11, 40) - X(10, 40), 44, { fill: C.okSoft, stroke: 'none', r: 10 });
    svg += `<line x1="${tx0}" y1="${ty}" x2="${tx1}" y2="${ty}" stroke="${C.border}" stroke-width="3"/>`;
    const marks = [
      [10, 0, 'Appointment 10:00', -44, C.brand],
      [10, 40, 'Arrived 10:40 (late)', 64, C.ink],
      [12, 40, 'Departed 12:40', 64, C.ink],
    ];
    marks.forEach(([h, m, label, dy, col]) => {
      const x = X(h, m);
      svg += `<line x1="${x}" y1="${ty - 30}" x2="${x}" y2="${ty + 30}" stroke="${col}" stroke-width="4"/>`;
      svg += text(x, ty + dy, label, { size: 17, weight: 700, anchor: 'middle', fill: col });
    });
    svg += text(X(11, 10), ty + 7, '60 min free', { size: 15, weight: 700, anchor: 'middle' });
    svg += text(X(12, 10), ty + 7, '60 min', { size: 15, weight: 700, anchor: 'middle' });
    y = ty + 110;
    const notes = [
      ['Agreement rule', 'Detention only for on-time arrivals; 60 minutes free; $25 per complete 15 minutes.'],
      ['Result', 'Arrival was late, so no detention is due. Even from arrival, 60 minutes would be $100, not $150.'],
      ['If on time', 'Arrive 9:55, leave 12:40: 160 minutes from 10:00, less 60 free, is 6 periods, and $150 would be valid.'],
    ];
    notes.forEach(([t, d]) => {
      svg += text(PAD, y, t, { size: 18, weight: 700, fill: C.muted });
      const b = textBlock(PAD + 220, y, d, IW - 220, { size: 19 });
      svg += b.svg;
      y += Math.max(b.height, 24) + 22;
    });
    y += 20;
    svg += box(PAD, y, IW, 170, 'The evidence decides, not the amount.', 'Before a charge is called an overcharge, retrieve the rule that allows it and the record that shows whether it was triggered.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Freight Invoice Audit Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Match each carrier bill to the shipment, recalculate the rate, check every accessorial before payment.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Match', C.secondary],
      ['Recalculate', C.brandSoft],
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
  'Freight invoice audit workflow in sixteen steps: carrier invoices arrive by email, EDI, portal upload or connected system; the carrier and invoice reference are identified; invoice fields and charge lines are extracted; the invoice is matched to the shipment; duplicate checks run; the carrier agreement or tariff in effect on the ship date is retrieved; expected charges are calculated; billed and expected charges are compared line by line; accessorials are checked against service records and authorization; tolerance rules decide whether the invoice can pass automatically; discrepancies are categorized and assigned; valid invoices move to approval; disputed invoices are held or routed by policy; approved invoices sync to the ERP; dispute outcomes and recoveries are tracked; and the audit record is retained. AI reads, classifies and drafts but never declares a contractual charge invalid. People decide disputed contract terms, credits and high-value exceptions.';

const EXAMPLE_ALT =
  'Hypothetical LTL freight invoice audit, 4,200 pounds class 70 from Columbus to Charlotte: net line-haul expected and billed $485.10, pass; fuel surcharge at 30 percent expected and billed $145.53, pass; requested liftgate expected and billed $85.00, pass; detention expected $0.00 but billed $150.00, unsupported; total expected $715.63 against $865.63 billed, a difference of $150.00. Detention timeline: appointment at 10:00, the driver arrived late at 10:40 and departed at 12:40. The agreement allows detention only for on-time arrivals, after 60 free minutes, at $25 per complete 15 minutes, so no detention is due. Had the driver arrived at 9:55, 160 minutes from the appointment less 60 free minutes would make $150 valid.';

const page = {
  slug: 'blog/freight-invoice-audit-automation',
  contentDir: 'content/seo-content/blog-freight-invoice-audit-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Freight invoice audit workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'example.webp', heading: 'Hypothetical LTL invoice: expected versus billed', w: W, h: example.h, svg: example.svg, alt: EXAMPLE_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Freight Invoice Audit Automation, a Clickmasters guide: match, recalculate, verify.' },
  ],
};

export default page;
