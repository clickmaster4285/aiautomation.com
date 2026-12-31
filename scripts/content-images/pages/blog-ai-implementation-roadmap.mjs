// scripts/content-images/pages/blog-ai-implementation-roadmap.mjs
// Diagrams for /blog/ai-implementation-roadmap (content/blog/ai-implementation-roadmap.ts).
// 1280px canvas for the article column. No statistics, no company claims. Keep the `height` values in the article
// file in sync (generate.mjs prints them: 1920 * h / 1280).
import { C, frame, box, text, rect, pill, textBlock, numCircle, path, arrow, SERIF } from '../lib.mjs';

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

// 1. Four stages, each with a gate ------------------------------------------------------------
const roadmap = compose(
  {
    kicker: 'AI implementation roadmap',
    title: 'Four stages, each ending in a gate',
    subtitle: 'One use case at a time. If a gate fails, go back a stage: that is the roadmap working.',
  },
  (top) => {
    let svg = '';
    const stages = [
      ['Decide', 'Choose one problem, measure the baseline, name an owner', 'Problem statement, baseline, owner, stop rule', 'AI strategy and advisory'],
      ['Connect', 'Reach the data and the systems where work happens', 'Live data access, permissions, write-back design', 'Data and integration'],
      ['Build and prove', 'Lightest route, tested on real cases, then hardened', 'Pass mark met, production checklist done', 'Custom AI development'],
      ['Run', 'Into the workflow in steps of trust, watched and owned', 'Run owner, monitoring, results vs baseline', 'AI workflow automation'],
    ];
    const cardX = PAD + 70;
    const cardW = IW - 70;
    const stageH = 170;
    const gateH = 74;
    const gap = 40;
    let y = top;
    const ys = [];
    stages.forEach(([name, what, gate, svc], i) => {
      ys.push(y);
      svg += rect(cardX, y, cardW, stageH, { fill: i % 2 ? C.secondary : C.paper });
      svg += `<rect x="${cardX}" y="${y}" width="12" height="${stageH}" rx="6" fill="${C.brand}"/>`;
      svg += numCircle(cardX + 64, y + 58, i + 1, { r: 28 });
      svg += text(cardX + 112, y + 70, name, { size: 34, weight: 700 });
      svg += text(cardX + cardW - 30, y + 68, svc.toUpperCase(), { size: 17, weight: 700, fill: C.brand, anchor: 'end' });
      svg += textBlock(cardX + 112, y + 118, what, cardW - 150, { size: 24, fill: C.muted }).svg;
      y += stageH + 14;
      svg += rect(cardX + 40, y, cardW - 40, gateH, { fill: C.okSoft, stroke: C.okSoft, r: 12 });
      svg += text(cardX + 70, y + 47, 'GATE', { size: 19, weight: 700, fill: C.ok });
      svg += text(cardX + 150, y + 47, gate, { size: 23, weight: 700, fill: C.ink });
      y += gateH;
      if (i < stages.length - 1) {
        svg += arrow(cardX + cardW / 2, y + 6, cardX + cardW / 2, y + gap - 6);
        y += gap;
      }
    });
    // Loop-back line on the left: from stages 3 and 4 back up to stage 1.
    const lx = PAD + 22;
    svg += path(`M ${cardX - 4} ${ys[3] + 60} L ${lx} ${ys[3] + 60} L ${lx} ${ys[0] + 60} L ${cardX - 10} ${ys[0] + 60}`, { stroke: C.muted, sw: 3, dash: '10 8' });
    svg += `<path d="M ${cardX - 22} ${ys[0] + 52} L ${cardX - 8} ${ys[0] + 60} L ${cardX - 22} ${ys[0] + 68} z" fill="${C.muted}"/>`;
    svg += path(`M ${cardX - 4} ${ys[2] + 60} L ${lx} ${ys[2] + 60}`, { stroke: C.muted, sw: 3, dash: '10 8' });
    svg += `<text x="${lx - 8}" y="${(ys[1] + ys[2]) / 2 + 60}" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-size="18" font-weight="700" fill="${C.muted}" text-anchor="middle" transform="rotate(-90 ${lx - 8} ${(ys[1] + ys[2]) / 2 + 60})">GATE FAILS: GO BACK</text>`;
    return { svg, height: y - top };
  }
);

// 2. Steps of trust ------------------------------------------------------------------------------
const trust = compose(
  {
    kicker: 'Rolling out an AI step',
    title: 'Three steps of trust',
    subtitle: 'Move up only when the agreed measure holds on live work. High-impact actions always keep a human approval.',
  },
  (top) => {
    let svg = '';
    const levels = [
      ['Suggest', 'AI drafts, classifies or extracts. Nothing is sent or written.', 'People review every output'],
      ['Act with approval', 'AI prepares each action, such as a draft job or reply.', 'People approve or reject each one'],
      ['Act on low-risk cases', 'AI completes routine cases on its own.', 'People handle exceptions and check a sample'],
    ];
    const colW = (IW - 2 * 30) / 3;
    const baseY = top + 40;
    const stepUp = 70;
    const boxH = 400;
    levels.forEach(([t, ai, ppl], i) => {
      const x = PAD + i * (colW + 30);
      const y = baseY + (2 - i) * stepUp;
      svg += rect(x, y, colW, boxH, { fill: i === 2 ? C.okSoft : i === 1 ? C.secondary : C.paper, stroke: i === 2 ? C.okSoft : C.border });
      svg += numCircle(x + 46, y + 50, i + 1, { r: 26 });
      svg += textBlock(x + 28, y + 122, t, colW - 56, { size: 28, weight: 700 }).svg;
      svg += textBlock(x + 28, y + 200, ai, colW - 56, { size: 21, fill: C.ink }).svg;
      svg += `<line x1="${x + 28}" y1="${y + boxH - 92}" x2="${x + colW - 28}" y2="${y + boxH - 92}" stroke="${C.border}" stroke-width="2"/>`;
      svg += textBlock(x + 28, y + boxH - 54, ppl, colW - 56, { size: 20, weight: 700, fill: C.brand }).svg;
      if (i < 2) svg += arrow(x + colW + 4, y + 40, x + colW + 26, y - stepUp + 40);
    });
    const by = baseY + 2 * stepUp + boxH + 40;
    svg += rect(PAD, by, IW, 96, { fill: C.brandSoft, stroke: C.brandSoft, r: 14 });
    svg += text(PAD + 30, by + 42, 'Always a human approval', { size: 25, weight: 700, fill: C.brand });
    svg += text(PAD + 30, by + 76, 'Payments, refunds, contract changes and anything affecting someone’s rights', { size: 21, fill: C.ink });
    return { svg, height: by + 96 - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'AI Implementation Roadmap', 1060, { size: 60, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From experiment to everyday operations: four stages, each ending in a gate.', 1060, { size: 27, fill: C.muted });
    const y = 420;
    const items = [
      ['1. Decide', C.secondary],
      ['2. Connect', C.brandSoft],
      ['3. Build and prove', C.secondary],
      ['4. Run', C.okSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 3) / 4;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 140, t, '', { titleSize: 26, fill: f, stroke: f, center: true });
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
  slug: 'blog/ai-implementation-roadmap',
  contentDir: 'content/seo-content/blog-ai-implementation-roadmap-seo',
  images: [
    { file: 'roadmap.webp', heading: 'The AI implementation roadmap in four stages', w: W, h: roadmap.h, svg: roadmap.svg,
      alt: 'The AI implementation roadmap in four stages, each ending in a gate: decide, connect, build and prove, run; a dashed line returns to earlier stages when a gate fails.' },
    { file: 'trust-levels.webp', heading: 'Stage 4: Put AI into the workflow and run it', w: W, h: trust.h, svg: trust.svg,
      alt: 'Three steps of trust for an AI step: suggest, act with approval, act on low-risk cases; high-impact actions always keep a human approval.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Implementation Roadmap, a Clickmasters guide: decide, connect, build and prove, run.' },
  ],
};

export default page;
