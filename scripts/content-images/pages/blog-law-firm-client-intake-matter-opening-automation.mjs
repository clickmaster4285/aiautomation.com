// scripts/content-images/pages/blog-law-firm-client-intake-matter-opening-automation.mjs
// Diagram for the law firm client intake process post (content/blog/law-firm-client-intake-matter-opening-automation.ts).
// 1280px canvas for the article column. Eleven intake stages on the left, each tagged with who does it. On the right,
// the decisions that are never automated and the gates a person must clear. Footer: sent is not signed.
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
    kicker: 'Law firm client intake process',
    title: 'From first inquiry to opened matter',
    subtitle: 'The workflow collects, prepares, routes and records. Lawyers make every legal decision.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Capture the inquiry', 'Forms, email, phone, chat', 'integration'],
      ['Collect the minimum', 'Names, parties, matter type only', 'rules'],
      ['Normalize names', 'Variants added, duplicates flagged', 'rulesai'],
      ['Prepare the conflict search', 'Same structure every time', 'rules'],
      ['Conflict review gate', 'Decision recorded by a person', 'person'],
      ['Controlled follow-up', 'Full questions after the gate', 'rules'],
      ['Schedule the consultation', 'Book, confirm, remind', 'integration'],
      ['Draft the engagement letter', 'Approved template, lawyer approves', 'person'],
      ['Track the signature', 'Sent, signed, expired, withdrawn', 'integration'],
      ['Open the matter', 'Only when all conditions are met', 'rules'],
      ['Keep the history', 'Every decision and change', 'integration'],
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
    const kept = ['Clearing conflicts', 'Giving legal advice', 'Setting scope and fees', 'Calculating deadlines'];
    svg += text(EX, kTop - 16, 'Never automated', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    kept.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[4].top + 40;
    const stops = ['Conflict decision', 'Decision to accept', 'Engagement terms approved', 'Acceptance conditions met'];
    svg += text(EX, oTop - 16, 'Gates a person must clear', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    stops.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[4].mid, EX - 6, rows[4].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'Sent is not signed.', 'The matter opens only when the conflict decision, acceptance, executed engagement and any required retainer are all on the record.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Law Firm Client Intake Process', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From first inquiry to opened matter, with a recorded conflict decision before anything else moves.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Inquiry', C.secondary],
      ['Conflicts', C.brandSoft],
      ['Matter', C.okSoft],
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
  'Law firm intake workflow in eleven stages: integration captures inquiries from forms, email, phone and chat into one record; rules collect only the minimum fields; rules and AI normalize names and flag possible duplicates; rules assemble the conflict search; the person responsible for conflicts reviews the results and records a decision; rules run controlled follow-up for the full intake questions; integration schedules the consultation; rules fill the engagement template for a lawyer to review; integration tracks the signature status; rules create the matter only when every acceptance condition is met; and the log keeps the full history. Gates a person must clear: conflict decision, decision to accept, engagement terms approved, and acceptance conditions confirmed. Never automated: clearing conflicts, giving legal advice, setting scope and fees, and calculating deadlines. Sent is not signed.';

const page = {
  slug: 'blog/law-firm-client-intake-matter-opening-automation',
  contentDir: 'content/seo-content/blog-law-firm-client-intake-matter-opening-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Law firm intake workflow from first inquiry to opened matter', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Law Firm Client Intake Process, a Clickmasters guide: inquiry, conflicts, matter.' },
  ],
};

export default page;
