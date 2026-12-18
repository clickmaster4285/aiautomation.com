// scripts/content-images/pages/blog-vendor-onboarding-automation.mjs
// Diagrams for /blog/vendor-onboarding-automation (content/blog/vendor-onboarding-automation.ts).
// 1280px canvas for the article column. No statistics, no weights or thresholds, no vendor names, no customer data, no
// company claims. Keep the `height` value in the article file in sync (1920 * h / 1280; generate.mjs prints the files).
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

// Text block centred vertically in a row of height h starting at top.
function midText(x, top, h, str, maxW, opts) {
  const probe = textBlock(x, 0, str, maxW, opts);
  const first = top + (h - probe.height) / 2 + opts.size * 0.95;
  return textBlock(x, first, str, maxW, opts).svg;
}

// 1. The supplier onboarding gates: main path on the left, the exit paths on the right ------------
const flow = compose(
  {
    kicker: 'Vendor onboarding workflow',
    title: 'From supplier request to an active supplier record, gate by gate.',
    subtitle: 'The main path runs down the left. Each gate has a defined way out on the right.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Request and need confirmed', 'Requester, purpose, expected spend and budget owner recorded', 'Supplier may already exist', 'Matched for review; no second record is created'],
      ['Supplier classified', 'Tier set from what is supplied, spend, and data or system access', 'Tier unclear', 'Procurement decides before anything is requested'],
      ['Information collected', 'The supplier completes the form and uploads what its tier needs', 'Missing, expired or unreadable', 'Paused; the supplier gets one specific request'],
      ['Validated and verified', 'Fields checked by rule; evidence checked against its source', 'Values conflict', 'Held for a named reviewer; never auto-corrected'],
      ['Approved', 'Every reviewer the tier requires signs off', 'Rejected or conditional', 'Reason recorded; conditions tracked to a date'],
      ['Record created, then released', 'Written to the ERP blocked; released after every gate', 'Write fails', 'Retried safely and logged; no half-made record'],
    ];
    const leftW = 560;
    const gap = 30;
    const rightW = IW - leftW - gap;
    const rowH = 132;
    const rowGap = 40;
    const xR = PAD + leftW + gap;
    svg += text(PAD, top + 22, 'MAIN PATH', { size: 19, weight: 700, fill: C.ok });
    svg += text(xR, top + 22, 'WHEN THIS HAPPENS', { size: 19, weight: 700, fill: C.brand });
    let y = top + 44;
    steps.forEach(([title, detail, when, then], i) => {
      svg += rect(PAD, y, leftW, rowH, { fill: C.okSoft, stroke: 'none', r: 14 });
      svg += numCircle(PAD + 40, y + 44, i + 1, { r: 22 });
      svg += text(PAD + 78, y + 52, title, { size: 25, weight: 700 });
      svg += textBlock(PAD + 78, y + 86, detail, leftW - 100, { size: 20, fill: C.muted }).svg;
      svg += `<line x1="${PAD + leftW}" y1="${y + rowH / 2}" x2="${xR}" y2="${y + rowH / 2}" stroke="${C.brand}" stroke-width="3" stroke-dasharray="6 6"/>`;
      svg += rect(xR, y, rightW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += textBlock(xR + 24, y + 42, when, rightW - 48, { size: 21, weight: 700, fill: C.brand }).svg;
      svg += midText(xR + 24, y + 56, rowH - 64, then, rightW - 48, { size: 20, fill: C.ink });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + leftW / 2, y + 4, PAD + leftW / 2, y + rowGap - 6);
        y += rowGap;
      }
    });
    y += 34;
    svg += box(PAD, y, IW, 132, 'Submitted is not verified. Verified is not approved.', 'Automation collects, checks and routes; authorized people approve and release.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 132;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Vendor Onboarding Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Move suppliers from request to approved record, with every check kept.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Collect', C.secondary],
      ['Verify', C.okSoft],
      ['Approve', C.brandSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 120, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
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

const FLOW_ALT =
  'Vendor onboarding workflow: six gates from an internal supplier request to a released supplier record, each with its exit path: a possible existing supplier is matched for review instead of duplicated, an unclear risk tier is decided by procurement first, missing, expired or unreadable documents pause the case with one specific request, conflicting values are held for a named reviewer, rejected or conditional approvals are recorded with reasons, and a failed ERP write is retried safely and logged.';

const page = {
  slug: 'blog/vendor-onboarding-automation',
  contentDir: 'content/seo-content/blog-vendor-onboarding-automation-seo',
  images: [
    { file: 'vendor-onboarding-flow.webp', heading: 'The complete vendor onboarding automation workflow', w: W, h: flow.h, svg: flow.svg, alt: FLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Vendor Onboarding Automation, a Clickmasters guide: collect, verify, approve.' },
  ],
};

export default page;
