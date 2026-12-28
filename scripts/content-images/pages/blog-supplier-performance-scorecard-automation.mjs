// scripts/content-images/pages/blog-supplier-performance-scorecard-automation.mjs
// Diagrams for the supplier performance management post (content/blog/supplier-performance-scorecard-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: eleven stages from supplier master data to audit history, each tagged with who performs it, plus the
//    review ladder and the rule that a low score triggers a review, not a penalty.
// 2. example: the fictional Westbrook Manufacturing / Calder Precision review (same facts as the article table).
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
  ai: ['AI summarizes', C.secondary],
  rules: ['Approved rules', C.paper],
  person: ['Reviewers', C.okSoft],
  supplier: ['With supplier', C.brandSoft],
};

const workflow = compose(
  {
    kicker: 'Supplier performance management',
    title: 'From procurement data to verified improvement',
    subtitle: 'Automation collects, checks, calculates and tracks. People approve definitions, review results and decide.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Establish the supplier master', 'One supplier ID across every system', 'rules'],
      ['Segment suppliers', 'Role, criticality, risk, evidence', 'person'],
      ['Collect performance data', 'ERP, WMS, QMS, AP, contracts, feedback', 'auto'],
      ['Validate before scoring', 'Missing, duplicate, misattributed records', 'rules'],
      ['Define KPIs per segment', 'Written formulas and exclusions', 'person'],
      ['Calculate and normalize', 'Approved weights, minimum samples', 'rules'],
      ['Generate scorecards', 'Trends, evidence, completeness, access', 'ai'],
      ['Route reviews', 'Procurement, quality, operations, finance', 'person'],
      ['Agree improvement plans', 'Gap, cause, owner, dates, measure', 'supplier'],
      ['Monitor trends', 'Rolling windows, sustained change', 'auto'],
      ['Keep an audit history', 'Sources, versions, overrides, responses', 'auto'],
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
    // Uncertain data.
    svg += path(`M ${PAD + MW} ${rows[3].mid} H ${NX - 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[3].top - 8, C.brandSoft, 'Uncertain data?', 'Flagged incomplete, never scored as poor');
    // Low score.
    svg += path(`M ${PAD + MW} ${rows[7].mid} H ${NX - 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[7].top - 8, C.brandSoft, 'Low score?', 'Investigate with evidence, no automatic penalty');
    // Sudden drop.
    svg += path(`M ${PAD + MW} ${rows[9].mid} H ${NX - 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[9].top - 8, C.brandSoft, 'Sudden drop?', 'Check the data feed before the supplier');
    y += 40;
    // Status ladder.
    svg += text(PAD, y + 24, 'Review ladder for every supplier', { size: 21, weight: 700 });
    y += 44;
    const ladder = [
      ['Measured', 'auto'], ['Validated', 'auto'], ['Scored', 'auto'],
      ['Reviewed', 'person'], ['Action agreed', 'carrier'], ['Verified', 'person'],
    ];
    const lgap = 10;
    const lw = (IW - lgap * 2) / 3;
    ladder.forEach(([t, who], i) => {
      const fill = who === 'person' ? C.okSoft : who === 'carrier' ? C.brandSoft : C.paper;
      const x = PAD + (i % 3) * (lw + lgap);
      const yy = y + Math.floor(i / 3) * 70;
      svg += rect(x, yy, lw, 56, { fill, stroke: fill === C.paper ? C.border : 'none', r: 12 });
      svg += text(x + lw / 2, yy + 35, `${i + 1}. ${t}`, { size: 18, weight: 700, anchor: 'middle' });
    });
    y += 140 + 20;
    svg += box(PAD, y, IW, 160, 'Closed means the KPI recovered.', 'An improvement plan closes when the measured result meets the agreed target over the agreed period.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Illustrative example',
    title: 'Westbrook Manufacturing: one quarterly review',
    subtitle: 'Westbrook Manufacturing and Calder Precision Components are fictional. Figures are for illustration.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const items = [
      ['Detect', 'On-time delivery falls from 96% to 84%: 42 of 50 eligible PO lines. A review opens.'],
      ['Evidence', 'PO lines, confirmed dates, approved date changes and goods receipts pulled for all 50 lines.'],
      ['Validate', '3 approved date changes were never loaded; all 3 met the revised date. No missing or misattributed receipts.'],
      ['Result', 'Validated on-time delivery: 45 of 50, 90% against a 95% target.'],
      ['Review', 'Procurement, quality and operations review the evidence. Calder names heat-treat capacity as the cause.'],
      ['Plan', 'Second heat-treat source by week 6; weekly confirmed-date updates. Verify: 95% over 3 months, 30+ lines.'],
      ['Monitor', 'Updates arrive weekly. Second source qualified in week 7.'],
      ['Verify', 'Next quarter: 94% (51 of 54). Better, but below 95%. Plan stays open.'],
      ['Close', 'One month later the rolling figure is 96% (55 of 57). Closed with evidence.'],
    ];
    const kw = 220;
    items.forEach(([k, v], i) => {
      const lines = textBlock(PAD + kw + 40, 0, v, IW - kw - 64, { size: 18 });
      const h = Math.max(78, lines.height + 40);
      const fill = ['Review', 'Verify', 'Close'].includes(k) ? C.okSoft : ['Validate', 'Result'].includes(k) ? C.brandSoft : C.paper;
      svg += rect(PAD, y, IW, h, { fill, stroke: fill === C.paper ? C.border : 'none', r: 14 });
      svg += numCircle(PAD + 36, y + h / 2, i + 1, { r: 20 });
      svg += text(PAD + 70, y + h / 2 + 7, k, { size: 19, weight: 700 });
      svg += textBlock(PAD + kw + 40, y + (h - lines.height) / 2 + 20, v, IW - kw - 64, { size: 18 }).svg;
      y += h + 14;
    });
    y += 16;
    svg += box(PAD, y, IW, 160, 'Validate first, then talk.', 'The supplier saw the validated 90%, not the raw 84%, and the plan closed on measured results.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Supplier Performance Management Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From procurement data to measurable supplier improvement.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Measure', C.secondary],
      ['Review', C.brandSoft],
      ['Improve', C.okSoft],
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
  'Supplier performance management workflow in eleven stages from master data to audit history. 1. Establish the supplier master record so every system points to one supplier ID. 2. Segment suppliers before scoring. 3. Collect performance data from ERP, WMS, QMS, accounts payable, contracts and feedback. 4. Validate the data; incomplete or disputed records are flagged, not scored. 5. Define KPIs per segment with written formulas. 6. Calculate and normalize scores with approved weights and minimum sample sizes. 7. Generate and distribute scorecards with access controls. 8. Route reviews to procurement, quality, operations and finance; a low score triggers investigation, not a penalty. 9. Turn confirmed gaps into improvement plans with owners and dates. 10. Monitor trends over rolling windows. 11. Keep an auditable history of sources, definitions, scores, overrides and responses. The review ladder runs measured, validated, scored, reviewed, action agreed and verified.';

const EXAMPLE_ALT =
  'Illustrative supplier review for a fictional manufacturer and its machined-housing supplier. Westbrook Manufacturing reviews Calder Precision Components, a strategic supplier, every quarter. The scorecard shows on-time delivery falling from 96% to 84% on 50 eligible purchase order lines. The workflow pulls the lines, confirmed dates, approved date changes and goods receipts. Validation finds 3 lines with approved date changes that had not been loaded, all delivered by the revised date, and no misattributed or missing receipts. Validated on-time delivery is 90% against a 95% target. Procurement, quality and operations review the evidence and agree with Calder that heat-treatment capacity at a subcontractor is the cause. The improvement plan adds a second heat-treatment source and weekly confirmed-date updates, with owners, due dates and a verification measure of 95% on-time over 3 months on at least 30 lines. Next quarter on-time delivery is 94% on 54 lines, so the plan stays open for one more month and closes when the rolling figure reaches 96%.';

const page = {
  slug: 'blog/supplier-performance-scorecard-automation',
  contentDir: 'content/seo-content/blog-supplier-performance-scorecard-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The complete automated supplier performance workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'example.webp', heading: 'Illustrative example: from a supplier KPI decline to verified improvement', w: W, h: example.h, svg: example.svg, alt: EXAMPLE_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Supplier Performance Management Automation, a Clickmasters guide: measure, review, improve.' },
  ],
};

export default page;
