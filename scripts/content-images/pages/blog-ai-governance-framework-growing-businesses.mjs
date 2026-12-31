// scripts/content-images/pages/blog-ai-governance-framework-growing-businesses.mjs
// Diagrams for /blog/ai-governance-framework-growing-businesses
// (content/blog/ai-governance-framework-growing-businesses.ts).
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

// 1. The seven parts of the framework and what each one produces --------------------------------
const framework = compose(
  {
    kicker: 'AI governance framework',
    title: 'Seven parts, each with something you can show.',
    subtitle: 'What each part of the framework is for, and the record it leaves behind.',
  },
  (top) => {
    let svg = '';
    const rows = [
      ['Inventory', 'Find every AI tool and feature in use', 'An AI register with an owner per row'],
      ['Classify', 'Decide how much each use could hurt', 'A low, medium or high tier per use'],
      ['Rules', 'Say what staff may put in and send out', 'A one-page AI usage policy'],
      ['Oversight', 'Decide who checks what, and when', 'Review points, sign-offs, an override log'],
      ['Access', 'Keep AI inside the user’s own rights', 'Permissions no wider than the person'],
      ['Vendors', 'Check suppliers on evidence', 'A file of terms, reports and answers'],
      ['Monitor', 'Keep checking after launch', 'Review dates, incidents, retirement'],
    ];
    const labelW = 250;
    const colW = (IW - labelW - 20) / 2;
    const rowH = 104;
    const gap = 12;
    let y = top;
    svg += text(PAD + labelW + 20, y + 26, 'WHAT IT IS FOR', { size: 19, weight: 700, fill: C.muted });
    svg += text(PAD + labelW + 20 + colW + 10, y + 26, 'WHAT YOU END UP WITH', { size: 19, weight: 700, fill: C.ok });
    y += 46;
    rows.forEach(([part, why, out], i) => {
      svg += rect(PAD, y, labelW, rowH, { fill: C.secondary, stroke: 'none', r: 12 });
      svg += numCircle(PAD + 40, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 76, y + rowH / 2 + 10, part, { size: 27, weight: 700 });
      svg += rect(PAD + labelW + 20, y, colW - 10, rowH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += textBlock(PAD + labelW + 44, y + 46, why, colW - 58, { size: 23, fill: C.ink }).svg;
      svg += rect(PAD + labelW + 20 + colW + 10, y, colW - 10, rowH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += textBlock(PAD + labelW + 44 + colW + 10, y + 46, out, colW - 58, { size: 23, weight: 700, fill: C.ink }).svg;
      y += rowH + gap;
    });
    y += 30;
    svg += arrow(PAD + IW / 2, y, PAD + IW / 2, y + 40);
    y += 56;
    const tiers = [
      ['Low', 'Owner approves; spot checks', C.okSoft],
      ['Medium', 'Owner and manager; review before use', C.secondary],
      ['High', 'Senior sign-off; a person decides', C.brandSoft],
    ];
    const ow = (IW - 40) / 3;
    tiers.forEach(([t, s, f], i) => {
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
    const title = textBlock(70, 200, 'AI Governance Framework', 1060, { size: 60, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Policies, risk controls and human oversight for growing businesses.', 1060, { size: 27, fill: C.muted });
    const y = 420;
    const items = [
      ['Register', C.secondary],
      ['Risk tiers', C.okSoft],
      ['Human oversight', C.brandSoft],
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
  slug: 'blog/ai-governance-framework-growing-businesses',
  contentDir: 'content/seo-content/blog-ai-governance-framework-growing-businesses-seo',
  images: [
    { file: 'framework.webp', heading: 'The seven parts of an AI governance framework', w: W, h: framework.h, svg: framework.svg,
      alt: 'The seven parts of an AI governance framework: inventory, classify, rules, oversight, access, vendors and monitor, each with the record it produces, and three risk tiers with their approvals.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Governance Framework, a Clickmasters guide: register, risk tiers and human oversight.' },
  ],
};

export default page;
