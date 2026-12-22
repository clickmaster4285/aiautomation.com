// scripts/content-images/pages/blog-insurance-claims-intake-automation.mjs
// Diagram for the insurance claims intake automation post (content/blog/insurance-claims-intake-automation.ts).
// 1280px canvas for the article column. Nine intake stages on the left, each tagged with who does it. On the right,
// the conditions before handoff to an adjuster and the cases that stop for a person. Footer: intake complete is not covered.
// No statistics, vendor or company claims. Keep the `height` in the article file in sync (1920 * h / 1280).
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

const WHO = {
  integration: ['Integration', C.paper],
  ai: ['OCR and AI', C.brandSoft],
  rulesai: ['AI + rules', C.brandSoft],
  rules: ['Rules', C.paper],
  person: ['Person', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Insurance claims intake automation',
    title: 'From first notice of loss to an adjuster queue',
    subtitle: 'The workflow prepares one complete, traceable file. Authorized people decide the claim.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Capture the report', 'Portal, phone, email, agent, partner', 'integration'],
      ['Match claimant and policy', 'Policy number, then other identifiers', 'rules'],
      ['Classify the report', 'Initial category, for routing only', 'rulesai'],
      ['Collect documents', 'Photos, estimates, forms: unverified', 'ai'],
      ['Check completeness', 'Required items for the claim type', 'rules'],
      ['Request what is missing', 'Approved wording, tracked deadline', 'rulesai'],
      ['Create the claim once', 'Stable intake reference, no duplicates', 'integration'],
      ['Route to an adjuster', 'Line, region, complexity rules', 'rules'],
      ['Keep the record', 'Status, documents, every change', 'integration'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 88;
    const gap = 16;
    const tagW = 170;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 38, t, { size: 25, weight: 700 });
      svg += text(PAD + 84, y + 69, d, { size: 18, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 21, tagW, rowH - 42, { fill, stroke: fill === C.paper ? C.border : 'none', r: 24 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 17, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    const tH = 56;
    const kTop = rows[0].top + 40;
    const kept = ['One confirmed policy match', 'Required items in or requested', 'No unresolved duplicate', 'Low-confidence fields checked'];
    svg += text(EX, kTop - 16, 'Before handoff', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    kept.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[4].top + 40;
    const stops = ['Uncertain policy or identity', 'Conflicting date or details', 'Injury or sensitive document', 'Failed claims-system sync'];
    svg += text(EX, oTop - 16, 'Stops for a person', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    stops.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[4].mid, EX - 6, rows[4].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'Intake complete is not covered.', 'The workflow prepares and routes the file. Coverage, liability, acceptance and settlement are decided by authorized insurance professionals.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Insurance Claims Intake Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Capture FNOL, match the policy, collect what is missing, and route a complete file to an adjuster.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Capture', C.secondary],
      ['Prepare', C.brandSoft],
      ['Route', C.okSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 100, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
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

const WORKFLOW_ALT =
  'FNOL intake workflow in nine stages: integration captures the loss report from the portal, phone, email, agent or partner and records the receipt time; rules match the claimant and policy on policy number and secondary identifiers and link duplicate reports; rules and AI give the report an initial operational category; integration and AI collect and read documents and photos as unverified data; rules check the file against the required-item list for the claim type; AI drafts and rules send an approved-wording request for missing items and track the deadline; integration creates or updates the claim record once with a stable intake reference; rules route the file to an adjuster queue by line, region and complexity; and the record keeps status, documents, decisions and every change. Before handoff: one matched policy or a confirmed exception, every required item present or requested, no unresolved duplicate, and low-confidence fields reviewed. Stops for a person: an uncertain policy or identity match, a conflicting date, an injury or sensitive document, and a failed sync. Intake complete is not covered.';

const page = {
  slug: 'blog/insurance-claims-intake-automation',
  contentDir: 'content/seo-content/blog-insurance-claims-intake-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'FNOL intake workflow from first report to adjuster queue', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Insurance Claims Intake Automation, a Clickmasters guide: capture, prepare, route.' },
  ],
};

export default page;
