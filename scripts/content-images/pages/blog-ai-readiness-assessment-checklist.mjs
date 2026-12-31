// scripts/content-images/pages/blog-ai-readiness-assessment-checklist.mjs
// Diagrams for /blog/ai-readiness-assessment-checklist (content/blog/ai-readiness-assessment-checklist.ts).
// 1280px canvas for the article column. The bands are a working method, not a benchmark, and say so. The worked example
// (Fenwick Supplies) is fictional. Keep the `height` values in the article file in sync (generate.mjs prints them).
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

// 1. The method for one process -------------------------------------------------------------
const model = compose(
  {
    kicker: 'AI readiness assessment',
    title: 'How one process is scored',
    subtitle: '25 questions, each scored 0, 1 or 2. Gates are checked before the total.',
  },
  (top) => {
    let svg = '';
    let y = top;
    svg += pill(PAD, y, '1 · FIVE AREAS, FIVE QUESTIONS EACH, UP TO 10 PER AREA', { size: 20, fill: C.secondary, color: C.ink }).svg;
    y += 62;
    const areas = [
      ['Business and strategy', 'Questions 1 to 5'],
      ['Data and technology', 'Questions 6 to 10'],
      ['Operations', 'Questions 11 to 15'],
      ['People and skills', 'Questions 16 to 20'],
      ['Security and governance', 'Questions 21 to 25'],
    ];
    const rowH = 92;
    const gap = 12;
    areas.forEach(([t, s], i) => {
      svg += rect(PAD, y, IW, rowH, { fill: C.secondary, stroke: 'none' });
      svg += numCircle(PAD + 48, y + rowH / 2, i + 1, { r: 26 });
      svg += text(PAD + 96, y + 40, t, { size: 26, weight: 700 });
      svg += text(PAD + 96, y + 72, s, { size: 21, fill: C.muted });
      svg += text(W - PAD - 28, y + 56, '/10', { size: 26, weight: 700, anchor: 'end', fill: C.muted });
      y += rowH + gap;
    });
    svg += text(W - PAD - 28, y + 30, 'Total out of 50', { size: 24, weight: 700, anchor: 'end' });
    y += 56;
    svg += arrow(W / 2, y, W / 2, y + 44);
    y += 64;
    svg += pill(PAD, y, '2 · FOUR GATES: ANY GATE AT 0 MEANS BLOCKED', { size: 20, fill: C.brandSoft, color: C.ink }).svg;
    y += 62;
    const gates = [
      ['Q4', 'Named owner'],
      ['Q7', 'Data you can reach'],
      ['Q14', 'A person checks risky output'],
      ['Q22', 'Lawful basis for personal data'],
    ];
    const gw = (IW - 3 * 16) / 4;
    gates.forEach(([q, t], i) => {
      svg += box(PAD + i * (gw + 16), y, gw, 170, q, t, { titleSize: 26, subSize: 21, fill: C.brandSoft, stroke: C.brandSoft });
    });
    y += 170;
    y += 20;
    svg += arrow(W / 2, y, W / 2, y + 44);
    y += 64;
    svg += pill(PAD, y, '3 · IF NO GATE IS BLOCKED, THE TOTAL GIVES THE NEXT STEP', { size: 20, fill: C.okSoft, color: C.ink }).svg;
    y += 62;
    const bands = [
      ['Below 25', 'Build the foundations, then re-score'],
      ['25 to 37', 'Fix the weakest area, then pilot'],
      ['38 to 50', 'Ready for a measured pilot'],
    ];
    const bw = (IW - 2 * 20) / 3;
    bands.forEach(([t, s], i) => {
      svg += box(PAD + i * (bw + 20), y, bw, 160, t, s, { titleSize: 28, subSize: 22, fill: C.okSoft, stroke: C.okSoft });
    });
    y += 160;
    y += 26;
    svg += text(PAD, y + 22, 'Working bands, not an industry benchmark.', { size: 21, fill: C.muted, italic: true });
    y += 34;
    return { svg, height: y - top };
  }
);

// 2. Fictional worked example ------------------------------------------------------------------
const example = compose(
  {
    kicker: 'Fictional example',
    title: 'Fenwick Supplies: three processes, scored',
    subtitle: 'Scores out of 50, split by area. The band lines sit at 25 and 38.',
  },
  (top) => {
    let svg = '';
    let y = top;
    const fills = ['#cfd8e3', '#b9d7c9', '#e7d3b0', '#d9c6e3', '#f2c4c4'];
    const names = ['Business', 'Data and technology', 'Operations', 'People', 'Security and governance'];
    // legend
    let lx = PAD;
    names.forEach((n, i) => {
      svg += rect(lx, y, 24, 24, { fill: fills[i], stroke: 'none', r: 4 });
      svg += text(lx + 32, y + 20, n, { size: 19, fill: C.muted });
      lx += 40 + n.length * 10.5;
    });
    y += 60;
    const rows = [
      ['Supplier invoice extraction', [9, 8, 8, 6, 8], 39, 'All gates passed: ready for a measured pilot', -1],
      ['Order-status email drafts', [8, 6, 6, 5, 4], 29, 'All gates passed: fix governance (4/10), then pilot', 4],
      ['Stock demand forecasting', [7, 3, 5, 4, 7], 26, 'Question 7 scored 0: blocked, fix data access', 1],
    ];
    const barX = PAD;
    const barW = IW;
    const unit = barW / 50;
    const chartTop = y;
    rows.forEach(([label, parts, total, note, weak]) => {
      svg += text(PAD, y + 28, `${label}: ${total}`, { size: 27, weight: 700 });
      y += 44;
      let x = barX;
      parts.forEach((p, i) => {
        const w = p * unit;
        svg += rect(x, y, w - 3, 64, { fill: fills[i], stroke: i === weak ? C.brand : 'none', sw: i === weak ? 4 : 0, r: 6 });
        svg += text(x + w / 2, y + 42, String(p), { size: 22, weight: 700, anchor: 'middle' });
        x += w;
      });
      svg += rect(barX, y, barW, 64, { fill: 'none', stroke: C.border, sw: 2, r: 6 });
      y += 64 + 34;
      svg += text(PAD, y, note, { size: 22, fill: weak === 1 ? C.brand : C.muted, weight: weak === 1 ? 700 : 400 });
      y += 50;
    });
    // band lines
    [25, 38].forEach((b) => {
      const x = barX + b * unit;
      svg += `<line x1="${x}" y1="${chartTop - 6}" x2="${x}" y2="${y - 30}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="8 8"/>`;
      svg += text(x, y - 4, String(b), { size: 20, weight: 700, anchor: 'middle' });
    });
    y += 10;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'AI Readiness Assessment Checklist', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, '25 questions, scored per process, with four gates and a worked example.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['25 questions', 'Five areas', C.secondary],
      ['Four gates', 'Any zero blocks', C.brandSoft],
      ['One next step', 'Pilot, fix or build', C.okSoft],
    ];
    const bw = 340;
    const gap = (1060 - bw * 3) / 2;
    let boxes = '';
    items.forEach(([t, s, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 150, t, s, { titleSize: 28, subSize: 21, fill: f, stroke: f });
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
  slug: 'blog/ai-readiness-assessment-checklist',
  contentDir: 'content/seo-content/blog-ai-readiness-assessment-checklist-seo',
  images: [
    { file: 'model.webp', heading: 'What is an AI readiness assessment?', w: W, h: model.h, svg: model.svg,
      alt: 'How the AI readiness assessment works: for each process, 25 questions in five areas (business and strategy, data and technology, operations, people and skills, security and governance) are each scored 0, 1 or 2, giving up to 10 per area and 50 in total. Four gate questions are checked separately: a named owner, data you can reach, a person checking risky output, and a lawful basis for personal data. A zero on any gate means blocked. Otherwise the total gives one of three levels: below 25 build the foundations, 25 to 37 fix the weakest area then pilot, 38 or more ready for a measured pilot.' },
    { file: 'example.webp', heading: 'Worked example: three processes at a 60-person distributor', w: W, h: example.h, svg: example.svg,
      alt: 'Fictional worked example, Fenwick Supplies, scores out of 50: supplier invoice extraction scores 39 with all gates passed and is ready for a measured pilot; order-status email drafts score 29 with all gates passed but a weak governance area of 4 out of 10, so governance is fixed first and then piloted; stock demand forecasting scores 26 but question 7, data access, scores 0, so it is blocked until the data can be exported.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Readiness Assessment Checklist, a Clickmasters guide: 25 questions, four gates, one next step.' },
  ],
};

export default page;
