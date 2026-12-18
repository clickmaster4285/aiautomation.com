// scripts/content-images/pages/blog-ai-sales-call-quality-assurance.mjs
// Diagrams for /blog/ai-sales-call-quality-assurance (content/blog/ai-sales-call-quality-assurance.ts).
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

// 1. The call QA loop: main path on the left, the exit paths on the right ---------------------------
const flow = compose(
  {
    kicker: 'AI sales call quality assurance',
    title: 'From recorded call to coaching and CRM, stage by stage.',
    subtitle: 'The main path runs down the left. Each stage has a defined way out on the right.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Call collected and checked', 'Recording, rep, contact and deal matched; notice and audio checked', 'No recording notice or poor audio', 'Excluded from scoring and counted as excluded'],
      ['Transcribed, speakers labeled', 'Speech-to-text with rep and prospect separated', 'Speaker labels unclear', 'A person checks before any score is given'],
      ['Call type identified', 'Discovery, demo, follow-up or renewal decides the scorecard', 'Fits no scorecard or too short', 'Not scored; logged as not applicable'],
      ['Criteria scored with evidence', 'Each criterion gets a result, a quote and a timestamp', 'No quote supports the result', 'Marked insufficient evidence, not failed'],
      ['Manager reviews', 'Evidence checked; critical failures confirmed by a person', 'AI and manager disagree', 'Manager decides; the case feeds calibration'],
      ['Coaching, CRM and reports', 'One coaching task, verified fields in the CRM, trends reported', 'Call cannot be matched to a record', 'Held in a review queue; no deal stage changes'],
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
    svg += box(PAD, y, IW, 160, 'A score is a claim. The quote is the evidence.', 'AI proposes with evidence, managers confirm, and only checked results reach the CRM and reports.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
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
    const title = textBlock(70, 200, 'AI Sales Call Quality Assurance', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Evidence-backed call scoring, calibrated with people, turned into coaching and CRM follow-up.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Score', C.secondary],
      ['Evidence', C.okSoft],
      ['Coach', C.brandSoft],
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
  'AI sales call quality assurance workflow in six stages, each with an exit path: the call is collected and matched, or excluded when there is no recording notice or the audio is poor; it is transcribed with speakers labeled, or a person checks unclear labels; the call type selects the scorecard, or a call that fits none is not scored; each criterion is scored with a quote and timestamp, or marked insufficient evidence; a manager reviews the evidence and disagreements feed calibration; a coaching task, verified CRM fields and reports follow, while unmatched calls wait in a review queue with no deal stage changes.';

const page = {
  slug: 'blog/ai-sales-call-quality-assurance',
  contentDir: 'content/seo-content/blog-ai-sales-call-quality-assurance-seo',
  images: [
    { file: 'call-qa-workflow.webp', heading: 'How AI sales call quality assurance works', w: W, h: flow.h, svg: flow.svg, alt: FLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Sales Call Quality Assurance, a Clickmasters guide: score, evidence, coach.' },
  ],
};

export default page;
