// scripts/content-images/pages/blog-freight-claims-management-automation.mjs
// Diagrams for the freight claims management post (content/blog/freight-claims-management-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: nine stages from incident capture to reporting, each tagged with who performs it, plus the claim status
//    ladder and the 49 CFR 370.3(c) rule that a delivery-receipt notation is not a claim.
// 2. example: the fictional Northfield Supply claim (same facts as the article table).
// No statistics, vendor or company claims. Keep the `height` values in the article file in sync (master height / 2).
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
  ai: ['AI extracts', C.secondary],
  rules: ['Rules', C.paper],
  person: ['Claims owner', C.okSoft],
  finance: ['Finance', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Freight claims management',
    title: 'From damage report to carrier recovery',
    subtitle: 'Automation captures, matches, checks and tracks. People authorize, accept and write off.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Detect and capture', 'Receiving, POD, customers, TMS, carrier', 'auto'],
      ['Match to shipment', 'PRO, BOL, PO, carrier, delivery date', 'rules'],
      ['Collect and validate evidence', 'Fields extracted; counts and dates checked', 'ai'],
      ['Check carrier rules and dates', 'Reviewed profile; deadline per case', 'rules'],
      ['Calculate and draft', 'Invoice value, quantity, limits', 'auto'],
      ['Review and authorize', 'Evidence, amount, exceptions', 'person'],
      ['Submit and track', 'Portal, API, email or EDI', 'auto'],
      ['Settle and reconcile', 'Full, partial or declined', 'finance'],
      ['Report', 'Carrier, lane, damage type', 'auto'],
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
    // Unclear match: to a person.
    svg += path(`M ${PAD + MW} ${rows[1].mid} H ${NX - 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[1].top - 8, C.brandSoft, 'Unclear match?', 'A person confirms; never merged silently');
    // Missing evidence: review task.
    svg += path(`M ${PAD + MW} ${rows[2].mid} H ${NX - 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[2].top + 16, C.brandSoft, 'Missing evidence?', 'Review task with the exact gap');
    // Partial or declined: person decides.
    svg += path(`M ${PAD + MW} ${rows[7].mid} H ${NX - 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[7].top - 6, C.brandSoft, 'Offer or decline?', 'A person accepts, counters or appeals');
    y += 40;
    // Status ladder.
    svg += text(PAD, y + 24, 'Status ladder for every claim', { size: 21, weight: 700 });
    y += 44;
    const ladder = [
      ['Reported', 'auto'], ['Matched', 'auto'], ['Evidence complete', 'auto'], ['Approved', 'person'],
      ['Filed', 'auto'], ['Acknowledged', 'carrier'], ['Decided', 'person'], ['Reconciled', 'person'],
    ];
    const lgap = 10;
    const lw = (IW - lgap * 3) / 4;
    ladder.forEach(([t, who], i) => {
      const fill = who === 'person' ? C.okSoft : who === 'carrier' ? C.brandSoft : C.paper;
      const x = PAD + (i % 4) * (lw + lgap);
      const yy = y + Math.floor(i / 4) * 70;
      svg += rect(x, yy, lw, 56, { fill, stroke: fill === C.paper ? C.border : 'none', r: 12 });
      svg += text(x + lw / 2, yy + 35, `${i + 1}. ${t}`, { size: 18, weight: 700, anchor: 'middle' });
    });
    y += 140 + 20;
    svg += box(PAD, y, IW, 160, 'A damage notation is not a claim.', 'Under 49 CFR 370.3, a note on a delivery receipt, standing alone, is not a claim. The workflow turns it into one.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Illustrative example',
    title: 'Northfield Supply: one damaged shipment',
    subtitle: 'Northfield Supply, Carver Housewares and Ridgeline Freight are fictional. Numbers are for illustration.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const items = [
      ['Capture', '3 of 24 cartons crushed: noted on the delivery receipt, photos uploaded, case opened.'],
      ['Match', 'PRO number matches the shipment in the TMS. A ticket for 2 more cartons found next day is linked.'],
      ['Evidence', 'BOL, signed receipt, invoice, packing list and photos found. Inspection requested for 2 concealed cartons.'],
      ['Draft', '5 cartons at $310 invoice value: $1,550. No released value on the bill of lading.'],
      ['Authorize', 'Transportation manager checks evidence and amount, then approves filing.'],
      ['Submit', 'Filed through the carrier portal. Acknowledged with a request for the inspection report.'],
      ['Decide', 'Carrier offers $1,240 and disputes one concealed carton. Manager accepts after review.'],
      ['Reconcile', 'Finance matches the payment, posts $1,240 and writes off $310 with the reason.'],
      ['Report', 'Third crush claim on this lane this quarter: packaging review opened.'],
    ];
    const kw = 220;
    items.forEach(([k, v], i) => {
      const lines = textBlock(PAD + kw + 40, 0, v, IW - kw - 64, { size: 18 });
      const h = Math.max(78, lines.height + 40);
      const fill = ['Authorize', 'Decide', 'Reconcile'].includes(k) ? C.okSoft : ['Evidence'].includes(k) ? C.brandSoft : C.paper;
      svg += rect(PAD, y, IW, h, { fill, stroke: fill === C.paper ? C.border : 'none', r: 14 });
      svg += numCircle(PAD + 36, y + h / 2, i + 1, { r: 20 });
      svg += text(PAD + 70, y + h / 2 + 7, k, { size: 19, weight: 700 });
      svg += textBlock(PAD + kw + 40, y + (h - lines.height) / 2 + 20, v, IW - kw - 64, { size: 18 }).svg;
      y += h + 14;
    });
    y += 16;
    svg += box(PAD, y, IW, 160, 'A person at every decision.', 'Filing, accepting the offer and the write-off were each approved by someone with the authority to do so.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Freight Claims Management Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From cargo damage report to carrier recovery.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Capture', C.secondary],
      ['File', C.brandSoft],
      ['Recover', C.okSoft],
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
  'Freight claims workflow in nine stages. 1. Detect and capture: incidents from receiving, proof of delivery, customers, the TMS and carrier events open a claim case. 2. Match to the shipment by PRO, bill of lading, PO, carrier and delivery date; unclear matches go to a person. 3. Collect and validate evidence: AI extracts fields from documents and rules check counts, dates and references; missing evidence creates a review task. 4. Check carrier rules and filing dates. 5. Calculate the amount and draft the claim. 6. A claims owner reviews and authorizes filing. 7. Submit through the carrier’s channel and track acknowledgment and requests. 8. Settle and reconcile: full, partial or declined outcomes are decided by people and finance records the recovery. 9. Report by carrier, lane and damage type. The status ladder runs reported, matched, evidence complete, approved, filed, acknowledged, decided and reconciled. A damage notation on a delivery receipt is not a claim.';

const EXAMPLE_ALT =
  'Illustrative freight claim for a fictional distributor. Northfield Supply receives 24 cartons from Carver Housewares on a Ridgeline Freight LTL shipment. The receiver notes 3 crushed cartons on the delivery receipt and uploads photos, which opens a claim case. The workflow matches the PRO number to the shipment in the TMS and links a customer service ticket for 2 more cartons found damaged the next day as concealed damage. The evidence check finds the bill of lading, signed delivery receipt, invoice and photos, and requests an inspection for the concealed cartons. The draft claim is 5 cartons at 310 dollars each, 1,550 dollars. The transportation manager approves it and it is filed through the carrier portal. The carrier acknowledges within 30 days and asks for the inspection report. The carrier offers 1,240 dollars, disputing one concealed carton. The manager accepts the offer, finance matches the payment and writes off 310 dollars with a reason, and the lane is flagged for a packaging review after repeat crush damage.';

const page = {
  slug: 'blog/freight-claims-management-automation',
  contentDir: 'content/seo-content/blog-freight-claims-management-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The complete automated freight claims workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'example.webp', heading: 'Illustrative example: automating a damaged freight claim', w: W, h: example.h, svg: example.svg, alt: EXAMPLE_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Freight Claims Management Automation, a Clickmasters guide: capture, file, recover.' },
  ],
};

export default page;
