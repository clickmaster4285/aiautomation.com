// scripts/content-images/pages/blog-customer-remittance-advice-automation.mjs
// Diagrams for the remittance advice post (content/blog/customer-remittance-advice-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: eleven stages from capture to reporting, each tagged with who performs it, plus the status ladder and
//    the rule that remittance advice is not proof of payment.
// 2. example: the fictional Lakeshore Supply / Brightmart remittance (same facts as the article table).
// No statistics, vendor or company facts. Keep the `height` values in the article file in sync (1920-wide derivative).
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
  auto: ['Automation', C.paper],
  ai: ['Document AI', C.secondary],
  rules: ['Rules', C.paper],
  person: ['AR specialist', C.okSoft],
  bank: ['Bank match', C.brandSoft],
};

const workflow = compose(
  {
    kicker: 'Remittance advice automation',
    title: 'From payment details to validated allocations',
    subtitle: 'Automation captures, extracts, checks and routes. People resolve ambiguous payers, references and deductions.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Capture every advice', 'Email, portal, EDI 820, PDF, spreadsheet', 'auto'],
      ['Identify customer and payer', 'They are not always the same entity', 'rules'],
      ['Extract payment and lines', 'Field confidence and source location', 'ai'],
      ['Normalize invoice references', 'Prefixes, zeros, truncation, PO numbers', 'rules'],
      ['Interpret allocations', 'Lines must total the stated payment', 'rules'],
      ['Detect deductions', 'A short pay is a claim, not a credit', 'person'],
      ['Validate against AR', 'Open items, credits, prior applications', 'rules'],
      ['Score and route exceptions', 'Thresholds tested on your history', 'auto'],
      ['Hand off to cash application', 'Only once funds are in the bank', 'bank'],
      ['Track exceptions', 'Owner, due date, resolution history', 'person'],
      ['Report and improve', 'Straight-through rate, corrections, aging', 'auto'],
    ];
    const MW = 790;
    const rowH = 92;
    const gap = 22;
    const tagW = 200;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 44, y + rowH / 2, i + 1, { r: 24 });
      svg += text(PAD + 90, y + 38, t, { size: 24, weight: 700 });
      svg += text(PAD + 90, y + 68, d, { size: 17, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 24, tagW, rowH - 48, { fill, stroke: fill === C.paper ? C.border : 'none', r: 22 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 6, label, { size: 16, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2, bottom: y + rowH });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 44, y + 2, PAD + 44, y + gap - 2);
        y += gap;
      }
    });
    const LX = PAD + MW + 36;
    const NX = LX + 46;
    const NW = PAD + IW - NX;
    const note = (yTop, fill, title, body) => {
      const t = textBlock(NX + 14, yTop + 32, title, NW - 28, { size: 18, weight: 700 });
      const b = textBlock(NX + 14, yTop + 32 + t.height + 6, body, NW - 28, { size: 15, fill: C.muted });
      const h = 32 + t.height + 6 + b.height + 14;
      return rect(NX, yTop, NW, h, { fill, stroke: 'none', r: 14 }) + t.svg + b.svg;
    };
    svg += path(`M ${PAD + MW} ${rows[1].mid} H ${NX - 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[1].top - 8, C.brandSoft, 'Ambiguous payer?', 'A person picks the account');
    svg += path(`M ${PAD + MW} ${rows[3].mid} H ${NX - 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[3].top - 8, C.brandSoft, 'Two invoices fit?', 'Never allocate silently; show both');
    svg += path(`M ${PAD + MW} ${rows[5].mid} H ${NX - 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[5].top - 8, C.brandSoft, 'Unsupported deduction?', 'Investigate; no automatic credit');
    svg += path(`M ${PAD + MW} ${rows[8].mid} H ${NX - 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[8].top - 8, C.brandSoft, 'No payment yet?', 'Stage the allocation; do not apply');
    y += 40;
    svg += text(PAD, y + 24, 'Status ladder for every remittance advice', { size: 21, weight: 700 });
    y += 44;
    const ladder = [
      ['Received', 'auto'], ['Identified', 'auto'], ['Extracted', 'auto'],
      ['Validated', 'auto'], ['Approved', 'person'], ['Handed off', 'bank'],
    ];
    const lgap = 10;
    const lw = (IW - lgap * 2) / 3;
    ladder.forEach(([t, who], i) => {
      const fill = who === 'person' ? C.okSoft : who === 'bank' ? C.brandSoft : C.paper;
      const x = PAD + (i % 3) * (lw + lgap);
      const yy = y + Math.floor(i / 3) * 70;
      svg += rect(x, yy, lw, 56, { fill, stroke: fill === C.paper ? C.border : 'none', r: 12 });
      svg += text(x + lw / 2, yy + 35, `${i + 1}. ${t}`, { size: 18, weight: 700, anchor: 'middle' });
    });
    y += 140 + 20;
    svg += box(PAD, y, IW, 160, 'Remittance advice is not proof of payment.', 'It says how the customer wants a payment allocated. The bank record shows the money arrived.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Illustrative example',
    title: 'Lakeshore Supply: one complex remittance',
    subtitle: 'Lakeshore Supply and Brightmart are fictional. Figures are for illustration.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const items = [
      ['Capture', 'PDF advice by email from Brightmart Shared Services: $42,725.50, five lines. Original stored; no duplicate.'],
      ['Identify', 'Payer: Brightmart Shared Services. Customer account: Brightmart Stores.'],
      ['Extract', 'All lines extracted with page locations. One reference, "10424", is incomplete.'],
      ['Match', 'Two invoices match exactly; CM-2291 is a valid open credit. Lines total the stated payment.'],
      ['Flag', '"10424" fits two open invoices of $7,200.00. INV-104252 is short $1,080.00, code SHT.'],
      ['Review', 'PO number on the line identifies INV-104240. SHT mapped to short shipment and sent to deductions with the proof of delivery.'],
      ['Wait for funds', '$42,725.50 appears in the next day’s bank feed with the same reference.'],
      ['Hand off', 'Approved allocation sent with an idempotency key. $1,080.00 stays open as a deduction item.'],
    ];
    const kw = 220;
    items.forEach(([k, v], i) => {
      const lines = textBlock(PAD + kw + 40, 0, v, IW - kw - 64, { size: 18 });
      const h = Math.max(78, lines.height + 40);
      const fill = ['Review', 'Hand off'].includes(k) ? C.okSoft : ['Flag', 'Wait for funds'].includes(k) ? C.brandSoft : C.paper;
      svg += rect(PAD, y, IW, h, { fill, stroke: fill === C.paper ? C.border : 'none', r: 14 });
      svg += numCircle(PAD + 36, y + h / 2, i + 1, { r: 20 });
      svg += text(PAD + 70, y + h / 2 + 7, k, { size: 19, weight: 700 });
      svg += textBlock(PAD + kw + 40, y + (h - lines.height) / 2 + 20, v, IW - kw - 64, { size: 18 }).svg;
      y += h + 14;
    });
    y += 16;
    svg += box(PAD, y, IW, 160, 'No guesses, no early posting.', 'The uncertain reference and the deduction waited for a person; nothing was applied before the money arrived.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Customer Remittance Advice Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From payment details to validated invoice allocations.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Capture', C.secondary],
      ['Validate', C.brandSoft],
      ['Hand off', C.okSoft],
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
  'Remittance advice workflow in eleven stages from capture to reporting. 1. Capture advice from email, portals, EDI 820, PDF and spreadsheets, keeping the original file. 2. Identify the customer and the payer; ambiguous payers go to a person. 3. Extract payment and line details with document AI, recording where each field came from. 4. Normalize invoice references; never allocate silently when several invoices are plausible. 5. Interpret allocations: multi-invoice, partial, credit memo and short-pay lines. 6. Detect deductions and route unsupported ones for investigation. 7. Validate against open AR, credit memos and existing applications. 8. Score confidence and route exceptions to reviewers. 9. Hand validated allocation data to cash application once the payment is matched to the bank. 10. Track exceptions to resolution. 11. Report on volume, straight-through rate and corrections. The status ladder runs received, identified, extracted, validated, approved and handed off.';

const EXAMPLE_ALT =
  'Illustrative remittance for a fictional distributor and its retail customer. Lakeshore Supply receives a PDF remittance advice by email from Brightmart Shared Services for a payment of 42,725.50 dollars covering five lines. The workflow stores the original file and identifies the payer as the shared-services company and the customer account as Brightmart Stores. Extraction finds two exact invoice matches, a valid credit memo, an incomplete reference that could match two open invoices of 7,200 dollars, and a short pay of 1,080 dollars with the code SHT. The lines total the stated payment. The two exact matches and the credit memo are validated; the incomplete reference and the deduction go to an AR specialist. The specialist matches the reference to INV-104240 using the PO number printed on the line and sends the deduction to the deductions team with the proof of delivery. When the payment appears in the bank feed, the approved allocation is handed to cash application, with the original PDF linked to every line.';

const page = {
  slug: 'blog/customer-remittance-advice-automation',
  contentDir: 'content/seo-content/blog-customer-remittance-advice-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The complete automated remittance advice workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'example.webp', heading: 'Illustrative example: processing a complex customer remittance', w: W, h: example.h, svg: example.svg, alt: EXAMPLE_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Customer Remittance Advice Automation, a Clickmasters guide: capture, validate, hand off.' },
  ],
};

export default page;
