// scripts/content-images/pages/blog-employee-lifecycle-automation.mjs
// Diagrams for /blog/employee-lifecycle-automation (content/blog/employee-lifecycle-automation.ts).
// 1280px canvas for the article column. No statistics, no company claims, no vendor names. Keep the `height` value
// in the article file in sync (1920 * h / 1280; generate.mjs prints the files).
import { C, frame, box, text, rect, pill, textBlock, numCircle, SERIF } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

// Text block centred vertically in a row of height h starting at top.
function midText(x, top, h, str, maxW, opts) {
  const size = opts.size;
  const probe = textBlock(x, 0, str, maxW, opts);
  const first = top + (h - probe.height) / 2 + size * 0.95;
  return textBlock(x, first, str, maxW, opts).svg;
}

function compose(head, body) {
  const { top } = frame({ w: W, ...head, h: 1000 });
  const b = body(top);
  const h = Math.ceil(top + b.height + 130);
  const f = frame({ w: W, ...head, h });
  return { h, svg: () => f.svg(b.svg) };
}

// 1. The lifecycle map: ten stages, grouped by event, with who acts and what responds ---------------
const lifecycle = compose(
  {
    kicker: 'Employee lifecycle automation',
    title: 'One HR event, many systems that must respond.',
    subtitle: 'Ten stages from accepted offer to closed record, grouped by joiner, mover and leaver.',
  },
  (top) => {
    let svg = '';
    const groups = [
      {
        name: 'JOINER',
        fill: C.okSoft,
        band: C.ok,
        rows: [
          ['Accepted offer', 'HR, hiring manager', 'Recruiting tool, HR system'],
          ['Employee record created', 'HR', 'HR system: the source of truth'],
          ['Documents and policies', 'HR, new hire', 'E-signature, document storage, payroll'],
          ['Accounts and app access', 'IT', 'Identity provider, apps by role'],
          ['Device and equipment', 'IT, facilities', 'Device management, IT service desk'],
        ],
      },
      {
        name: 'MOVER',
        fill: C.secondary,
        band: C.muted,
        rows: [
          ['Role or department change', 'HR, old and new manager', 'HR system, identity, apps, approvals'],
          ['Periodic access review', 'Managers, app owners', 'Identity provider, app admin consoles'],
        ],
      },
      {
        name: 'LEAVER',
        fill: C.brandSoft,
        band: C.brand,
        rows: [
          ['Departure confirmed', 'HR, manager', 'HR system, IT service desk'],
          ['Access removed, assets back', 'IT, manager', 'Identity, apps, devices, file storage'],
          ['Final records and audit', 'HR, finance, IT', 'Payroll, HR system, audit log'],
        ],
      },
    ];
    const bandW = 54;
    const stageW = 380;
    const gap = 14;
    const restW = IW - bandW - stageW - gap * 2;
    const whoW = Math.round(restW * 0.42);
    const sysW = restW - whoW - gap;
    const rowH = 84;
    const rowGap = 8;
    let y = top;
    const xStage = PAD + bandW + gap;
    const xWho = xStage + stageW + gap;
    const xSys = xWho + whoW + gap;
    svg += text(xStage, y + 22, 'STAGE', { size: 19, weight: 700, fill: C.muted });
    svg += text(xWho, y + 22, 'WHO ACTS', { size: 19, weight: 700, fill: C.muted });
    svg += text(xSys, y + 22, 'SYSTEMS THAT RESPOND', { size: 19, weight: 700, fill: C.ok });
    y += 40;
    let n = 0;
    groups.forEach((g, gi) => {
      const gh = g.rows.length * rowH + (g.rows.length - 1) * rowGap;
      svg += rect(PAD, y, bandW, gh, { fill: g.band, stroke: 'none', r: 12 });
      const cx = PAD + bandW / 2;
      const cy = y + gh / 2;
      svg += `<text x="${cx}" y="${cy}" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-size="20" font-weight="700" fill="${C.paper}" text-anchor="middle" dominant-baseline="middle" letter-spacing="3" transform="rotate(-90 ${cx} ${cy})">${g.name}</text>`;
      g.rows.forEach(([stage, who, sys]) => {
        n += 1;
        svg += rect(xStage, y, stageW, rowH, { fill: g.fill, stroke: 'none', r: 12 });
        svg += numCircle(xStage + 34, y + rowH / 2, n, { r: 20 });
        svg += midText(xStage + 66, y, rowH, stage, stageW - 80, { size: 23, weight: 700 });
        svg += rect(xWho, y, whoW, rowH, { fill: C.paper, stroke: C.border, r: 12 });
        svg += midText(xWho + 20, y, rowH, who, whoW - 36, { size: 21, fill: C.ink });
        svg += rect(xSys, y, sysW, rowH, { fill: C.paper, stroke: C.border, r: 12 });
        svg += midText(xSys + 20, y, rowH, sys, sysW - 36, { size: 21, fill: C.ink });
        y += rowH + rowGap;
      });
      y += gi < groups.length - 1 ? 22 : 0;
    });
    y += 24;
    svg += box(PAD, y, IW, 132, 'The HR record changes once. Every system above follows it.', 'Approved event in, dated tasks and access changes out, with a log of what ran.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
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
    const title = textBlock(70, 200, 'Employee Lifecycle Automation', 1060, { size: 60, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Onboarding, role changes and offboarding, from the HR record to every system.', 1060, { size: 27, fill: C.muted });
    const y = 420;
    const items = [
      ['Joiners', C.okSoft],
      ['Movers', C.secondary],
      ['Leavers', C.brandSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 130, t, '', { titleSize: 30, fill: f, stroke: f, center: true });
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
  slug: 'blog/employee-lifecycle-automation',
  contentDir: 'content/seo-content/blog-employee-lifecycle-automation-seo',
  images: [
    { file: 'lifecycle.webp', heading: 'The ten stages of the employee lifecycle', w: W, h: lifecycle.h, svg: lifecycle.svg,
      alt: 'Employee lifecycle map: ten stages grouped as joiner, mover and leaver, showing who acts at each stage and which systems must respond, from accepted offer to final records and audit.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Employee Lifecycle Automation, a Clickmasters guide: joiners, movers and leavers.' },
  ],
};

export default page;
