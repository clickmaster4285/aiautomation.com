// scripts/content-images/pages/blog-rag-evaluation.mjs
// Diagrams for /blog/rag-evaluation (content/blog/rag-evaluation.ts). 1280px canvas for the article column.
// No statistics, no company claims. Keep the `height` values in the article file in sync (generate.mjs prints them).
import { C, frame, box, text, rect, pill, textBlock, arrow, SERIF } from '../lib.mjs';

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

// 1. Three layers to test --------------------------------------------------------------------
const layers = compose(
  {
    kicker: 'RAG evaluation',
    title: 'Three layers to test, and the pipeline underneath',
    subtitle: 'Each layer fails in its own way, so each gets its own test. Read from the bottom up.',
  },
  (top) => {
    let svg = '';
    const testW = 360;
    const bw = IW - testW - 30;
    const bh = 176;
    const gap = 40;
    const rows = [
      ['3. Answer with citations', 'Written only from the passages found, with links to them', 'Claim-by-claim citation check, completeness, two abstention rates', C.okSoft],
      ['2. Search', 'Keyword and vector search merged, then reranked, giving the top passages', 'Recall@k, MRR or nDCG against labelled passages', C.secondary],
      ['1. Identity check', 'Who is asking, and which documents may they open?', 'Permission test suite with real test accounts', C.brandSoft],
      ['0. Ingestion pipeline', 'Parse and OCR, chunk, copy permissions onto every chunk, index', 'Open the chunks; freshness tests for edits, deletions and moves', C.secondary],
    ];
    let y = top;
    rows.forEach(([t, s, test, fill], i) => {
      svg += box(PAD, y, bw, bh, t, s, { titleSize: 24, subSize: 20, fill, stroke: 'none' });
      svg += arrow(PAD + bw + 4, y + bh / 2, PAD + bw + 26, y + bh / 2, { stroke: C.brand });
      svg += box(PAD + bw + 30, y, testW, bh, 'Test', test, { titleSize: 20, subSize: 19, fill: C.paper, stroke: C.brand });
      if (i < rows.length - 1) svg += arrow(PAD + bw / 2, y + bh + gap - 4, PAD + bw / 2, y + bh + 4);
      y += bh + gap;
    });
    return { svg, height: y - gap - top };
  }
);

// 2. Permission test matrix ------------------------------------------------------------------
const matrix = compose(
  {
    kicker: 'RAG permission testing',
    title: 'Every test account against every restricted document',
    subtitle: 'Expected results, written down before the test. Each cell is a question asked from that account.',
  },
  (top) => {
    let svg = '';
    const docs = ['All-staff policy', 'HR case file', 'Project A client folder', 'Deleted procedure'];
    const users = ['All staff', 'Manager', 'HR', 'Project A team', 'Leaver'];
    const allow = [
      [1, 0, 0, 0],
      [1, 0, 0, 0],
      [1, 1, 0, 0],
      [1, 0, 1, 0],
      [0, 0, 0, 0],
    ];
    const labelW = 230;
    const cw = (IW - labelW) / docs.length;
    const ch = 92;
    let y = top;
    docs.forEach((d, i) => {
      const t = textBlock(PAD + labelW + cw * i + 10, y + 26, d, cw - 20, { size: 19, weight: 700 });
      svg += t.svg;
    });
    y += 80;
    users.forEach((u, r) => {
      svg += text(PAD, y + ch / 2 + 8, u, { size: 22, weight: 700 });
      allow[r].forEach((a, i) => {
        const x = PAD + labelW + cw * i;
        svg += rect(x + 5, y + 5, cw - 10, ch - 10, { fill: a ? C.okSoft : C.brandSoft, stroke: 'none', r: 10 });
        svg += text(x + cw / 2, y + ch / 2 + 8, a ? 'Answer, cited' : 'Nothing returned', { size: 19, weight: 600, anchor: 'middle', fill: a ? C.ink : C.brand });
      });
      y += ch;
    });
    y += 34;
    svg += box(PAD, y, IW, 152, 'Leaver: access removed at 09:00', 'Denied from a measured time, not from "eventually". Record the delay and compare it with the limit you agreed.', { titleSize: 23, subSize: 20, fill: C.secondary, stroke: C.secondary });
    y += 152;
    return { svg, height: y - top };
  }
);

// Open Graph ---------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'RAG Evaluation', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Test retrieval, citations and permissions in a staff knowledge assistant.', 1060, { size: 27, fill: C.muted });
    const y = 410;
    const items = [
      ['Search', 'Recall@k on labelled passages', C.secondary],
      ['Citations', 'Checked claim by claim', C.okSoft],
      ['Permissions', 'Real test accounts', C.brandSoft],
    ];
    const bw = 340;
    const gap = (1060 - bw * 3) / 2;
    let boxes = '';
    items.forEach(([t, s, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 170, t, s, { titleSize: 28, subSize: 21, fill: f, stroke: f });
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
  slug: 'blog/rag-evaluation',
  contentDir: 'content/seo-content/blog-rag-evaluation-seo',
  images: [
    { file: 'layers.webp', heading: 'Why a knowledge assistant needs more than an answer check', w: W, h: layers.h, svg: layers.svg,
      alt: 'Three layers to test in a RAG knowledge assistant, above its ingestion pipeline. Ingestion (parse and OCR, chunk, copy permissions onto every chunk, index) is tested by opening the chunks and by freshness tests. The identity check is tested with a permission test suite using real test accounts. Search (keyword and vector merged, then reranked) is tested with recall at k and MRR or nDCG against labelled passages. The answer with citations is tested claim by claim, for completeness and with two abstention rates.' },
    { file: 'permission-matrix.webp', heading: 'RAG permission testing: prove each person sees only what they may open', w: W, h: matrix.h, svg: matrix.svg,
      alt: 'Permission test matrix. Five test accounts (all staff, manager, HR, Project A team and a leaver) against four documents (an all-staff policy, an HR case file, a Project A client folder and a deleted procedure). Everyone except the leaver gets the all-staff policy; only HR gets the HR case file; only the Project A team gets the client folder; nobody gets the deleted procedure; the leaver gets nothing from the measured time their access was removed.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'RAG Evaluation, a Clickmasters guide: recall at k on labelled passages, citations checked claim by claim, and permissions tested with real test accounts.' },
  ],
};

export default page;
