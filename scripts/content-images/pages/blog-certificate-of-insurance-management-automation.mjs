// scripts/content-images/pages/blog-certificate-of-insurance-management-automation.mjs
// Diagrams for the COI management post (content/blog/certificate-of-insurance-management-automation.ts), 1280px canvas.
// 1. evidence: what each document can and cannot tell you. 2. workflow: eight stages, matching the article's headings, with the exception
// beside each. No statistics or company facts. Keep the `height` values in the article in sync (1920-wide derivative).
import fs from 'node:fs';
import { C, frame, box, text, rect, pill, textBlock, numCircle, arrow, SERIF, stageBanner } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

// Alt text lives in the article so the two never drift.
const article = fs.readFileSync(new URL('../../../content/blog/certificate-of-insurance-management-automation.ts', import.meta.url), 'utf8');
const altOf = (name) => article.match(new RegExp(`srcSet\\('${name}'\\),\\s+alt: '([^']+)'`))[1];

function compose(head, body) {
  const { top } = frame({ w: W, ...head, h: 1000 });
  const b = body(top);
  const h = Math.ceil(top + b.height + 130);
  const f = frame({ w: W, ...head, h });
  return { h, svg: () => f.svg(b.svg) };
}

/** Numbered rows on the left, each with a note on the right. */
const pairedRows = (top, { left, right, rows, lw, linked }) => {
  let svg = '';
  let y = top + 10;
  const ax = 56;
  const rx = PAD + lw + ax;
  const rw = IW - lw - ax;
  svg += text(PAD, y + 26, left, { size: 23, weight: 700, fill: C.ok });
  svg += text(rx, y + 26, right, { size: 23, weight: 700, fill: C.brand });
  y += 44;
  const rowH = 104;
  const gap = 28;
  rows.forEach(([name, d, ex], i) => {
    svg += rect(PAD, y, lw, rowH, { fill: C.okSoft, stroke: C.okSoft, r: 14 });
    svg += numCircle(PAD + 46, y + rowH / 2, i + 1, { r: 24 });
    svg += text(PAD + 92, y + 46, name, { size: 27, weight: 700 });
    svg += text(PAD + 92, y + 78, d, { size: 21, fill: C.muted });
    if (linked) svg += arrow(PAD + lw + 4, y + rowH / 2, rx - 6, y + rowH / 2, { stroke: C.brand });
    svg += rect(rx, y, rw, rowH, { fill: C.brandSoft, stroke: C.brandSoft, r: 14 });
    const m = textBlock(0, 0, ex, rw - 48, { size: 22 });
    svg += textBlock(rx + 24, y + (rowH - m.height) / 2 + 21, ex, rw - 48, { size: 22 }).svg;
    y += rowH;
    if (i < rows.length - 1) {
      svg += arrow(PAD + 46, y + 2, PAD + 46, y + gap - 2);
      y += gap;
    }
  });
  return { svg, height: y - top };
};

const evidence = compose(
  { kicker: 'Reading the evidence', title: 'What each document can tell you', subtitle: 'From what you ask for to what decides coverage.' },
  (top) =>
    pairedRows(top, {
      left: 'What it tells you',
      right: 'What it does not tell you',
      lw: 620,
      rows: [
        ['Your contract', 'What you require', 'What the vendor actually bought'],
        ['Certificate (COI)', 'What was reported on one date', 'That coverage exists or has changed'],
        ['Endorsement', 'How the policy was changed', 'That it fits every job or date'],
        ['Policy', 'What is covered, with exclusions', 'How a future claim will be decided'],
      ],
    })
);

const workflow = compose(
  { kicker: 'COI workflow', title: 'From requirement to renewal', subtitle: 'The main path runs down the left. Exceptions sit beside it.' },
  (top) =>
    pairedRows(top, {
      left: 'Main path',
      right: 'If something is wrong',
      lw: 620,
      linked: true,
      rows: [
        ['Set requirements', 'By contract, project, vendor type', 'Contract unclear: risk or legal decides'],
        ['Request and collect', 'One secure link per vendor', 'No reply: remind, then escalate'],
        ['Extract the data', 'Parties, policies, dates, limits', 'Unclear: a person reads it'],
        ['Compare with the rules', 'Each policy, each project', 'Mismatch: open an exception'],
        ['Resolve exceptions', 'One owner, one due date', 'Waiver: needs a reason and an end date'],
        ['Watch renewals', 'Every policy has its own date', 'Overdue: apply the agreed hold'],
        ['Update other systems', 'Status, date and link', 'Update fails: retry and alert'],
        ['Report and keep history', 'Who decided what, and when', 'Gaps: go to the process owner'],
      ],
    })
);

const og = {
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Certificate of Insurance Management Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Collect, check and renew COIs with people deciding.', 1060, { size: 28, fill: C.muted });
    const gap = 20;
    const bw = (1060 - gap * 3) / 4;
    const boxes = [['Collect', C.secondary], ['Check', C.brandSoft], ['Resolve', C.okSoft], ['Renew', C.secondary]]
      .map(([t, f], i) => box(70 + i * (bw + gap), 470, bw, 100, t, '', { titleSize: 28, fill: f, stroke: f, center: true }))
      .join('');
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) +
      `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + sub.svg + boxes + `</svg>`
    );
  },
};

// Top-of-article image (BlogArticle.banner): no title, large words so it reads on a phone.
const banner = stageBanner(['Collect', 'Check', 'Resolve', 'Renew']);

const page = {
  slug: 'blog/certificate-of-insurance-management-automation',
  contentDir: 'content/seo-content/blog-certificate-of-insurance-management-automation-seo',
  images: [
    { file: 'evidence.webp', heading: 'What certificate of insurance management actually means', w: W, h: evidence.h, svg: evidence.svg, alt: altOf('evidence') },
    { file: 'workflow.webp', heading: 'How the automated COI workflow works', w: W, h: workflow.h, svg: workflow.svg, alt: altOf('workflow') },
    { file: 'banner.webp', heading: 'Top of the article', w: banner.w, h: banner.h, svg: banner.svg, alt: altOf('banner') },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Certificate of Insurance Management Automation, a Clickmasters guide: collect, check, resolve, renew.' },
  ],
};

export default page;
