// scripts/content-images/pages/blog-manufacturing-production-rescheduling-automation.mjs
// Diagrams for the production rescheduling post (content/blog/manufacturing-production-rescheduling-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: sixteen steps from a reported disruption to a recorded result, each tagged with who or what performs it;
//    on the right, what AI prepares, what planning logic calculates and what authorized people decide.
// 2. example: four hypothetical orders after one machine breakdown at a fictional machine shop (same figures as the
//    article table): original slot, action, revised slot and approval.
// No statistics, vendor or company claims. Keep the `height` values in the article file in sync (1920 * h / 1280).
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
  ai: ['AI', C.secondary],
  planning: ['Planning logic', C.brandSoft],
  integration: ['Integration', C.paper],
  workflow: ['Workflow', C.paper],
  person: ['People', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Production rescheduling',
    title: 'From a reported disruption to one approved plan',
    subtitle: 'Planning logic calculates. AI summarizes and drafts. Authorized people decide. The schedule owner confirms.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Detect the disruption', 'From an approved operational source', 'integration'],
      ['Create one disruption record', 'Unique ID; duplicates link to it', 'workflow'],
      ['Identify affected orders', 'Operations on the resource or material', 'workflow'],
      ['Retrieve the current schedule', 'From the owning system, with read time', 'integration'],
      ['Check constraints', 'Machines, labor, material, capacity', 'planning'],
      ['Follow dependent operations', 'Routings and parent orders', 'planning'],
      ['Estimate delivery risk', 'Projected finish against due date', 'planning'],
      ['Generate feasible options', 'Approved planning logic only', 'planning'],
      ['Compare the options', 'Protected, delayed, moved, assumed', 'planning'],
      ['Present impact to the planner', 'One summary, sources shown', 'ai'],
      ['Approve one change', 'By the authority rules', 'person'],
      ['Update the schedule owner', 'Once, keyed by the disruption ID', 'integration'],
      ['Synchronize connected systems', 'MES, inventory, maintenance, labor', 'integration'],
      ['Notify affected teams', 'What changed for each team', 'ai'],
      ['Monitor execution', 'And the assumption behind the decision', 'workflow'],
      ['Record the result', 'Original plan, reason, approval, outcome', 'workflow'],
    ];
    const MW = 690;
    const EX = PAD + MW + 50;
    const EW = PAD + IW - EX;
    const rowH = 78;
    const gap = 12;
    const tagW = 190;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 33, t, { size: 21, weight: 700 });
      svg += text(PAD + 84, y + 60, d, { size: 16, fill: C.muted });
      svg += rect(PAD + MW - tagW - 18, y + 19, tagW, rowH - 38, { fill, stroke: fill === C.paper ? C.border : 'none', r: 20 });
      svg += text(PAD + MW - tagW / 2 - 18, y + rowH / 2 + 6, label, { size: 16, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    const tH = 54;
    const group = (title, color, fill, items, startTop) => {
      let gy = startTop;
      let g = text(EX, gy - 16, title, { size: 21, weight: 700, fill: color });
      items.forEach((k) => {
        g += rect(EX, gy, EW, tH, { fill, stroke: 'none', r: 12 });
        g += text(EX + 14, gy + tH / 2 + 6, k, { size: 16, weight: 700 });
        gy += tH + 8;
      });
      return { g, end: gy };
    };
    const ai = group('AI prepares', C.brand, C.secondary, ['Summarizes reports', 'Extracts dates from emails', 'Explains conflicts', 'Drafts notifications'], rows[1].top + 20);
    const pl = group('Planning logic calculates', C.brand, C.brandSoft, ['Finite capacity', 'Routing and setups', 'Material and fixtures', 'Feasible options'], Math.max(ai.end + 50, rows[5].top));
    const pe = group('Authorized people decide', C.ok, C.okSoft, ['Which option runs', 'Priority trade-offs', 'Customer date changes'], Math.max(pl.end + 50, rows[10].top));
    svg += ai.g + pl.g + pe.g;
    y = Math.max(y, pe.end) + 40;
    svg += box(PAD, y, IW, 170, 'An approved change is not a changed schedule.', 'It is complete when the owning system shows it, the read-back matches, and the teams who execute it have it.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Hypothetical machine breakdown',
    title: 'MC-04 down Tuesday 07:10, back Wednesday 15:00 (estimate)',
    subtitle: 'Harbor Ridge Machining is fictional. Orders, times and machines are illustrative, not a client result.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const cases = [
      {
        name: 'WO-5512 · priority A · ships Thursday',
        rows: [
          ['Original', 'MC-04, Tue 07:00–13:00'],
          ['Action', 'Move to MC-02 (qualified program, material on hand)'],
          ['Revised', 'MC-02, Tue 08:00–14:00; CMM 16:00 instead of 15:00'],
          ['Approval', 'Production manager'],
        ],
        tag: ['Moved', C.okSoft],
      },
      {
        name: 'WO-5520 · priority C · stock replenishment',
        rows: [
          ['Original', 'MC-02, Tue 07:00–15:00'],
          ['Action', 'Displaced; second shift, bar stock on hand'],
          ['Revised', 'MC-02, Tue 14:00–22:00'],
          ['Approval', 'Planner'],
        ],
        tag: ['Moved', C.okSoft],
      },
      {
        name: 'WO-5517 · priority B · ships Monday',
        rows: [
          ['Original', 'MC-04, Tue 13:00–21:00'],
          ['Action', 'MC-02 rejected: half the castings until Wed 10:00'],
          ['Revised', 'MC-04, Thu 07:00–15:00; ship date still met'],
          ['Approval', 'Planner'],
        ],
        tag: ['Resequenced', C.brandSoft],
      },
      {
        name: 'WO-5524 · priority A · ships Friday',
        rows: [
          ['Original', 'MC-04, Wed 07:00–15:00'],
          ['Action', 'Fixture fits MC-04 only; wait for the repair'],
          ['Revised', 'MC-04, Wed 16:00–24:00; at risk if repair slips'],
          ['Approval', 'Production manager, re-review Wed 15:00'],
        ],
        tag: ['At risk', C.secondary],
      },
    ];
    cases.forEach((c) => {
      const h = 64 + c.rows.length * 40 + 20;
      svg += rect(PAD, y, IW, h, { fill: C.paper, stroke: C.border, r: 14 });
      svg += text(PAD + 24, y + 42, c.name, { size: 21, weight: 700 });
      const [label, fill] = c.tag;
      svg += rect(PAD + IW - 24 - 170, y + 18, 170, 38, { fill, stroke: 'none', r: 19 });
      svg += text(PAD + IW - 24 - 85, y + 43, label, { size: 16, weight: 700, anchor: 'middle' });
      let ry = y + 64;
      c.rows.forEach(([k, v]) => {
        svg += text(PAD + 24, ry + 26, k, { size: 17, weight: 700, fill: C.muted });
        svg += text(PAD + 150, ry + 26, v, { size: 18 });
        ry += 40;
      });
      y += h + 20;
    });
    y += 20;
    svg += box(PAD, y, IW, 170, 'Feasible first, then approved, then synchronized.', 'Each move was checked for machine, fixture, material and labor before approval, and written once to the planning system.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Manufacturing Production Rescheduling', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From an unexpected disruption to one approved, synchronized schedule.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Scope', C.secondary],
      ['Decide', C.brandSoft],
      ['Synchronize', C.okSoft],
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
  'Production rescheduling workflow in sixteen steps: a disruption is detected from an approved source and given one record with a unique ID; affected orders are identified; the current schedule is read from the owning system; machine, labor, material and capacity constraints are checked; dependent operations are followed; delivery risk is estimated; approved planning logic generates feasible options, which are compared; the impact is presented to the planner; an authorized person approves one change; the schedule owner is updated once, keyed by the disruption ID; connected systems are synchronized; affected teams are notified; execution is monitored; and the original plan, reason, approval and outcome are recorded. AI summarizes reports, extracts dates, explains conflicts and drafts notifications. Planning logic calculates capacity, routing, setups, material and feasible options. Authorized people decide which option runs, priority trade-offs and customer date changes. An approved change is not a changed schedule until the owning system shows it and the read-back matches.';

const EXAMPLE_ALT =
  'Hypothetical machine breakdown at the fictional Harbor Ridge Machining: MC-04 is down from Tuesday 07:10 with an estimated return on Wednesday at 15:00. WO-5512, priority A shipping Thursday, moves to MC-02 on Tuesday 08:00 to 14:00, with its CMM inspection moved to 16:00, approved by the production manager. WO-5520, a priority C stock order displaced on MC-02, runs on second shift Tuesday 14:00 to 22:00 with bar stock on hand, approved by the planner. WO-5517, priority B shipping Monday, could not move to MC-02 because only half its castings are on hand until Wednesday 10:00, so it runs on MC-04 Thursday 07:00 to 15:00 and still meets its ship date. WO-5524, priority A shipping Friday, needs a fixture that only fits MC-04, so it runs Wednesday 16:00 to 24:00 and is flagged at risk if the repair slips, with a re-review at 15:00 on Wednesday.';

const page = {
  slug: 'blog/manufacturing-production-rescheduling-automation',
  contentDir: 'content/seo-content/blog-manufacturing-production-rescheduling-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'How an automated production rescheduling process works', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'example.webp', heading: 'Practical example: production rescheduling after a machine breakdown', w: W, h: example.h, svg: example.svg, alt: EXAMPLE_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Manufacturing Production Rescheduling, a Clickmasters guide: scope, decide, synchronize.' },
  ],
};

export default page;
