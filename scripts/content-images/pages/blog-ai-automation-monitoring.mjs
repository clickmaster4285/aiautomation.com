// scripts/content-images/pages/blog-ai-automation-monitoring.mjs
// Diagrams for /blog/ai-automation-monitoring (content/blog/ai-automation-monitoring.ts).
// 1280px canvas for the article column. No statistics, no company claims. Keep the `height` value in the article file
// in sync (1920 * h / 1280; generate.mjs prints the files).
import { C, frame, box, text, rect, pill, textBlock, numCircle, SERIF } from '../lib.mjs';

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

// 1. Five layers of monitoring ------------------------------------------------------------------
const layers = compose(
  {
    kicker: 'AI automation monitoring',
    title: 'Five layers to watch once a workflow is live.',
    subtitle: 'Platforms show the first layer. Silent failures hide in the other four.',
  },
  (top) => {
    let svg = '';
    const rows = [
      ['Execution health', 'Did every run start, finish and stay within its time?', 'Failed runs, timeouts, retries, missing triggers', C.secondary],
      ['Data quality', 'Was the data complete, valid and current?', 'Missing fields, duplicates, failed syncs, stale data', C.secondary],
      ['AI output quality', 'Were the classifications, extractions and drafts right?', 'Correction rate, format errors, unsupported answers', C.secondary],
      ['Business outcome', 'Did the intended result appear where it should?', 'Lead assigned, invoice created, ticket handed over', C.okSoft],
      ['Cost and performance', 'What did each completed task cost, and how fast?', 'Cost per task, token use, repeated runs, spikes', C.secondary],
    ];
    const labelW = 360;
    const colW = IW - labelW - 20;
    const rowH = 150;
    const gap = 14;
    let y = top;
    svg += text(PAD + labelW + 20, y + 22, 'QUESTION IT ANSWERS  ·  EXAMPLE SIGNALS', { size: 19, weight: 700, fill: C.ok });
    y += 40;
    rows.forEach(([name, q, sig, fill], i) => {
      const hl = fill === C.okSoft;
      svg += rect(PAD, y, labelW, rowH, { fill: hl ? C.ok : C.ink, stroke: 'none', r: 12 });
      svg += numCircle(PAD + 40, y + rowH / 2, i + 1, { r: 22, fill: C.paper, color: hl ? C.ok : C.ink });
      svg += textBlock(PAD + 80, y + rowH / 2 - 4, name, labelW - 100, { size: 27, weight: 700, fill: C.paper }).svg;
      svg += rect(PAD + labelW + 20, y, colW, rowH, { fill, stroke: 'none', r: 12 });
      const qb = textBlock(PAD + labelW + 44, y + 46, q, colW - 48, { size: 24, weight: 700, fill: C.ink });
      svg += qb.svg;
      svg += textBlock(PAD + labelW + 44, y + 46 + qb.height + 8, sig, colW - 48, { size: 22, fill: C.muted }).svg;
      y += rowH + gap;
    });
    y += 16;
    const noteH = 130;
    svg += box(PAD, y, IW, noteH, 'A run can pass layer 1 and fail layer 4', 'Check the business result, not only the run status', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 27, subSize: 22 });
    y += noteH;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'AI Automation Monitoring', 1060, { size: 60, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Catch silent failures, alert the right owner, recover safely.', 1060, { size: 27, fill: C.muted });
    const y = 420;
    const items = [
      ['Detect', C.secondary],
      ['Alert and recover', C.okSoft],
      ['Measure', C.brandSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 130, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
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

const page = {
  slug: 'blog/ai-automation-monitoring',
  contentDir: 'content/seo-content/blog-ai-automation-monitoring-seo',
  images: [
    { file: 'monitoring-layers.webp', heading: 'What to monitor in an automated workflow', w: W, h: layers.h, svg: layers.svg,
      alt: 'Five layers of AI automation monitoring: execution health, data quality, AI output quality, business outcome and cost and performance, each with the question it answers and example signals.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Automation Monitoring, a Clickmasters guide: detect, alert and recover, measure.' },
  ],
};

export default page;
