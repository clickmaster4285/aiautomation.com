// scripts/content-images/pages/blog-prepare-documents-for-ai-knowledge-base.mjs
// Diagrams for /blog/prepare-documents-for-ai-knowledge-base (content/blog/prepare-documents-for-ai-knowledge-base.ts).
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

// 1. Ten steps in three groups ---------------------------------------------------------------
const steps = compose(
  {
    kicker: 'Document preparation',
    title: 'Ten steps before an AI assistant reads your documents',
    subtitle: 'Work through them in order, for one team’s sources at a time.',
  },
  (top) => {
    let svg = '';
    const groups = [
      ['Decide what counts', C.secondary, [
        ['Inventory the sources', 'Owner, audience, size, last changed'],
        ['Remove or archive ROT', 'Redundant, outdated and trivial content'],
        ['Keep one current version', 'Mark older copies as superseded'],
        ['Resolve contradictions', 'The owner picks the authoritative text'],
      ]],
      ['Make it readable', C.okSoft, [
        ['Convert scans to text', 'If search cannot find it, nor can the AI'],
        ['Fix tables and layouts', 'Repeat headers, split wide tables'],
        ['Write for the questions', 'One topic, defined terms, clear qualifiers'],
      ]],
      ['Keep it owned and reachable', C.brandSoft, [
        ['Add owners, dates, status', 'Named owner, effective and review dates'],
        ['Check who can open it', 'Fix sharing before connecting a source'],
        ['Check skipped files', 'Types, protected files, item limits'],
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
    const title = textBlock(70, 200, 'Prepare Documents for an AI Knowledge Base', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Ten steps for document owners, before any assistant reads them.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Decide', 'One current version', C.secondary],
      ['Readable', 'Scans and tables fixed', C.okSoft],
      ['Owned', 'Owner, dates, access', C.brandSoft],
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
  slug: 'blog/prepare-documents-for-ai-knowledge-base',
  contentDir: 'content/seo-content/blog-knowledge-assistants-topic-seo',
  images: [
    { file: 'ten-steps.webp', heading: 'Ten steps to prepare company documents for an AI knowledge base', w: W, h: steps.h, svg: steps.svg,
      alt: 'Ten steps to prepare documents for an AI knowledge base, in three groups. Decide what counts: 1 inventory the sources, 2 remove or archive redundant, outdated and trivial content, 3 keep one current version, 4 resolve contradictions. Make it readable: 5 convert scans and images to text, 6 fix tables and layouts, 7 write for the questions people ask. Keep it owned and reachable: 8 add owners, dates and status, 9 check who can open each source, 10 check for files the assistant will skip.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Prepare Documents for an AI Knowledge Base, a Clickmasters guide: decide what counts, make it readable, keep it owned and reachable.' },
  ],
};

export default page;
