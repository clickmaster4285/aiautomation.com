// scripts/content-images/pages/blog-ai-assistant-connected-to-company-data.mjs
// Diagram for the blog post on connecting an internal AI assistant to company data (content/blog/<slug>.ts).
// 1280px canvas for the article column. Eight stages of one question, from the signed-in user to the audit log, on the
// left, each tagged with who does it. The connected systems sit on the right and feed the retrieval stage. No
// statistics, vendor or company claims. Keep the `height` in the article file in sync (1920 * h / 1280).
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
  user: ['User', C.secondary],
  rules: ['Rules', C.paper],
  ai: ['AI model', C.brandSoft],
  person: ['Approver', C.okSoft],
  flow: ['System', C.paper],
};

const workflow = compose(
  {
    kicker: 'AI assistant connected to company data',
    title: 'Each answer runs as the person who asked.',
    subtitle: 'Their access decides what the assistant can read, draft or change.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Ask while signed in', 'Company login, not a shared key', 'user'],
      ['Resolve who is asking', 'User, groups, role, region', 'rules'],
      ['Retrieve what they can see', 'Search index or live query, trimmed', 'flow'],
      ['Answer with citations', 'Only from the retrieved records', 'ai'],
      ['Propose an action', 'Read only, draft, or write', 'ai'],
      ['Check the action', 'Allowed fields, limits, approvals', 'rules'],
      ['Approve the write', 'A person confirms before it saves', 'person'],
      ['Record the audit event', 'Who, what, when, sources, outcome', 'flow'],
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
    // Connected systems on the right, feeding "Retrieve what they can see" (row 3).
    const srcTop = rows[0].top + 30;
    const sH = 62;
    const sGap = 10;
    const sources = ['Documents and files', 'CRM records', 'ERP and finance', 'Databases'];
    svg += text(EX, srcTop - 16, 'Connected systems', { size: 22, weight: 700, fill: C.brand });
    let sy = srcTop;
    sources.forEach((s) => {
      svg += rect(EX, sy, EW, sH, { fill: C.secondary, stroke: 'none', r: 12 });
      svg += text(EX + 22, sy + sH / 2 + 7, s, { size: 20, weight: 700 });
      sy += sH + sGap;
    });
    const pTop = sy + 8;
    const pH = 92;
    svg += rect(EX, pTop, EW, pH, { fill: C.brandSoft, stroke: 'none', r: 14 });
    svg += text(EX + 22, pTop + 38, 'Their permissions', { size: 22, weight: 700 });
    svg += text(EX + 22, pTop + 68, 'Synced with every change', { size: 18 });
    // sources -> permissions
    svg += arrow(EX + EW / 2, sy - sGap + 2, EX + EW / 2, pTop - 2, { stroke: C.brand });
    // permissions -> Retrieve (row 3), routed left. One path, one arrowhead.
    const midX = PAD + MW + 35;
    svg += path(`M ${EX} ${pTop + pH / 2} L ${midX} ${pTop + pH / 2} L ${midX} ${rows[2].mid} L ${PAD + MW + 6} ${rows[2].mid}`, { stroke: C.brand });
    y += 40;
    svg += box(PAD, y, IW, 200, 'The assistant never sees more than the user.', 'Retrieval is trimmed to the person who asked. Reading is the default, drafting comes next, and any write to a business system passes rules and a person before it is saved and logged.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 200;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'AI Assistant Connected to Company Data', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Documents, CRM and ERP, with each person seeing only what they already can.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Connect', C.secondary],
      ['Trim', C.brandSoft],
      ['Log', C.okSoft],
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
  'How an AI assistant connected to company data answers one question, in eight stages: the user asks while signed in with their company login, not a shared key; rules resolve who is asking, including their groups, role and region; the system retrieves only what that person can see, from a search index or a live query, trimmed to their access; the AI model answers with citations, only from the retrieved records; the AI model proposes an action that is read only, a draft or a write; rules check the action against allowed fields, limits and approvals; a person approves any write before it is saved; the system records an audit event with who asked, what happened, when, the sources used and the outcome. On the right, the connected systems (documents and files, CRM records, ERP and finance data, and databases) feed the retrieval stage through the user\'s permissions, which are synced with every change. The assistant never sees more than the user.';

const page = {
  slug: 'blog/ai-assistant-connected-to-company-data',
  contentDir: 'content/seo-content/blog-ai-assistant-connected-to-company-data-seo',
  images: [
    { file: 'lifecycle.webp', heading: 'How one question flows through the assistant', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Assistant Connected to Company Data, a Clickmasters guide: connect, trim, log.' },
  ],
};

export default page;
