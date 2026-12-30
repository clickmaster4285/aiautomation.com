// scripts/content-images/pages/blog-customer-complaint-management-automation.mjs
// Diagrams for the complaint management post (content/blog/customer-complaint-management-automation.ts), 1280px canvas.
// 1. lifecycle: eight stages with the exception path beside each. 2. architecture: channels, workflow, case, systems.
// No statistics or company facts. Keep the `height` values in the article file in sync (1920-wide derivative).
import fs from 'node:fs';
import { C, frame, box, text, rect, pill, textBlock, numCircle, arrow, SERIF, stageBanner } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

// Alt text lives in the article so the two never drift.
const article = fs.readFileSync(new URL('../../../content/blog/customer-complaint-management-automation.ts', import.meta.url), 'utf8');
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
    kicker: 'Complaint lifecycle',
    title: 'One complaint, from intake to learning',
    subtitle: 'The main path runs down the left. The exception path sits beside it.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const lw = 620;
    const ax = 56;
    const rx = PAD + lw + ax;
    const rw = IW - lw - ax;
    svg += text(PAD, y + 26, 'Main path', { size: 23, weight: 700, fill: C.ok });
    svg += text(rx, y + 26, 'If something is wrong', { size: 23, weight: 700, fill: C.brand });
    y += 44;
    const rows = [
      ['Intake', 'One case per complaint', 'Details missing: ask, keep it open'],
      ['Classify', 'Confirm type, product, order', 'Uncertain match: a person decides'],
      ['Assess severity', 'Impact, safety, money, repeats', 'Safety or legal signal: a person at once'],
      ['Assign', 'One owner, department tasks', 'No reply from a team: escalate'],
      ['Investigate', 'Collect evidence, find the cause', 'Facts conflict: stay open'],
      ['Resolve', 'Propose a remedy', 'Above the limit: send for approval'],
      ['Respond and close', 'Explain, confirm it was done', 'Disagreement or new evidence: reopen'],
      ['Learn', 'Review causes and trends', 'Cause recurs: separate corrective action'],
    ];
    const rowH = 104;
    const gap = 28;
    rows.forEach(([name, d, ex], i) => {
      svg += rect(PAD, y, lw, rowH, { fill: C.okSoft, stroke: C.okSoft, r: 14 });
      svg += numCircle(PAD + 46, y + rowH / 2, i + 1, { r: 24 });
      svg += text(PAD + 92, y + 46, name, { size: 27, weight: 700 });
      svg += text(PAD + 92, y + 78, d, { size: 21, fill: C.muted });
      svg += arrow(PAD + lw + 4, y + rowH / 2, rx - 6, y + rowH / 2, { stroke: C.brand });
      svg += rect(rx, y, rw, rowH, { fill: C.brandSoft, stroke: C.brandSoft, r: 14 });
      const m = textBlock(0, 0, ex, rw - 48, { size: 22 });
      svg += textBlock(rx + 24, y + (rowH - m.height) / 2 + 21, ex, rw - 48, { size: 22 }).svg;
      y += rowH;
      if (i < rows.length - 1) svg += arrow(PAD + 46, y + 2, PAD + 46, y + gap - 2);
      y += i < rows.length - 1 ? gap : 0;
    });
    return { svg, height: y - top };
  }
);

const architecture = compose(
  {
    kicker: 'Integration architecture',
    title: 'One master case, many connected systems',
    subtitle: 'Uncertain cases go to a person. Approved actions are confirmed.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const g = 18;
    const label = (t) => {
      svg += text(PAD, y + 24, t, { size: 23, weight: 700, fill: C.brand });
      y += 40;
    };
    const down = (t) => {
      svg += arrow(PAD + 370, y + 4, PAD + 370, y + 44);
      svg += text(PAD + 392, y + 32, t, { size: 20, fill: C.muted });
      y += 50;
    };
    const sw = (IW - g * 2) / 3;
    const chips = (list, h) => {
      list.forEach((t, i) => {
        const x = PAD + (i % 3) * (sw + g);
        const cy = y + Math.floor(i / 3) * (h + g);
        svg += rect(x, cy, sw, h, { fill: C.paper, stroke: C.border, r: 14 });
        svg += text(x + sw / 2, cy + h / 2 + 8, t, { size: 23, weight: 700, anchor: 'middle' });
      });
      y += Math.ceil(list.length / 3) * (h + g) - g;
    };
    label('Channels');
    chips(['Email', 'Forms and portal', 'Phone, contact center', 'Chat, messaging', 'Social media', 'Staff reports'], 80);
    down('Events and messages');
    label('Workflow layer');
    const ww = 760;
    svg += rect(PAD, y, ww, 200, { fill: C.brandSoft, stroke: C.brandSoft, r: 18 });
    ['Match the customer', 'Validate fields', 'Apply the rules', 'Get AI suggestions', 'Retry safely', 'Write the audit log'].forEach((t, i) => {
      const jx = PAD + 24 + (i % 2) * 364;
      const jy = y + 22 + Math.floor(i / 2) * 54;
      svg += rect(jx, jy, 348, 46, { fill: C.paper, stroke: 'none', r: 10 });
      svg += text(jx + 18, jy + 31, t, { size: 22, weight: 700 });
    });
    svg += arrow(PAD + ww + 4, y + 100, PAD + ww + 56, y + 100, { stroke: C.brand });
    svg += box(PAD + ww + 62, y, IW - ww - 62, 200, 'Human review', 'Uncertain matches and every risk flag', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 200;
    down('Checked data');
    label('Master record');
    svg += box(PAD, y, IW, 132, 'Complaint case', 'Owner, severity, clocks, tasks, evidence, decisions', { fill: C.okSoft, stroke: C.okSoft, titleSize: 28, subSize: 22 });
    y += 132;
    svg += arrow(PAD + 200, y + 4, PAD + 200, y + 54);
    svg += text(PAD + 222, y + 37, 'Approved action', { size: 20, fill: C.muted });
    svg += arrow(PAD + 560, y + 54, PAD + 560, y + 4, { stroke: C.ok });
    svg += text(PAD + 582, y + 37, 'Records and confirmation', { size: 20, fill: C.ok, weight: 700 });
    y += 62;
    label('Connected systems');
    chips(['CRM', 'Orders and ERP', 'Billing and finance', 'Product records', 'Quality records', 'Reporting'], 80);
    return { svg, height: y - top };
  }
);

const og = {
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Customer Complaint Management Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'One case, one owner, one clear answer.', 1060, { size: 28, fill: C.muted });
    const gap = 20;
    const bw = (1060 - gap * 3) / 4;
    const boxes = [['Intake', C.secondary], ['Investigate', C.brandSoft], ['Resolve', C.okSoft], ['Learn', C.secondary]]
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
const banner = stageBanner(['Intake', 'Investigate', 'Resolve', 'Learn']);

const page = {
  slug: 'blog/customer-complaint-management-automation',
  contentDir: 'content/seo-content/blog-customer-complaint-management-automation-seo',
  images: [
    { file: 'lifecycle.webp', heading: 'The complaint handling workflow at a glance', w: W, h: lifecycle.h, svg: lifecycle.svg, alt: altOf('lifecycle') },
    { file: 'architecture.webp', heading: 'Integrations and architecture', w: W, h: architecture.h, svg: architecture.svg, alt: altOf('architecture') },
    { file: 'banner.webp', heading: 'Top of the article', w: banner.w, h: banner.h, svg: banner.svg, alt: altOf('banner') },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Customer Complaint Management Automation, a Clickmasters guide: intake, investigate, resolve, learn.' },
  ],
};

export default page;
