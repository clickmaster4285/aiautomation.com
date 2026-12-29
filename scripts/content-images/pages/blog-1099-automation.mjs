// scripts/content-images/pages/blog-1099-automation.mjs
// Diagrams for the 1099 automation post (content/blog/1099-automation.ts), 1280px canvas.
// 1. workflow: eight steps grouped by when they happen. 2. example: three ways to total one fictional supplier.
// Keep the `height` values in the article file in sync (1920-wide derivative).
import fs from 'node:fs';
import { C, frame, box, text, rect, pill, textBlock, numCircle, SERIF } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

// Alt text lives in the article so the two never drift.
const article = fs.readFileSync(new URL('../../../content/blog/1099-automation.ts', import.meta.url), 'utf8');
const altOf = (name) => article.match(new RegExp(`srcSet\\('${name}'\\),\\s+alt: '([^']+)'`))[1];

function compose(head, body) {
  const { top } = frame({ w: W, ...head, h: 1000 });
  const b = body(top);
  const h = Math.ceil(top + b.height + 130);
  return { h, svg: () => frame({ w: W, ...head, h }).svg(b.svg) };
}

const WHO = { rules: ['Rules', C.paper], person: ['Person confirms', C.okSoft], irs: ['IRS service', C.secondary] };

const workflow = compose(
  {
    kicker: '1099 automation',
    title: 'Do the work all year, not in January',
    subtitle: 'Eight steps from a new supplier to a filed form.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    let n = 0;
    const rowH = 88;
    const tagW = 230;
    [
      ['When a supplier is added', [
        ['Request the W-9 or W-8', 'Before the first payment', 'rules'],
        ['Check the form', 'Complete, signed, classification filled in', 'rules'],
        ['Match the name and TIN', 'A data check, not proof of identity', 'irs'],
        ['Classify the supplier', 'Reportable, exempt, foreign or unclear', 'person'],
      ]],
      ['On every payment', [
        ['Tag the payment', 'Date, amount, method and 1099 box', 'rules'],
        ['Total by TIN', 'Across all vendor records', 'rules'],
      ]],
      ['Each quarter', [['Fix gaps', 'Missing forms, mismatches, shared TINs', 'person']]],
      ['In January', [['Approve, file and store the response', 'E-file through IRIS; send supplier copies', 'person']]],
    ].forEach(([name, steps]) => {
      svg += text(PAD, y + 26, name, { size: 25, weight: 700, fill: C.brand });
      y += 44;
      steps.forEach(([t, d, who]) => {
        const [label, fill] = WHO[who];
        n += 1;
        svg += rect(PAD, y, IW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
        svg += numCircle(PAD + 46, y + rowH / 2, n, { r: 24 });
        svg += text(PAD + 94, y + 38, t, { size: 26, weight: 700 });
        svg += text(PAD + 94, y + 68, d, { size: 21, fill: C.muted });
        svg += rect(PAD + IW - tagW - 20, y + 20, tagW, rowH - 40, { fill, stroke: fill === C.paper ? C.border : 'none', r: 24 });
        svg += text(PAD + IW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 20, weight: 700, anchor: 'middle' });
        y += rowH + 14;
      });
      y += 14;
    });
    svg += box(PAD, y, IW, 140, 'No accepted form? Hold the payment.', 'The person responsible for tax decides on backup withholding.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 28, subSize: 22 });
    y += 140;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Illustrative example',
    title: 'One supplier, three totals',
    subtitle: 'A fictional sole proprietor paid through two vendor records in 2026. Threshold: $2,000.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const row = (title, sums, result, detail, fill) => {
      const h = 250;
      svg += rect(PAD, y, IW, h, { fill: C.paper, stroke: C.border, r: 16 });
      svg += text(PAD + 30, y + 46, title, { size: 26, weight: 700 });
      svg += text(PAD + 30, y + 112, sums, { size: 38, weight: 700 });
      svg += rect(PAD + 24, y + 142, IW - 48, 86, { fill, stroke: 'none', r: 12 });
      svg += text(PAD + 48, y + 177, result, { size: 23, weight: 700 });
      svg += text(PAD + 48, y + 208, detail, { size: 20, fill: C.muted });
      y += h + 24;
    };
    row('Add up the invoices', '$4,450', 'Wrong amount filed', 'Includes $1,400 paid by card and $800 paid in January 2027.', C.brandSoft);
    row('Add up each vendor record', '$1,500 and $750', 'No form filed: supplier missed', 'Each record is under $2,000, so neither is flagged.', C.brandSoft);
    row('Add up reportable payments by TIN', '$900 + $750 + $600 = $2,250', 'One correct Form 1099-NEC', 'Over the threshold, with the right amount.', C.okSoft);
    y -= 24;
    return { svg, height: y - top };
  }
);

const og = () => {
  const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
  const title = textBlock(70, 200, '1099 Automation: From W-9 Collection to Accurate Filing', 1060, { size: 60, weight: 700, family: SERIF });
  const sub = textBlock(70, 200 + title.height + 16, 'Updated for 2026 payments and 2027 IRIS filing.', 1060, { size: 28, fill: C.muted });
  const bw = (1060 - 60) / 4;
  const boxes = [['Collect', C.secondary], ['Match', C.brandSoft], ['Total', C.okSoft], ['File', C.secondary]]
    .map(([t, f], i) => box(70 + i * (bw + 20), 470, bw, 100, t, '', { titleSize: 28, fill: f, stroke: f, center: true }))
    .join('');
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
    rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) +
    `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
    p.svg + title.svg + sub.svg + boxes + `</svg>`
  );
};

const page = {
  slug: 'blog/1099-automation',
  contentDir: 'content/seo-content/blog-1099-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'How to automate the 1099 process in accounts payable', w: W, h: workflow.h, svg: workflow.svg, alt: altOf('workflow') },
    { file: 'example.webp', heading: 'Worked example: the supplier who almost got missed', w: W, h: example.h, svg: example.svg, alt: altOf('example') },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og,
      alt: '1099 Automation, a Clickmasters guide: collect, match, total, file.' },
  ],
};

export default page;
