// scripts/content-images/pages/blog-ai-security-questionnaire-automation.mjs
// Diagram for /blog/ai-security-questionnaire-automation (content/blog/ai-security-questionnaire-automation.ts).
// 1280px canvas for the article column. Main path on the left, exception loop on the right: a gap, expired evidence
// or a contradiction goes to the document owner and back through retrieval and checks; it never skips approval.
// No statistics, no vendor names, no customer data, no company claims. Keep the `height` value in the article file
// in sync (1920 * h / 1280; generate.mjs prints the files).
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
  rules: ['Workflow', C.paper],
  person: ['Person', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'AI security questionnaire automation',
    title: 'From questionnaire to approved response.',
    subtitle: 'AI reads and drafts. Owners and reviewers decide. Open questions loop back.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Receive', 'Log file, deadline, deal, NDA', 'rules'],
      ['Extract', 'Questions, IDs, tabs, formats', 'ai'],
      ['Classify', 'Topic, type and reviewer', 'ai'],
      ['Retrieve', 'Current, approved, permitted', 'ai'],
      ['Draft', 'Answer with its source', 'ai'],
      ['Check', 'Gaps, expiry, conflicts', 'rules'],
      ['Approve', 'Named reviewer; legal for commitments', 'person'],
      ['Submit', 'Customer format; record it', 'person'],
    ];
    const MW = 700;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 92;
    const gap = 18;
    const tagW = 130;
    const mids = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 40, t, { size: 25, weight: 700 });
      svg += text(PAD + 84, y + 72, d, { size: 20, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 22, tagW, rowH - 44, { fill, stroke: who === 'rules' ? C.border : 'none', r: 24 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 20, weight: 700, anchor: 'middle' });
      mids.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    // Exception loop beside steps 4 to 6: check (6) -> flagged -> owner -> re-review -> retrieve (4).
    const ex = [
      [mids[5].top, 'Flagged', 'Missing, expired or conflicting', C.brandSoft],
      [mids[4].top, 'Document owner', 'Updates evidence or clarifies', C.brandSoft],
      [mids[3].top, 'Re-review', 'Back through retrieval and checks', C.brandSoft],
    ];
    ex.forEach(([ey, t, d, f]) => {
      svg += rect(EX, ey, EW, rowH, { fill: f, stroke: 'none', r: 14 });
      svg += text(EX + 24, ey + 40, t, { size: 23, weight: 700 });
      svg += text(EX + 24, ey + 70, d, { size: 18, fill: C.ink });
    });
    svg += arrow(PAD + MW + 4, mids[5].mid, EX - 6, mids[5].mid, { stroke: C.brand });
    svg += arrow(EX + EW / 2, mids[5].top - 2, EX + EW / 2, mids[4].top + rowH + 2, { stroke: C.brand });
    svg += arrow(EX + EW / 2, mids[4].top - 2, EX + EW / 2, mids[3].top + rowH + 2, { stroke: C.brand });
    svg += arrow(EX - 4, mids[3].mid, PAD + MW + 6, mids[3].mid, { stroke: C.brand });
    svg += text(EX, mids[2].mid + 20, 'Exception path', { size: 22, weight: 700, fill: C.brand });
    y += 40;
    svg += box(PAD, y, IW, 170, 'Open questions never reach the customer.', 'An unsupported, expired or conflicting answer stays open until its owner resolves it and a reviewer approves it. A confidence score is not approval.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'AI Security Questionnaire Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Draft from approved evidence, flag what cannot be proven, and let people approve every claim.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Evidence', C.secondary],
      ['Draft', C.brandSoft],
      ['Approve', C.okSoft],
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
  'The AI security questionnaire automation workflow: receive the questionnaire; extract each question with its ID and answer format; classify it by topic and type; retrieve current approved evidence; draft an answer that cites its source; check evidence and contradictions; a named reviewer approves; return the approved response in the customer’s format and record it. Exception path: missing or outdated evidence goes to the document owner, who updates it or clarifies, and the question is reviewed again. Unresolved questions cannot reach the final response.';

const page = {
  slug: 'blog/ai-security-questionnaire-automation',
  contentDir: 'content/seo-content/blog-ai-security-questionnaire-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The AI security questionnaire automation workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Security Questionnaire Automation, a Clickmasters guide: evidence, draft, approve.' },
  ],
};

export default page;
