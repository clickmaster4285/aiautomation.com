// scripts/content-images/pages/blog-feature-request-management-automation.mjs
// Diagram for the feature request management automation blog post (content/blog/feature-request-management-automation.ts).
// 1280px canvas for the article column. Nine stages from collection to closing the loop on the left, each tagged with
// who does it. On the right, what stays attached to every record, and the decisions that wait for a person.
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
  ai: ['AI suggests', C.brandSoft],
  person: ['Person', C.okSoft],
  report: ['Reporting', C.paper],
};

const workflow = compose(
  {
    kicker: 'Feature request management automation',
    title: 'Every request keeps its evidence. People decide.',
    subtitle: 'Automation collects, matches and counts. Product managers confirm, prioritize and decide.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Collect', 'Support, sales notes, surveys, reviews', 'integration'],
      ['Extract', 'Request, problem, area, workaround', 'ai'],
      ['Normalize', 'Neutral title, original words kept', 'ai'],
      ['Match duplicates', 'Exact, similar or only related', 'person'],
      ['Enrich', 'Account, plan and usage, if permitted', 'integration'],
      ['Prioritize', 'RICE or weighted scoring', 'person'],
      ['Route to backlog', 'Link or create once, after approval', 'integration'],
      ['Report', 'Counts from records, labeled summary', 'report'],
      ['Close the loop', 'Status messages, no unapproved dates', 'person'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 88;
    const gap = 16;
    const tagW = 150;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 38, t, { size: 25, weight: 700 });
      svg += text(PAD + 84, y + 69, d, { size: 19, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 21, tagW, rowH - 42, { fill, stroke: fill === C.paper ? C.border : 'none', r: 24 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 18, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    const tH = 56;
    // What stays attached (right, top).
    const kTop = rows[0].top + 40;
    const kept = ['Source system and record ID', 'The customer\u2019s own words', 'Account and date', 'Link back to the original'];
    svg += text(EX, kTop - 16, 'Kept with every record', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    kept.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    // Decisions that wait for a person (right, lower).
    const oTop = rows[4].top + 40;
    const owners = ['Merging similar requests', 'Impact, effort and weights', 'What goes on the roadmap', 'What customers are told'];
    svg += text(EX, oTop - 16, 'Waits for a person', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    owners.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[5].mid, EX - 6, rows[5].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 200, 'Count accounts, not mentions.', 'One customer asking three times is one account. Similar words can hide different needs, so a similarity score suggests a match and a person confirms it.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 200;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Feature Request Management Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From scattered customer feedback to a prioritized, traceable roadmap.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Collect', C.secondary],
      ['Match', C.brandSoft],
      ['Prioritize', C.okSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 110, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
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
  'Feature request management automation in nine stages: integration collects feedback from support, sales notes, surveys and reviews; AI suggests the extracted request, problem, product area and workaround; AI suggests a neutral title while the original words are kept; a person confirms duplicate matches, which may be exact, similar or only related; integration enriches the request with account, plan and usage where permitted; a person prioritizes with RICE or weighted scoring; integration links or creates the backlog item once, after approval; reporting counts from the records with a labeled summary; and a person closes the loop with status messages and no unapproved dates. The source system and record ID, the customer\u2019s own words, the account and date, and a link back to the original are kept with every record. Merging similar requests, impact, effort and weights, what goes on the roadmap and what customers are told wait for a person. Count accounts, not mentions.';

const page = {
  slug: 'blog/feature-request-management-automation',
  contentDir: 'content/seo-content/blog-feature-request-management-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Feature request management automation from collection to closing the loop', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Feature Request Management Automation, a Clickmasters guide: collect, match, prioritize.' },
  ],
};

export default page;
