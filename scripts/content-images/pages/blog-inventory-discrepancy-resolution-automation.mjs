// scripts/content-images/pages/blog-inventory-discrepancy-resolution-automation.mjs
// Diagrams for the inventory discrepancy post (content/blog/inventory-discrepancy-resolution-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: eleven stages from variance detection to recurring-cause analysis, each tagged with who performs it, plus
//    the status ladder and the rule that a variance is not proof of loss.
// 2. example: the fictional Ridgeway Industrial Supply 240 vs 228 case (same facts as the article table).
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
  ai: ['AI suggests', C.secondary],
  rules: ['Rules', C.paper],
  person: ['People decide', C.okSoft],
  bank: ['System confirms', C.brandSoft],
};

const workflow = compose(
  {
    kicker: 'Inventory discrepancy resolution',
    title: 'From count variance to verified adjustment',
    subtitle: 'Rules compare, route and post. AI suggests and summarizes. People decide unexplained and material variances.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Detect the variance', 'Count vs a defined snapshot, with timestamps', 'auto'],
      ['Create one case', 'Expected, counted, variance, evidence', 'auto'],
      ['Validate first', 'Movements during count, open transactions, UOM', 'rules'],
      ['Decide on a recount', 'Tolerance by quantity, value, direction', 'rules'],
      ['Investigate movement history', 'Receipts, putaways, picks, transfers, returns', 'ai'],
      ['Classify the root cause', 'Unexplained is a valid answer', 'person'],
      ['Prepare the correction', 'Original and proposed balances, evidence', 'auto'],
      ['Approve', 'Not by the person who counted', 'person'],
      ['Post to the ERP or WMS', 'Idempotency key and conflict check', 'bank'],
      ['Verify, then close', 'Read the balance back; reopen on mismatch', 'bank'],
      ['Analyze recurring variances', 'SKU, bin, shift, transaction type', 'auto'],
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
    svg += path(`M ${PAD + MW} ${rows[2].mid} H ${NX - 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[2].top - 8, C.brandSoft, 'Picked during count?', 'Recalculate; no case needed');
    svg += path(`M ${PAD + MW} ${rows[3].mid} H ${NX - 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[3].top - 8, C.brandSoft, 'Counts disagree?', 'Escalate; never average');
    svg += path(`M ${PAD + MW} ${rows[5].mid} H ${NX - 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[5].top - 8, C.brandSoft, 'Suspected loss?', 'Designated manager, outside routine flow');
    svg += path(`M ${PAD + MW} ${rows[9].mid} H ${NX - 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[9].top - 8, C.brandSoft, 'Balance wrong?', 'Reopen the case');
    y += 40;
    svg += text(PAD, y + 24, 'Status ladder for every discrepancy case', { size: 21, weight: 700 });
    y += 44;
    const ladder = [
      ['Detected', 'auto'], ['Validated', 'auto'], ['Recounted', 'auto'],
      ['Investigated', 'auto'], ['Approved', 'person'], ['Verified', 'bank'],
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
    svg += box(PAD, y, IW, 160, 'A variance is not proof of loss.', 'It shows the record and the shelf disagree. Investigation decides which one is wrong, and why.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Illustrative example',
    title: 'Ridgeway Industrial Supply: 240 recorded, 228 counted',
    subtitle: 'Ridgeway Industrial Supply is fictional. Figures are for illustration, not a client result.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const items = [
      ['Record', 'Bin A-14-03: count 228 at 07:10 against 240 in the 06:00 snapshot. One case opened.'],
      ['Validate', 'A pick of 4 was confirmed at 06:20. Expected becomes 236; variance −8 (3.4%, $308).'],
      ['Recount', 'Outside the example tolerance (±2% or $150). Blind recount by a second counter: 228.'],
      ['Investigate', 'A putaway of 6 was scanned to A-14-03 but placed in A-14-04, which holds 6 unrecorded units.'],
      ['Correct', 'The 6 units are moved back by scan. Remaining −2 units ($77) recorded as unexplained.'],
      ['Approve', 'Inventory control supervisor approves the −2 adjustment. The counter cannot approve.'],
      ['Confirm', 'Adjustment posted with an idempotency key. WMS reads back 234 in A-14-03.'],
      ['Close', 'Case closed with full history. Bin relabeling sent to the warehouse manager.'],
    ];
    const kw = 220;
    items.forEach(([k, v], i) => {
      const lines = textBlock(PAD + kw + 40, 0, v, IW - kw - 64, { size: 18 });
      const h = Math.max(78, lines.height + 40);
      const fill = ['Approve', 'Close'].includes(k) ? C.okSoft : ['Recount', 'Investigate'].includes(k) ? C.brandSoft : C.paper;
      svg += rect(PAD, y, IW, h, { fill, stroke: fill === C.paper ? C.border : 'none', r: 14 });
      svg += numCircle(PAD + 36, y + h / 2, i + 1, { r: 20 });
      svg += text(PAD + 70, y + h / 2 + 7, k, { size: 19, weight: 700 });
      svg += textBlock(PAD + kw + 40, y + (h - lines.height) / 2 + 20, v, IW - kw - 64, { size: 18 }).svg;
      y += h + 14;
    });
    y += 16;
    svg += box(PAD, y, IW, 160, 'Investigate before you adjust.', 'A 12-unit write-off became a 4-unit timing fix, a 6-unit move and a 2-unit approved adjustment.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Inventory Discrepancy Resolution Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From count variance to approved, verified stock adjustment.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Investigate', C.secondary],
      ['Approve', C.brandSoft],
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
  'Inventory discrepancy workflow in eleven stages from detection to recurring-cause analysis. 1. Detect the variance by comparing the count with a defined inventory snapshot. 2. Create one discrepancy case with expected, counted and variance quantities and the evidence. 3. Validate: movements during the count, open receipts, picks, transfers and returns, units of measure and bin assignment. 4. Decide on a recount using tolerance rules; recounts are blind. 5. Investigate movement history. 6. Classify the root cause; AI may suggest, uncertain cases go to a person. 7. Prepare the adjustment with original and proposed balances. 8. Route for approval; the counter does not approve their own adjustment. 9. Post the approved change to the ERP or WMS with duplicate protection. 10. Verify the new balance before closing. 11. Analyze recurring variances and open corrective actions. The status ladder runs detected, validated, recounted, investigated, approved and verified.';

const EXAMPLE_ALT =
  'Illustrative inventory discrepancy case for a fictional distributor. The warehouse system at Ridgeway Industrial Supply records 240 units of a hydraulic fitting in bin A-14-03; a cycle count finds 228, a variance of minus 12. Validation finds a pick of 4 units confirmed after the snapshot, so the expected quantity is 236 and the variance minus 8, outside tolerance. A blind recount by a second counter also finds 228. Movement history shows a putaway of 6 units scanned to A-14-03 that were placed in the adjacent bin A-14-04, where 6 unrecorded units are found. The units are moved back by scan, leaving a variance of minus 2 units, 77 dollars, recorded as unexplained. The inventory control supervisor, not the counter, approves a minus 2 adjustment. The WMS confirms a balance of 234, the case closes, and a corrective action is opened for the adjacent bin labels.';

const page = {
  slug: 'blog/inventory-discrepancy-resolution-automation',
  contentDir: 'content/seo-content/blog-inventory-discrepancy-resolution-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The inventory discrepancy resolution workflow, step by step', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'example.webp', heading: 'Illustrative example: resolving a 240 vs 228 inventory discrepancy', w: W, h: example.h, svg: example.svg, alt: EXAMPLE_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Inventory Discrepancy Resolution Automation, a Clickmasters guide: investigate, approve, verify.' },
  ],
};

export default page;
