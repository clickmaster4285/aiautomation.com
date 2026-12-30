// scripts/content-images/pages/blog-fixed-asset-management-automation.mjs
// Diagrams for the fixed asset post (content/blog/fixed-asset-management-automation.ts), 1280px canvas.
// 1. lifecycle: seven stages, automation vs person. 2. architecture: sources, workflow layer, register, readers.
// No statistics or company facts. Keep the `height` values in the article file in sync (1920-wide derivative).
import fs from 'node:fs';
import { C, frame, box, text, rect, pill, textBlock, numCircle, arrow, SERIF, stageBanner } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

// Alt text lives in the article so the two never drift.
const article = fs.readFileSync(new URL('../../../content/blog/fixed-asset-management-automation.ts', import.meta.url), 'utf8');
const altOf = (name) => article.match(new RegExp(`srcSet\\('${name}'\\),\\s+alt: '([^']+)'`))[1];

function compose(head, body) {
  const { top } = frame({ w: W, ...head, h: 1000 });
  const b = body(top);
  const h = Math.ceil(top + b.height + 130);
  const f = frame({ w: W, ...head, h });
  return { h, svg: () => f.svg(b.svg) };
}

const lifecycle = compose(
  {
    kicker: 'Fixed asset lifecycle',
    title: 'Seven stages, one asset record',
    subtitle: 'Automation gathers evidence and updates records. People make the decisions.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const nameW = 250;
    const g = 16;
    const cw = (IW - nameW - g * 2) / 2;
    const x1 = PAD + nameW + g;
    const x2 = x1 + cw + g;
    svg += text(x1 + 24, y + 26, 'Automation', { size: 23, weight: 700, fill: C.brand });
    svg += text(x2 + 24, y + 26, 'Person decides', { size: 23, weight: 700, fill: C.ok });
    y += 44;
    const rows = [
      ['Acquire', 'Links the order, receipt and invoice', 'Approves the purchase'],
      ['Capitalize', 'Checks that the evidence is complete', 'Finance sets the accounting treatment'],
      ['Register', 'Creates the record once, reads it back', 'Approves cost and category'],
      ['Depreciate', 'Finds missing inputs before the run', 'Reviews and posts the ledger’s figures'],
      ['Transfer', 'Routes the request and effective date', 'Both managers approve'],
      ['Verify', 'Builds count lists, compares scans', 'Resolves each mismatch'],
      ['Dispose', 'Collects approval and sale or scrap proof', 'Finance approves the retirement'],
    ];
    const rowH = 104;
    const gap = 26;
    rows.forEach(([name, a, p], i) => {
      svg += rect(PAD, y, nameW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 23 });
      svg += text(PAD + 80, y + rowH / 2 + 9, name, { size: 26, weight: 700 });
      [[x1, a, C.brandSoft], [x2, p, C.okSoft]].forEach(([x, t, fill]) => {
        svg += rect(x, y, cw, rowH, { fill, stroke: fill, r: 14 });
        const m = textBlock(0, 0, t, cw - 48, { size: 23 });
        svg += textBlock(x + 24, y + (rowH - m.height) / 2 + 22, t, cw - 48, { size: 23 }).svg;
      });
      y += rowH;
      if (i < rows.length - 1) svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
      y += gap;
    });
    y += 6;
    svg += box(PAD, y, IW, 136, 'Any failed check goes to the exception queue', 'Each one gets a reason, an owner and a due date until it is closed.', { fill: C.secondary, stroke: C.secondary, titleSize: 27, subSize: 21 });
    y += 136;
    return { svg, height: y - top };
  }
);

const architecture = compose(
  {
    kicker: 'Integration architecture',
    title: 'How the systems connect',
    subtitle: 'Events come in, approved changes go to one register, and each change is confirmed.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const g = 18;
    const label = (t) => {
      svg += text(PAD, y + 24, t, { size: 23, weight: 700, fill: C.brand });
      y += 40;
    };
    label('Source systems');
    const src = [
      ['Procurement and AP', 'Orders, invoices'],
      ['Projects', 'CIP costs, handover'],
      ['Inventory, receiving', 'Receipts, serials'],
      ['Document storage', 'Forms, certificates'],
      ['HR directory', 'Custodians, leavers'],
      ['Mobile scanning', 'Location, condition'],
    ];
    const sw = (IW - g * 2) / 3;
    src.forEach(([t, d], i) => {
      svg += box(PAD + (i % 3) * (sw + g), y + Math.floor(i / 3) * (124 + g), sw, 124, t, d, { titleSize: 24, subSize: 20 });
    });
    y += 124 * 2 + g;
    svg += arrow(PAD + 370, y + 4, PAD + 370, y + 44);
    svg += text(PAD + 392, y + 32, 'Events and documents', { size: 20, fill: C.muted });
    y += 50;
    label('Workflow layer');
    const ww = 760;
    svg += rect(PAD, y, ww, 200, { fill: C.brandSoft, stroke: C.brandSoft, r: 18 });
    const jobs = ['Validate fields', 'Match, find duplicates', 'Route approvals', 'Retry failed calls', 'Write once', 'Keep the audit log'];
    jobs.forEach((t, i) => {
      const jx = PAD + 24 + (i % 2) * 364;
      const jy = y + 22 + Math.floor(i / 2) * 54;
      svg += rect(jx, jy, 348, 46, { fill: C.paper, stroke: 'none', r: 10 });
      svg += text(jx + 18, jy + 31, t, { size: 22, weight: 700 });
    });
    svg += arrow(PAD + ww + 4, y + 100, PAD + ww + 56, y + 100, { stroke: C.brand });
    svg += box(PAD + ww + 62, y, IW - ww - 62, 200, 'Exception queue', 'Named owner, reason and due date', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 200;
    svg += arrow(PAD + 200, y + 4, PAD + 200, y + 54);
    svg += text(PAD + 222, y + 37, 'Approved change', { size: 20, fill: C.muted });
    svg += arrow(PAD + 560, y + 54, PAD + 560, y + 4, { stroke: C.ok });
    svg += text(PAD + 582, y + 37, 'Read back to confirm', { size: 20, fill: C.ok, weight: 700 });
    y += 62;
    label('Financial record');
    svg += box(PAD, y, IW, 132, 'ERP fixed asset register', 'Holds cost and books, and calculates depreciation.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 28, subSize: 22 });
    y += 132;
    svg += arrow(PAD + 370, y + 4, PAD + 370, y + 44);
    svg += text(PAD + 392, y + 32, 'Read only', { size: 20, fill: C.muted });
    y += 50;
    label('Readers');
    [['Reporting', 'KPIs and exceptions'], ['Month-end close', 'Register to ledger'], ['Auditors', 'Evidence and history']].forEach(([t, d], i) => {
      svg += box(PAD + i * (sw + g), y, sw, 124, t, d, { titleSize: 24, subSize: 20 });
    });
    y += 124;
    return { svg, height: y - top };
  }
);

const og = {
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Fixed Asset Management Automation', 1060, { size: 62, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From acquisition to disposal, with people in control.', 1060, { size: 28, fill: C.muted });
    const gap = 20;
    const bw = (1060 - gap * 3) / 4;
    const boxes = [['Acquire', C.secondary], ['Register', C.brandSoft], ['Verify', C.okSoft], ['Dispose', C.secondary]]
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
const banner = stageBanner(['Acquire', 'Register', 'Verify', 'Dispose']);

const page = {
  slug: 'blog/fixed-asset-management-automation',
  contentDir: 'content/seo-content/blog-fixed-asset-management-automation-seo',
  images: [
    { file: 'lifecycle.webp', heading: 'What is fixed asset management automation?', w: W, h: lifecycle.h, svg: lifecycle.svg, alt: altOf('lifecycle') },
    { file: 'architecture.webp', heading: 'Integration architecture for fixed asset software', w: W, h: architecture.h, svg: architecture.svg, alt: altOf('architecture') },
    { file: 'banner.webp', heading: 'Top of the article', w: banner.w, h: banner.h, svg: banner.svg, alt: altOf('banner') },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Fixed Asset Management Automation, a Clickmasters guide: acquire, register, verify, dispose.' },
  ],
};

export default page;
