// scripts/content-images/pages/blog-crm-data-quality-automation.mjs
// Diagrams for /blog/crm-data-quality-automation (content/blog/crm-data-quality-automation.ts).
// 1280px canvas for the article column. No statistics, no thresholds, no platform or vendor names, no customer data, no
// company claims. Keep the `height` value in the article file in sync (1920 * h / 1280; generate.mjs prints the files).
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

// Text block centred vertically in a row of height h starting at top.
function midText(x, top, h, str, maxW, opts) {
  const probe = textBlock(x, 0, str, maxW, opts);
  const first = top + (h - probe.height) / 2 + opts.size * 0.95;
  return textBlock(x, first, str, maxW, opts).svg;
}

// 1. The CRM data quality loop: main path on the left, the exit paths on the right ---------------------------
const flow = compose(
  {
    kicker: 'CRM data quality automation',
    title: 'From new or changed record to trusted data, stage by stage.',
    subtitle: 'The main path runs down the left. Each stage has a defined way out on the right.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Record created or changed', 'From a form, import, rep or connected app', 'Required field missing or format invalid', 'Rejected or held, with a message to the source'],
      ['Identity matched', 'IDs, normalized email, phone and domain compared', 'Only a possible match', 'Sent to a review queue; never merged automatically'],
      ['Values standardized', 'Known variants mapped to the field dictionary', 'Value not in the allowed list', 'Saved with a flag; the owner gets a task'],
      ['Source of truth checked', 'Each field compared with the system that owns it', 'Systems disagree and no rule decides', 'The data owner decides; the case is logged'],
      ['Freshness assessed', 'Last verified date compared with the field policy', 'Value older than its policy', 'Marked unverified; re-verification task'],
      ['Change applied and logged', 'Before, after, rule and source recorded; systems updated', 'Write or sync fails', 'Retried safely; persistent errors alert an owner'],
    ];
    const leftW = 560;
    const gap = 30;
    const rightW = IW - leftW - gap;
    const rowH = 132;
    const rowGap = 40;
    const xR = PAD + leftW + gap;
    svg += text(PAD, top + 22, 'MAIN PATH', { size: 19, weight: 700, fill: C.ok });
    svg += text(xR, top + 22, 'WHEN THIS HAPPENS', { size: 19, weight: 700, fill: C.brand });
    let y = top + 44;
    steps.forEach(([title, detail, when, then], i) => {
      svg += rect(PAD, y, leftW, rowH, { fill: C.okSoft, stroke: 'none', r: 14 });
      svg += numCircle(PAD + 40, y + 44, i + 1, { r: 22 });
      svg += text(PAD + 78, y + 52, title, { size: 25, weight: 700 });
      svg += textBlock(PAD + 78, y + 86, detail, leftW - 100, { size: 20, fill: C.muted }).svg;
      svg += `<line x1="${PAD + leftW}" y1="${y + rowH / 2}" x2="${xR}" y2="${y + rowH / 2}" stroke="${C.brand}" stroke-width="3" stroke-dasharray="6 6"/>`;
      svg += rect(xR, y, rightW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += textBlock(xR + 24, y + 42, when, rightW - 48, { size: 21, weight: 700, fill: C.brand }).svg;
      svg += midText(xR + 24, y + 56, rowH - 64, then, rightW - 48, { size: 20, fill: C.ink });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + leftW / 2, y + 4, PAD + leftW / 2, y + rowGap - 6);
        y += rowGap;
      }
    });
    y += 34;
    svg += box(PAD, y, IW, 160, 'Every change is checked, logged and measured.', 'Rules handle clear cases, people decide uncertain ones, and a dashboard traces repeat problems to their source.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'CRM Data Quality Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Field standards, evidence-based duplicate matching, safe merges and freshness rules that run every day.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Validate', C.secondary],
      ['Match', C.okSoft],
      ['Monitor', C.brandSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 120, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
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

const FLOW_ALT =
  'Continuous CRM data quality workflow in six stages, each with an exit path: a record is created or changed from a form, import, rep or connected app, or is rejected or held when a required field is missing or a format is invalid; its identity is matched on IDs, email, phone and domain, and a possible match goes to a review queue instead of being merged; values are standardized to the field dictionary, and unknown values are flagged for the owner; each field is checked against the system that owns it, and unresolved conflicts go to the data owner; freshness is compared with the field policy and stale values are marked unverified; the change is applied and logged, and failed writes are retried safely with persistent errors alerting an owner.';

const page = {
  slug: 'blog/crm-data-quality-automation',
  contentDir: 'content/seo-content/blog-crm-data-quality-automation-seo',
  images: [
    { file: 'crm-quality-workflow.webp', heading: 'A continuous CRM data quality automation workflow', w: W, h: flow.h, svg: flow.svg, alt: FLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'CRM Data Quality Automation, a Clickmasters guide: validate, match, monitor.' },
  ],
};

export default page;
