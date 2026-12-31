// scripts/content-images/pages/blog-product-content-syndication-automation.mjs
// Images for the product content syndication post (content/blog/product-content-syndication-automation.ts), 1280px canvas.
// 1. workflow: ten steps from approved source to reconciliation, each control point with its failure branch.
// 2. banner and og: a publication status board for fictional products and destinations. No statistics or company facts.
// Keep the `height` value in the article in sync (1920-wide derivative).
import fs from 'node:fs';
import { C, frame, text, rect, pill, textBlock, numCircle, arrow, SERIF } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

const article = fs.readFileSync(new URL('../../../content/blog/product-content-syndication-automation.ts', import.meta.url), 'utf8');
const altOf = (name) => article.match(new RegExp(`srcSet\\('${name}'\\),\\s+alt: '([^']+)'`))[1];

// [step, detail, failure title, failure route]
const steps = [
  ['Approved product source', 'ERP, PIM, PLM, DAM, approved documents', 'Missing source data', 'Task for the field’s data owner'],
  ['Product selection', 'Eligibility rules per destination', '', ''],
  ['Channel mapping', 'Versioned rules, dated specification', 'Mapping ambiguity', 'Mapping review queue'],
  ['Transformation', 'Units, vocabularies, titles, renditions', '', ''],
  ['Validation', 'Every level, current spec version', 'Failed validation', 'Correction task; product held'],
  ['Approval', 'Tied to one content version', 'Approval rejected', 'Returned to the content owner'],
  ['Destination submission', 'API, file, SFTP or portal; idempotent', 'Submission failure', 'Retry with limits, then alert'],
  ['Acknowledgment processing', 'Matched by submission ID', 'Destination rejection', 'Classified and assigned an owner'],
  ['Publication verification', 'Read back the live listing', 'Publication mismatch', 'Discrepancy case opened'],
  ['Reconciliation and reporting', 'History, KPIs, stale listings', '', ''],
];

const body = (top) => {
  let svg = '';
  let y = top + 10;
  const rowH = 92;
  const gap = 30;
  const boxW = 640;
  const failX = PAD + boxW + 80;
  const failW = PAD + IW - failX;
  steps.forEach(([t, d, ft, fr], i) => {
    svg += rect(PAD, y, boxW, rowH, { fill: C.paper, stroke: C.border, r: 16 });
    svg += numCircle(PAD + 46, y + rowH / 2, i + 1, { r: 24 });
    svg += text(PAD + 90, y + 40, t, { size: 26, weight: 700 });
    svg += text(PAD + 90, y + 72, d, { size: 19, fill: C.muted });
    if (ft) {
      svg += arrow(PAD + boxW + 4, y + rowH / 2, failX - 6, y + rowH / 2, { stroke: C.brand });
      svg += rect(failX, y + 6, failW, rowH - 12, { fill: C.brandSoft, stroke: C.brandSoft, r: 14 });
      svg += text(failX + 20, y + 40, ft, { size: 21, weight: 700, fill: C.brand });
      svg += text(failX + 20, y + 68, fr, { size: 18, fill: C.ink });
    }
    if (i < steps.length - 1) svg += arrow(PAD + 46, y + rowH + 3, PAD + 46, y + rowH + gap - 3);
    y += rowH + gap;
  });
  svg += rect(PAD, y, IW, 100, { fill: C.okSoft, stroke: C.okSoft, r: 14 });
  svg += text(PAD + 28, y + 43, 'Every failure becomes an owned exception', { size: 25, weight: 700, fill: C.ok });
  svg += text(PAD + 28, y + 77, 'Corrections re-enter at validation, never directly at submission.', { size: 21, fill: C.muted });
  y += 100;
  return { svg, height: y - top };
};
const head = { kicker: 'Syndication workflow', title: 'From approved product data to a verified listing', subtitle: 'Ten steps. Each control point has its own failure path.' };
const measure = body(frame({ w: W, ...head, h: 1000 }).top);
const workflowH = Math.ceil(frame({ w: W, ...head, h: 1000 }).top + measure.height + 130);
const workflow = { h: workflowH, svg: () => { const f = frame({ w: W, ...head, h: workflowH }); return f.svg(body(f.top).svg); } };

/** Publication status board: fictional products across three fictional destinations. */
function board(x, y, w, h) {
  const cols = ['Own store', 'Marketplace M', 'Retailer R'];
  const rows = [
    ['CK-2041-NV', 'Dutch oven, navy', ['Live, verified', 'Live, verified', 'Live, verified']],
    ['CK-2041-RD', 'Dutch oven, red', ['Live, verified', 'Accepted, not live', 'Live, verified']],
    ['CK-2063', 'Stockpot', ['Live, verified', 'Live, verified', 'Sent, no response']],
    ['CK-2071', 'Skillet, sage', ['Live, verified', 'Live, verified', 'Rejected: color']],
  ];
  const look = {
    'Live, verified': [C.okSoft, C.ok],
    'Accepted, not live': [C.secondary, C.ink],
    'Sent, no response': [C.brandSoft, C.brand],
    'Rejected: color': [C.brand, C.paper],
  };
  const headH = 64;
  const colHeadH = 40;
  const rh = (h - headH - colHeadH) / rows.length;
  const nameW = w * 0.31;
  const cw = (w - nameW - 20) / cols.length;
  let s = rect(x, y, w, h, { fill: C.paper, stroke: C.border, sw: 3, r: 16 });
  s += text(x + 26, y + 41, 'Publication status  ·  approved version vs. live', { size: 24, weight: 700 });
  cols.forEach((c, k) => {
    s += text(x + nameW + cw * k + cw / 2, y + headH + 26, c, { size: 19, fill: C.muted, anchor: 'middle', weight: 700 });
  });
  rows.forEach(([sku, name, states], j) => {
    const ry = y + headH + colHeadH + rh * j;
    s += `<path d="M ${x} ${ry} H ${x + w}" stroke="${C.border}" stroke-width="2"/>`;
    s += text(x + 26, ry + rh / 2 - 4, sku, { size: 21, weight: 700 });
    s += text(x + 26, ry + rh / 2 + 22, name, { size: 18, fill: C.muted });
    states.forEach((st, k) => {
      const [bg, fg] = look[st];
      const px = x + nameW + cw * k + 8;
      const pw = cw - 16;
      s += rect(px, ry + 9, pw, rh - 18, { fill: bg, stroke: bg, r: 12 });
      s += text(px + pw / 2, ry + rh / 2 + 7, st, { size: 19, weight: 700, fill: fg, anchor: 'middle' });
    });
  });
  return s;
}

const banner = {
  w: 1280, h: 420,
  svg: () => `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="420" viewBox="0 0 1280 420">` +
    rect(0, 0, 1280, 420, { fill: C.secondary, stroke: 'none', r: 0 }) + board(60, 30, 1160, 360) + '</svg>',
};
const og = {
  svg: () => {
    const p = pill(70, 50, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 172, 'Product Content Syndication Automation', 1060, { size: 45, weight: 700, family: SERIF });
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) + `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + board(70, 232, 1060, 350) + '</svg>';
  },
};

const page = {
  slug: 'blog/product-content-syndication-automation',
  contentDir: 'content/seo-content/blog-product-content-syndication-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'How the product content syndication workflow runs, stage by stage', w: W, h: workflow.h, svg: workflow.svg, alt: altOf('workflow') },
    { file: 'banner.webp', heading: 'Top of the article', w: banner.w, h: banner.h, svg: banner.svg, alt: altOf('banner') },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Product Content Syndication Automation, a Clickmasters guide: a publication status board showing live, accepted, rejected and unanswered submissions.' },
  ],
};

export default page;
