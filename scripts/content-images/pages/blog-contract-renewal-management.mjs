// scripts/content-images/pages/blog-contract-renewal-management.mjs
// Diagrams for the contract renewal management post (content/blog/contract-renewal-management.ts), 1280px canvas.
// 1. workflow: eight steps and who does each. 2. example: approval follows the version (fictional).
// Keep the `height` values in the article file in sync (1920-wide derivative).
import fs from 'node:fs';
import { C, frame, box, text, rect, pill, textBlock, numCircle, SERIF } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

// Alt text lives in the article so the two never drift.
const article = fs.readFileSync(new URL('../../../content/blog/contract-renewal-management.ts', import.meta.url), 'utf8');
const altOf = (name) => article.match(new RegExp(`srcSet\\('${name}'\\),\\s+alt: '([^']+)'`))[1];

function compose(head, body) {
  const { top } = frame({ w: W, ...head, h: 1000 });
  const b = body(top);
  const h = Math.ceil(top + b.height + 130);
  return { h, svg: () => frame({ w: W, ...head, h }).svg(b.svg) };
}

const WHO = { rules: ['Rules', C.paper], ai: ['AI drafts', C.secondary], person: ['Person decides', C.okSoft] };

const workflow = compose(
  {
    kicker: 'Contract renewal management',
    title: 'From reminder to verified outcome',
    subtitle: 'Eight steps, and who does each one.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    let n = 0;
    const rowH = 88;
    const tagW = 230;
    [
      ['Before the decision', [
        ['Confirm the contract record', 'Signed copy, amendments, dates, notice terms', 'person'],
        ['Open the review', 'Counted back from the notice deadline', 'rules'],
        ['Build the review packet', 'Need, performance, cost, alternatives, exit', 'ai'],
      ]],
      ['The decision', [
        ['Renew, renegotiate or end', 'With a reason and a fallback date', 'person'],
        ['Approve one exact version', 'A changed term cancels the approval', 'person'],
      ]],
      ['Carrying it out', [
        ['Sign, or give notice', 'Keep the signature or the delivery proof', 'person'],
        ['Update systems and read them back', 'Repository, purchasing, payments, access', 'rules'],
        ['Close and set the next dates', 'Only when every system matches', 'rules'],
      ]],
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
    svg += box(PAD, y, IW, 140, 'No decision by the internal cutoff? Escalate.', 'Then use the fallback agreed before talks began.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 28, subSize: 22 });
    y += 140;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Illustrative example',
    title: 'Approval follows the version',
    subtitle: 'Four versions of one fictional renewal, March and April 2027.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const row = (v, terms, result, detail, fill) => {
      const h = 190;
      svg += rect(PAD, y, IW, h, { fill: C.paper, stroke: C.border, r: 16 });
      svg += text(PAD + 30, y + 58, v, { size: 28, weight: 700, fill: C.brand });
      svg += text(PAD + IW - 30, y + 58, terms, { size: 28, weight: 700, anchor: 'end' });
      svg += rect(PAD + 24, y + 86, IW - 48, 82, { fill, stroke: 'none', r: 12 });
      svg += text(PAD + 48, y + 119, result, { size: 23, weight: 700 });
      svg += text(PAD + 48, y + 149, detail, { size: 20, fill: C.muted });
      y += h + 22;
    };
    row('Version 1', '$51,360 · 60 days notice', 'Not approved', 'A 7% increase; the team decides to renegotiate.', C.secondary);
    row('Version 2', '$49,440 · 60 days notice', 'Approved April 8', 'The approval is tied to this file only.', C.okSoft);
    row('Version 3', '$49,440 · 90 days notice', 'Signing blocked April 12', 'Same price, but the notice period changed after approval.', C.brandSoft);
    row('Version 4', '$49,440 · 60 days notice', 'Approved April 13, signed April 14', 'The original notice period is restored and approved again.', C.okSoft);
    y -= 22;
    return { svg, height: y - top };
  }
);

const og = () => {
  const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
  const title = textBlock(70, 200, 'Contract Renewal Management: Renew, Renegotiate or End', 1060, { size: 60, weight: 700, family: SERIF });
  const sub = textBlock(70, 200 + title.height + 16, 'Decide on time, approve the exact version, prove it was done.', 1060, { size: 28, fill: C.muted });
  const bw = (1060 - 60) / 4;
  const boxes = [['Review', C.secondary], ['Decide', C.okSoft], ['Approve', C.okSoft], ['Verify', C.brandSoft]]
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
  slug: 'blog/contract-renewal-management',
  contentDir: 'content/seo-content/blog-contract-renewal-management-seo',
  images: [
    { file: 'workflow.webp', heading: 'The contract renewal process in eight steps', w: W, h: workflow.h, svg: workflow.svg, alt: altOf('workflow') },
    { file: 'example.webp', heading: 'Worked example: the approval that had to be repeated', w: W, h: example.h, svg: example.svg, alt: altOf('example') },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og,
      alt: 'Contract Renewal Management, a Clickmasters guide: review, decide, approve, verify.' },
  ],
};

export default page;
