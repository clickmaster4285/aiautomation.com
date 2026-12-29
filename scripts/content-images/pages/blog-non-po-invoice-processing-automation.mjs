// scripts/content-images/pages/blog-non-po-invoice-processing-automation.mjs
// Diagrams for the non-PO invoice post (content/blog/non-po-invoice-processing-automation.ts), 1280px canvas.
// 1. workflow: fifteen steps tagged with who performs them. 2. example: the fictional $12,000 Harbor Lane invoice.
// No statistics or company facts. Keep the `height` values in the article file in sync (1920-wide derivative).
import fs from 'node:fs';
import { C, frame, box, text, rect, pill, textBlock, numCircle, arrow, SERIF } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

// Alt text lives in the article so the two never drift.
const article = fs.readFileSync(new URL('../../../content/blog/non-po-invoice-processing-automation.ts', import.meta.url), 'utf8');
const altOf = (name) => article.match(new RegExp(`srcSet\\('${name}'\\),\\s+alt: '([^']+)'`))[1];

function compose(head, body) {
  const { top } = frame({ w: W, ...head, h: 1000 });
  const b = body(top);
  const h = Math.ceil(top + b.height + 130);
  const f = frame({ w: W, ...head, h });
  return { h, svg: () => f.svg(b.svg) };
}

const WHO = {
  rules: ['Rules', C.paper],
  ai: ['AI suggests', C.secondary],
  person: ['Person decides', C.okSoft],
  erp: ['Accounting system', C.brandSoft],
};

const workflow = compose(
  {
    kicker: 'Non-PO invoice processing',
    title: 'From an invoice with no PO to a verified posting',
    subtitle: 'Rules check, AI suggests, and people confirm ownership, uncertain coding and spending.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const groups = [
      ['Establish what arrived', [
        ['Invoice intake', 'Keep the original file unchanged', 'rules'],
        ['Classify the document', 'Non-PO, PO number left off, or PO required', 'rules'],
        ['Verify the supplier', 'Approved record, matching details', 'rules'],
        ['Detect duplicates', 'Number, date, amount, service period', 'rules'],
        ['Extract the data', 'Lines must add up to the total', 'ai'],
      ]],
      ['Build the case for approval', [
        ['Suggest GL codes', 'With a reason, then checked by rules', 'ai'],
        ['Assign cost center and entity', 'Splits must equal 100%', 'ai'],
        ['Validate the budget', 'Before approval, not after', 'rules'],
        ['Check the evidence', 'Contract or proof of service', 'rules'],
        ['Identify the business owner', 'Never guessed', 'person'],
      ]],
      ['Decide, record and prove it', [
        ['Route approval', 'By amount, category and entity', 'person'],
        ['Handle exceptions', 'Reason, owner and due date', 'person'],
        ['Post to the ERP', 'Only when every check is complete', 'erp'],
        ['Verify the posting', 'Read the record back and compare', 'erp'],
        ['Report and keep the trail', 'Every change and decision', 'rules'],
      ]],
    ];
    const rowH = 82;
    const gap = 14;
    const tagW = 230;
    let n = 0;
    groups.forEach(([name, steps]) => {
      svg += text(PAD, y + 26, name, { size: 24, weight: 700, fill: C.brand });
      y += 44;
      steps.forEach(([t, d, who], i) => {
        const [label, fill] = WHO[who];
        n += 1;
        svg += rect(PAD, y, IW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
        svg += numCircle(PAD + 44, y + rowH / 2, n, { r: 23 });
        svg += text(PAD + 90, y + 35, t, { size: 25, weight: 700 });
        svg += text(PAD + 90, y + 64, d, { size: 20, fill: C.muted });
        svg += rect(PAD + IW - tagW - 20, y + 18, tagW, rowH - 36, { fill, stroke: fill === C.paper ? C.border : 'none', r: 22 });
        svg += text(PAD + IW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 19, weight: 700, anchor: 'middle' });
        y += rowH;
        if (i < steps.length - 1) y += gap;
      });
      y += 26;
    });
    svg += box(PAD, y, IW, 136, 'Posted is not paid.', 'Payment is a separate process with its own checks and authorization.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 27, subSize: 22 });
    y += 136;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Illustrative example',
    title: 'One $12,000 invoice, three budgets',
    subtitle: 'Harbor Lane is fictional. All amounts are for illustration.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    svg += box(PAD, y, IW, 136, 'Consulting invoice: $12,000.00, no PO', 'Supplier, duplicate and contract checks passed. Split agreed in the statement of work.', { fill: C.secondary, stroke: C.secondary, titleSize: 28, subSize: 21 });
    y += 136;
    const g = 24;
    const bw = (IW - g * 2) / 3;
    const cards = [
      ['Department A', '50%', '$6,000.00', '$18,500.00 left', 'Owner approves', C.okSoft],
      ['Department B', '30%', '$3,600.00', '$9,200.00 left', 'Owner approves', C.okSoft],
      ['Department C', '20%', '$2,400.00', '$2,000.00 left', 'Over by $400.00', C.brandSoft],
    ];
    const cy = y + 60;
    cards.forEach(([name, pct, amt, left, res, fill], i) => {
      const x = PAD + i * (bw + g);
      const mid = x + bw / 2;
      svg += arrow(mid, y + 4, mid, cy - 6);
      svg += rect(x, cy, bw, 270, { fill: C.paper, stroke: C.border, r: 16 });
      svg += text(mid, cy + 42, name, { size: 24, weight: 700, anchor: 'middle' });
      svg += text(mid, cy + 84, pct, { size: 26, fill: C.muted, anchor: 'middle' });
      svg += text(mid, cy + 132, amt, { size: 36, weight: 700, anchor: 'middle' });
      svg += text(mid, cy + 172, `Budget: ${left}`, { size: 20, fill: C.muted, anchor: 'middle' });
      svg += rect(x + 20, cy + 200, bw - 40, 50, { fill, stroke: 'none', r: 25 });
      svg += text(mid, cy + 232, res, { size: 21, weight: 700, anchor: 'middle' });
    });
    y = cy + 270;
    const cMid = PAD + 2 * (bw + g) + bw / 2;
    svg += arrow(cMid, y + 4, cMid, y + 44, { stroke: C.brand });
    y += 50;
    svg += box(PAD, y, IW, 136, 'Exception: $400.00 over budget in Department C', 'The finance manager approves it and records why. The split is not changed to make it fit.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 26, subSize: 21 });
    y += 136;
    svg += arrow(W / 2, y + 4, W / 2, y + 36);
    y += 42;
    const steps = [['Finance approves', 'Not the person who coded it'], ['One bill posted', 'Three lines, $12,000.00'], ['Posting read back', 'Matches, so marked posted']];
    steps.forEach(([t, d], i) => {
      const x = PAD + i * (bw + g);
      svg += box(x, y, bw, 136, t, d, { titleSize: 25, subSize: 19, center: true });
      if (i < 2) svg += arrow(x + bw + 2, y + 68, x + bw + g - 3, y + 68);
    });
    y += 136 + 30;
    svg += box(PAD, y, IW, 136, 'Status: posted. Not paid.', 'It now waits for the payment run and its separate authorization.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 27, subSize: 21 });
    y += 136;
    return { svg, height: y - top };
  }
);

const og = {
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Non-PO Invoice Processing Automation', 1060, { size: 62, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From expense coding to controlled approval.', 1060, { size: 28, fill: C.muted });
    const gap = 20;
    const bw = (1060 - gap * 3) / 4;
    const boxes = [['Code', C.secondary], ['Allocate', C.brandSoft], ['Approve', C.okSoft], ['Verify', C.secondary]]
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

const page = {
  slug: 'blog/non-po-invoice-processing-automation',
  contentDir: 'content/seo-content/blog-non-po-invoice-processing-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'How automated non-PO invoice processing works', w: W, h: workflow.h, svg: workflow.svg, alt: altOf('workflow') },
    { file: 'example.webp', heading: 'Worked example: a shared professional services invoice', w: W, h: example.h, svg: example.svg, alt: altOf('example') },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Non-PO Invoice Processing Automation, a Clickmasters guide: code, allocate, approve, verify.' },
  ],
};

export default page;
