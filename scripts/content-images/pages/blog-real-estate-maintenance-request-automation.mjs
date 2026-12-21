// scripts/content-images/pages/blog-real-estate-maintenance-request-automation.mjs
// Diagram for the maintenance request automation blog post (content/blog/<slug>.ts).
// 1280px canvas for the article column. Nine stages from tenant report to verified close on the left, each tagged with
// who does it. On the right, the reports that go to a person by phone at once, and the decisions that wait for a person.
// No statistics, vendor or company claims. Keep the `height` in the article file in sync (1920 * h / 1280).
import { C, frame, box, text, rect, pill, textBlock, numCircle, arrow, path, SERIF } from '../lib.mjs';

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
  system: ['System', C.paper],
  rules: ['Rules', C.paper],
  ai: ['AI', C.brandSoft],
  manager: ['Manager', C.okSoft],
  coordinator: ['Coordinator', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Property maintenance request automation',
    title: 'Every request gets a record. Emergencies get a person.',
    subtitle: 'Routine repairs move on rules; money, safety and judgment calls wait for the right person.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Receive the request', 'Portal, email, text or phone', 'system'],
      ['Match tenant and unit', 'Lease and property records', 'rules'],
      ['Read and classify', 'Category, area, missing details', 'ai'],
      ['Check urgency', 'Written emergency rules', 'rules'],
      ['Create the work order', 'One record, with photos', 'system'],
      ['Check the approval limit', 'Manager or owner approves', 'manager'],
      ['Assign an eligible vendor', 'Trade, insurance, acceptance', 'rules'],
      ['Schedule access and repair', 'Tenant window, entry notice', 'coordinator'],
      ['Verify, close and update', 'Tenant, owner and accounts', 'manager'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 88;
    const gap = 16;
    const tagW = 136;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 38, t, { size: 25, weight: 700 });
      svg += text(PAD + 84, y + 69, d, { size: 20, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 21, tagW, rowH - 42, { fill, stroke: fill === C.paper ? C.border : 'none', r: 24 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 19, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    // Review triggers (right, top), fed by row 4, feeding row 5.
    const tTop = rows[2].top + 10;
    const tH = 56;
    const triggers = ['Gas smell or CO alarm', 'Flooding or active leak', 'No heat, power or water', 'Fire, smoke or unsafe structure'];
    svg += text(EX, tTop - 16, 'Phoned to a person at once', { size: 22, weight: 700, fill: C.brand });
    let ty = tTop;
    triggers.forEach((k) => {
      svg += rect(EX, ty, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ty + tH / 2 + 7, k, { size: 19, weight: 700 });
      ty += tH + 8;
    });
    const gx = PAD + MW + 35;
    svg += arrow(PAD + MW + 4, rows[3].mid, EX - 6, rows[3].mid, { stroke: C.brand });
    const lastMid = ty - 8 - tH / 2;
    void lastMid; void gx; void path;
    // Fix owners (right, bottom), fed by row 7.
    const oTop = rows[5].top + 10;
    const owners = ['Cost over the approval limit', 'Extra work found on site', 'Accommodation request', 'Charging the tenant'];
    svg += text(EX, oTop - 16, 'Waits for a person', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    owners.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[5].mid, EX - 6, rows[5].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 200, 'AI reads. Rules route. People decide.', 'AI turns a tenant message into a draft category and questions. Written rules set urgency, vendor and approval path. People handle emergencies, spending above limits and anything that affects a tenant\u2019s rights.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 200;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Property Maintenance Request Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From tenant report to verified repair, across tenants, vendors and owners.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Report', C.secondary],
      ['Route', C.brandSoft],
      ['Repair', C.okSoft],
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
  'Property maintenance request automation in nine stages: the system receives the request from a portal, email, text or phone; rules match the tenant and unit against lease and property records; AI reads and classifies the request by category and area and lists missing details; rules check urgency against written emergency rules; the system creates the work order as one record with photos; a manager or owner approves when the cost is over the approval limit; rules assign an eligible vendor by trade, insurance and acceptance; a coordinator schedules access and the repair around the tenant window and entry notice; and a manager verifies, closes and updates the tenant, owner and accounts. Reports of a gas smell or carbon monoxide alarm, flooding or an active leak, no heat, power or water, or fire, smoke or an unsafe structure are phoned to a person at once. A cost over the approval limit, extra work found on site, an accommodation request or charging the tenant waits for a person. AI reads, rules route, people decide.';

const page = {
  slug: 'blog/real-estate-maintenance-request-automation',
  contentDir: 'content/seo-content/blog-real-estate-maintenance-request-automation-seo',
  images: [
    { file: 'lifecycle.webp', heading: 'A maintenance request from tenant report to verified repair', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Property Maintenance Request Automation, a Clickmasters guide: report, route, repair.' },
  ],
};

export default page;
