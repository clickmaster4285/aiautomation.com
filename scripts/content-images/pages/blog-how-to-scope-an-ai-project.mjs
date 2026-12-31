// scripts/content-images/pages/blog-how-to-scope-an-ai-project.mjs
// Diagrams for /blog/how-to-scope-an-ai-project (content/blog/how-to-scope-an-ai-project.ts).
// 1280px canvas for the article column. No statistics, no company claims. Keep the `height` value in the article file
// in sync (generate.mjs prints it).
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

// 1. Ten brief sections in four groups -------------------------------------------------------
const sections = compose(
  {
    kicker: 'AI project brief',
    title: 'Ten sections of a one-page AI project brief',
    subtitle: 'Fill them in before you ask for quotes, so every developer prices the same project.',
  },
  (top) => {
    let svg = '';
    const groups = [
      ['The job', C.secondary, [
        ['Task, in one sentence', 'Verb + input + output + who uses it'],
        ['Users and destination', 'Who uses it, in which system or screen'],
        ['Examples and baseline', 'Real cases with right answers; how it is done today'],
      ]],
      ['The bar', C.okSoft, [
        ['Measure and pass mark', 'What is counted, and the score that is good enough'],
        ['Cost of a wrong answer', 'What a mistake costs, and who reviews'],
      ]],
      ['The boundaries', C.brandSoft, [
        ['Data and permissions', 'What it may use, and what it must not see'],
        ['Systems', 'What it reads from and writes to'],
        ['Out of scope', 'What it will not do in this phase'],
      ]],
      ['After launch', C.secondary, [
        ['Running costs and model changes', 'Monthly volume and budget; re-testing plan'],
        ['Ownership and stop rule', 'What you own; what result ends the project'],
      ]],
    ];
    let y = top;
    let n = 1;
    const rowH = 104;
    const gap = 14;
    groups.forEach(([label, fill, items]) => {
      const p = pill(PAD, y, label.toUpperCase(), { size: 20, fill, color: C.ink });
      svg += p.svg;
      y += 62;
      items.forEach(([t, s]) => {
        svg += rect(PAD, y, IW, rowH, { fill, stroke: 'none' });
        svg += numCircle(PAD + 52, y + rowH / 2, n, { r: 28 });
        svg += text(PAD + 104, y + 44, t, { size: 27, weight: 700 });
        svg += text(PAD + 104, y + 80, s, { size: 22, fill: C.muted });
        y += rowH + gap;
        n += 1;
      });
      y += 22;
    });
    return { svg, height: y - top - 22 - gap };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'How to Scope an AI Project', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'A one-page brief template: the task, a pass mark, data, running costs and a stop rule.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['The job', 'Task, users, examples', C.secondary],
      ['The bar', 'Pass mark, review', C.okSoft],
      ['The limits', 'Data, systems, scope', C.brandSoft],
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
  slug: 'blog/how-to-scope-an-ai-project',
  contentDir: 'content/seo-content/blog-custom-ai-development-topic-seo',
  images: [
    { file: 'brief-sections.webp', heading: 'How to scope an AI project: the short answer', w: W, h: sections.h, svg: sections.svg,
      alt: 'The ten sections of a one-page AI project brief in four groups. The job: 1 task, 2 users and destination, 3 examples and baseline. The bar: 4 measure and pass mark, 5 cost of a wrong answer. The boundaries: 6 data and permissions, 7 systems, 8 out of scope. After launch: 9 running costs and model changes, 10 ownership and stop rule.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'How to Scope an AI Project, a Clickmasters guide: the job, the bar and the limits of a one-page brief.' },
  ],
};

export default page;
