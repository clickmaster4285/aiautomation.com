// scripts/content-images/pages/blog-automated-data-quality-monitoring.mjs
// Diagram for the automated data quality monitoring blog post (content/blog/automated-data-quality-monitoring.ts).
// 1280px canvas for the article column. Eight stages from sources to quality reports on the left, each tagged with who
// does it. On the right, the six dimensions checked and the ways a failed check is resolved.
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
  team: ['Owners', C.okSoft],
  rules: ['Rules', C.paper],
  stats: ['Statistics, AI', C.brandSoft],
  person: ['Person', C.okSoft],
  report: ['Reporting', C.paper],
};

const architecture = compose(
  {
    kicker: 'Automated data quality monitoring',
    title: 'Check every source. Own every issue.',
    subtitle: 'Rules and statistics detect problems. Owners decide, correct and verify.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Identify sources', 'CRM, ERP, accounting, apps, APIs', 'team'],
      ['Define rules', 'Required, format, unique, reference', 'team'],
      ['Run checks', 'On change, in pipelines, on schedule', 'rules'],
      ['Detect anomalies', 'Volume, missing values, patterns', 'stats'],
      ['Classify', 'Severity, impact, records affected', 'rules'],
      ['Resolve or route', 'Fix, suggest, review, reject, hold', 'person'],
      ['Record the issue', 'Rule, owner, history, re-check', 'rules'],
      ['Report quality', 'Rates and trends from check results', 'report'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 88;
    const gap = 16;
    const tagW = 160;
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
    const tH = 50;
    const kTop = rows[1].top + 20;
    const dims = ['Completeness', 'Accuracy', 'Consistency', 'Uniqueness', 'Timeliness', 'Validity'];
    svg += text(EX, kTop - 16, 'Six dimensions checked', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    dims.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[2].mid, EX - 6, rows[2].mid, { stroke: C.brand });
    const oTop = rows[5].top + 20;
    const outs = ['Safe automatic fix', 'Suggested fix', 'Human review', 'Reject or quarantine'];
    svg += text(EX, oTop - 16, 'Ways to resolve', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    outs.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[5].mid, EX - 6, rows[5].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 200, 'An anomaly is a question, not an answer.', 'Unusual data is flagged for review. Authoritative records are never overwritten from an uncertain match or prediction, and every fix is re-checked.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 200;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Automated Data Quality Monitoring', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Catch missing, duplicate and inconsistent data across connected systems.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Validate', C.secondary],
      ['Detect', C.brandSoft],
      ['Resolve', C.okSoft],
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

const ARCH_ALT =
  'Automated data quality monitoring in eight stages: owners identify sources such as the CRM, ERP, accounting, apps and APIs; owners define rules for required fields, formats, uniqueness and references; rules run checks on change, in pipelines and on a schedule; statistics and AI detect anomalies in volume, missing values and patterns; rules classify each issue by severity, impact and records affected; a person resolves or routes it with a fix, a suggestion, a review, a rejection or a hold; rules record the issue with its rule, owner, history and re-check; and reporting shows rates and trends from check results. The checks cover six dimensions: completeness, accuracy, consistency, uniqueness, timeliness and validity. Ways to resolve are a safe automatic fix, a suggested fix, human review, or reject or quarantine. An anomaly is a question, not an answer.';

const page = {
  slug: 'blog/automated-data-quality-monitoring',
  contentDir: 'content/seo-content/blog-automated-data-quality-monitoring-seo',
  images: [
    { file: 'architecture.webp', heading: 'Automated data quality monitoring in eight stages', w: W, h: architecture.h, svg: architecture.svg, alt: ARCH_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Automated Data Quality Monitoring, a Clickmasters guide: validate, detect, resolve.' },
  ],
};

export default page;
