// scripts/content-images/pages/blog-document-extraction-accuracy.mjs
// Diagrams for /blog/document-extraction-accuracy (content/blog/document-extraction-accuracy.ts).
// 1280px canvas for the article column. No statistics, no company claims. Keep the `height` value in the article file
// in sync (1920 * h / 1280; generate.mjs prints the files).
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

// 1. Seven checkpoints and three outcomes -------------------------------------------------------
const checkpoints = compose(
  {
    kicker: 'Document extraction accuracy',
    title: 'Every stage adds errors. Every stage needs a check.',
    subtitle: 'From the inbox to the system of record, with the check that catches each kind of error.',
  },
  (top) => {
    let svg = '';
    const rows = [
      ['Intake', 'Duplicates, missing pages', 'Fingerprint, page count'],
      ['Classify', 'Statement read as invoice', 'Type rules, unknown-type queue'],
      ['Extract', 'Misread or invented values', 'Formats, arithmetic, on the page?'],
      ['Validate', 'Rules too loose or missing', 'Rules per field, reviewed'],
      ['Review', 'Rubber-stamping, retyping', 'Flagged fields only, sampling'],
      ['Export', 'Double posting, wrong column', 'Drafts, unique key, mapping tests'],
      ['Monitor', 'Layout changes unnoticed', 'Corrections by sender, monthly sample'],
    ];
    const labelW = 230;
    const colW = (IW - labelW - 20) / 2;
    const rowH = 104;
    const gap = 12;
    let y = top;
    svg += text(PAD + labelW + 20, y + 26, 'WHAT GOES WRONG', { size: 19, weight: 700, fill: C.muted });
    svg += text(PAD + labelW + 20 + colW + 10, y + 26, 'THE CHECK THAT CATCHES IT', { size: 19, weight: 700, fill: C.ok });
    y += 46;
    rows.forEach(([stage, err, check], i) => {
      svg += rect(PAD, y, labelW, rowH, { fill: C.secondary, stroke: 'none', r: 12 });
      svg += numCircle(PAD + 40, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 76, y + rowH / 2 + 10, stage, { size: 27, weight: 700 });
      svg += rect(PAD + labelW + 20, y, colW - 10, rowH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += textBlock(PAD + labelW + 44, y + 46, err, colW - 58, { size: 23, fill: C.ink }).svg;
      svg += rect(PAD + labelW + 20 + colW + 10, y, colW - 10, rowH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += textBlock(PAD + labelW + 44 + colW + 10, y + 46, check, colW - 58, { size: 23, weight: 700, fill: C.ink }).svg;
      y += rowH + gap;
    });
    y += 30;
    svg += arrow(PAD + IW / 2, y, PAD + IW / 2, y + 40);
    y += 56;
    const outs = [
      ['Straight through', 'Passed every check', C.okSoft],
      ['Sent to review', 'A person confirms flagged fields', C.secondary],
      ['Escaped', 'Wrong but passed: find by sampling', C.brandSoft],
    ];
    const ow = (IW - 40) / 3;
    outs.forEach(([t, s, f], i) => {
      svg += box(PAD + i * (ow + 20), y, ow, 176, t, s, { fill: f, stroke: f, titleSize: 28, subSize: 21 });
    });
    y += 176;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Document Extraction Accuracy', 1060, { size: 60, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'How to verify AI-extracted data before it reaches your systems.', 1060, { size: 27, fill: C.muted });
    const y = 420;
    const items = [
      ['Field accuracy', C.secondary],
      ['Straight-through rate', C.okSoft],
      ['Escape rate', C.brandSoft],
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
  slug: 'blog/document-extraction-accuracy',
  contentDir: 'content/seo-content/blog-document-extraction-accuracy-seo',
  images: [
    { file: 'checkpoints.webp', heading: 'Where extraction errors come from', w: W, h: checkpoints.h, svg: checkpoints.svg,
      alt: 'Seven checkpoints in a document workflow, the error each stage can add and the check that catches it, ending in three outcomes: straight through, sent to review, or escaped.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Document Extraction Accuracy, a Clickmasters guide: field accuracy, straight-through rate and escape rate.' },
  ],
};

export default page;
