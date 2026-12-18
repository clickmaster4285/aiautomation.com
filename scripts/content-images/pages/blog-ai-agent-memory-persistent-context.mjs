// scripts/content-images/pages/blog-ai-agent-memory-persistent-context.mjs
// Diagrams for /blog/ai-agent-memory-persistent-context (content/blog/ai-agent-memory-persistent-context.ts).
// 1280px canvas for the article column. Vendor-neutral: no product names, no statistics, no customer data, no company
// claims. Keep the `height` values in the article file in sync (1920 * h / 1280; generate.mjs prints the files).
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

// 1. Memory lifecycle: three stages, nine numbered steps ------------------------------------------------------------
const lifecycle = compose(
  {
    kicker: 'AI agent memory',
    title: 'The persistent memory lifecycle in nine steps.',
    subtitle: 'Nothing reaches the store without passing the policy gate, and nothing is used without a fresh check.',
  },
  (top) => {
    let svg = '';
    const stages = [
      ['WRITE PATH', C.secondary, [['Receive input', 'Message, tool result or event'], ['Spot what may matter', 'Preference, open issue, decision'], ['Extract candidates', 'Short facts, not transcripts']]],
      ['POLICY GATE', C.brandSoft, [['Validate and classify', 'Blocked data, source, confidence'], ['Apply permissions', 'Owner, scope, retention'], ['Save approved memory', 'With provenance and dates']]],
      ['READ AND MAINTAIN', C.okSoft, [['Retrieve within scope', 'Authorize first, then rank'], ['Revalidate before use', 'Check the system of record'], ['Update or delete', 'Supersede, expire, delete copies']]],
    ];
    const gap = 26;
    const colW = (IW - gap * 2) / 3;
    const stepH = 124;
    const stepGap = 22;
    let n = 1;
    let maxY = 0;
    stages.forEach(([label, fill, steps], c) => {
      const x = PAD + c * (colW + gap);
      let y = top;
      svg += text(x, y + 22, label, { size: 19, weight: 700, fill: C.brand });
      y += 44;
      steps.forEach(([t, d], i) => {
        svg += rect(x, y, colW, stepH, { fill, stroke: 'none', r: 14 });
        svg += numCircle(x + 36, y + 42, n++, { r: 20 });
        svg += textBlock(x + 68, y + 48, t, colW - 84, { size: 22, weight: 700 }).svg;
        svg += textBlock(x + 68, y + 86, d, colW - 84, { size: 18, fill: C.muted }).svg;
        y += stepH;
        if (i < steps.length - 1) {
          svg += arrow(x + colW / 2, y + 2, x + colW / 2, y + stepGap - 2);
          y += stepGap;
        }
      });
      maxY = Math.max(maxY, y);
    });
    let y = maxY + 40;
    svg += box(PAD, y, IW, 160, 'Memory is candidate context, not the record.', 'When a memory and the CRM, help desk or order system disagree, the system of record wins and the memory is superseded.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

// 2. Reference architecture -----------------------------------------------------------------------------------------
const architecture = compose(
  {
    kicker: 'AI agent memory architecture',
    title: 'Separate the write path, the store and the read path.',
    subtitle: 'Each part can be tested and audited on its own. Isolation is enforced in the data layer, not in the prompt.',
  },
  (top) => {
    let svg = '';
    let y = top;
    // Row 1: agent application
    svg += box(PAD, y, IW, 134, 'Agent application', 'Model, tools, instructions and the current conversation state (thread checkpoints)', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 19 });
    y += 134;
    const g = 40;
    const colW = (IW - g) / 2;
    const xL = PAD;
    const xR = PAD + colW + g;
    svg += arrow(xL + colW / 2, y + 4, xL + colW / 2, y + 40);
    svg += arrow(xR + colW / 2, y + 40, xR + colW / 2, y + 4);
    y += 46;
    // Row 2: write path and read path
    svg += text(xL, y + 20, 'WRITE PATH', { size: 18, weight: 700, fill: C.brand });
    svg += text(xR, y + 20, 'READ PATH', { size: 18, weight: 700, fill: C.brand });
    y += 36;
    const bh = 156;
    svg += box(xL, y, colW, bh, 'Memory extraction', 'Turns an interaction into short candidate facts', { fill: C.paper, stroke: C.border, titleSize: 23, subSize: 18 });
    svg += box(xR, y, colW, bh, 'Context assembly', 'Memory, documents and live records within a token budget', { fill: C.paper, stroke: C.border, titleSize: 23, subSize: 18 });
    y += bh;
    svg += arrow(xL + colW / 2, y + 4, xL + colW / 2, y + 30);
    svg += arrow(xR + colW / 2, y + 30, xR + colW / 2, y + 4);
    y += 34;
    svg += box(xL, y, colW, bh, 'Validation and policy layer', 'Block list, classification, owner, scope, expiry', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 23, subSize: 18 });
    svg += box(xR, y, colW, bh, 'Retrieval layer', 'Authorize the scope first, then rank by relevance and date', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 23, subSize: 18 });
    y += bh;
    svg += arrow(xL + colW / 2, y + 4, xL + colW / 2, y + 30);
    svg += arrow(xR + colW / 2, y + 30, xR + colW / 2, y + 4);
    y += 34;
    // Row 3: store and systems of record
    const storeH = 214;
    svg += arrow(xL + colW - 30, y + 4, xR + 30, y - 30);
    svg += rect(xL, y, colW, storeH, { fill: C.okSoft, stroke: 'none', r: 14 });
    svg += text(xL + 24, y + 42, 'Persistent memory store', { size: 23, weight: 700 });
    svg += textBlock(xL + 24, y + 74, 'Every record has an owner, scope, source and dates', colW - 48, { size: 18, fill: C.muted }).svg;
    svg += pill(xL + 24, y + 124, 'User scope: read and write', { size: 16, fill: C.paper }).svg;
    svg += pill(xL + 24, y + 166, 'Organization scope: read-only', { size: 16, fill: C.paper }).svg;
    svg += rect(xR, y, colW, storeH, { fill: C.paper, stroke: C.border, r: 14 });
    svg += text(xR + 24, y + 42, 'Systems of record', { size: 23, weight: 700 });
    svg += textBlock(xR + 24, y + 74, 'CRM, help desk, orders and billing. Queried live and used to revalidate memory, never copied into it.', colW - 48, { size: 18, fill: C.muted }).svg;
    svg += `<line x1="${xL + colW}" y1="${y + storeH / 2}" x2="${xR}" y2="${y + storeH / 2}" stroke="${C.brand}" stroke-width="3" stroke-dasharray="6 6"/>`;
    y += storeH + 30;
    // Row 4: monitoring and audit
    svg += box(PAD, y, IW, 134, 'Monitoring and audit', 'Every create, read, update and delete logged with who, when, which scope and which source', { fill: C.secondary, stroke: C.secondary, titleSize: 24, subSize: 19 });
    y += 134;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'AI Agent Memory', 1060, { size: 62, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Persistent context that stays scoped, checked and deletable: architecture, storage, security and tests.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Remember', C.secondary],
      ['Revalidate', C.brandSoft],
      ['Forget', C.okSoft],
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

const LIFECYCLE_ALT =
  'The persistent memory lifecycle in nine steps across three stages. Write path: receive input (a message, tool result or event), spot what may matter, extract short candidate facts rather than transcripts. Policy gate: validate and classify (blocked data, source, confidence), apply permissions (owner, scope, retention), save approved memory with provenance and dates. Read and maintain: retrieve within scope by authorizing first and ranking second, revalidate against the system of record before use, then update, expire or delete, superseding old facts and deleting derived copies. Memory is candidate context; when it disagrees with the system of record, the record wins.';
const ARCH_ALT =
  'A reference AI agent memory architecture. The agent application holds the model, tools, instructions and conversation state. On the write path, memory extraction turns an interaction into candidate facts, and a validation and policy layer applies a block list, classification, owner, scope and expiry. A persistent memory store keeps every record with an owner, scope, source and dates; user scope is read and write, organization scope is read-only. On the read path, a retrieval layer reads from the memory store, authorizes the scope first and then ranks by relevance and date, and context assembly combines memory, documents and live records within a token budget. Systems of record such as the CRM, help desk, orders and billing are queried live and used to revalidate memory, never copied into it. A monitoring and audit layer logs every create, read, update and delete.';

const page = {
  slug: 'blog/ai-agent-memory-persistent-context',
  contentDir: 'content/seo-content/blog-ai-agent-memory-persistent-context-seo',
  images: [
    { file: 'memory-lifecycle.webp', heading: 'How persistent AI agent memory works', w: W, h: lifecycle.h, svg: lifecycle.svg, alt: LIFECYCLE_ALT },
    { file: 'memory-architecture.webp', heading: 'Designing an AI agent memory architecture', w: W, h: architecture.h, svg: architecture.svg, alt: ARCH_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Agent Memory, a Clickmasters guide: remember, revalidate, forget.' },
  ],
};

export default page;
