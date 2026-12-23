// scripts/content-images/pages/blog-supplier-purchase-order-acknowledgement-automation.mjs
// Diagrams for the supplier PO acknowledgement post (content/blog/supplier-purchase-order-acknowledgement-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: seventeen steps from a new supplier response to a verified, communicated commitment, each tagged with
//    who or what performs it; on the right, what AI prepares and what buyers decide. Separates a proposed supplier
//    change from an approved PO amendment.
// 2. example: one hypothetical four-line PO and the supplier's acknowledgement (same figures as the article).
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
  rules: ['Rules', C.paper],
  integration: ['Integration', C.paper],
  workflow: ['Workflow', C.paper],
  person: ['People', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Purchase order acknowledgement',
    title: 'From supplier response to verified commitment',
    subtitle: 'Integration captures it. Rules compare it. AI helps read it. Buyers approve every commercial change.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Detect a new acknowledgement', 'EDI, email, PDF, spreadsheet, portal or API', 'integration'],
      ['Capture from an approved channel', 'Original kept unchanged', 'integration'],
      ['Identify supplier and PO', 'Exact references first', 'rules'],
      ['Retrieve the current PO version', 'The latest authorized revision', 'integration'],
      ['Extract header and lines', 'Structured data or document reading', 'ai'],
      ['Normalize the values', 'Items, units, dates, references', 'rules'],
      ['Match lines to PO lines', 'Line number, item, then review', 'rules'],
      ['Compare the terms', 'Quantity, price, date, unit, ship-to', 'rules'],
      ['Classify each line', 'Accepted, changed, partial, rejected, unclear', 'rules'],
      ['Apply tolerances', 'From your purchasing policy', 'rules'],
      ['Route discrepancies', 'To the buyer who owns the PO', 'workflow'],
      ['Ask the supplier to clarify', 'One open request per question', 'workflow'],
      ['Authorize commercial changes', 'Accept, reject or negotiate', 'person'],
      ['Update the ERP after approval', 'Once, against the right PO version', 'integration'],
      ['Verify what the ERP saved', 'Read values and status back', 'rules'],
      ['Notify planning and receiving', 'Confirmed dates and quantities', 'workflow'],
      ['Keep the audit history', 'Every version and decision', 'workflow'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 76;
    const gap = 12;
    const tagW = 170;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 32, t, { size: 22, weight: 700 });
      svg += text(PAD + 84, y + 59, d, { size: 17, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 18, tagW, rowH - 36, { fill, stroke: fill === C.paper ? C.border : 'none', r: 20 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 6, label, { size: 16, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    const tH = 56;
    const kTop = rows[3].top + 20;
    const ai = ['Reads PDF and email layouts', 'Maps supplier field labels', 'Suggests uncertain line matches', 'Summarizes changes for the buyer', 'Drafts clarification requests'];
    svg += text(EX, kTop - 16, 'AI prepares', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    ai.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 16, ky + tH / 2 + 7, k, { size: 17, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[10].top + 10;
    const people = ['Price above tolerance', 'Reduced or split quantity', 'Later delivery date', 'Substituted items', 'Rejected lines'];
    svg += text(EX, oTop - 16, 'Buyers decide', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    people.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 16, oy + tH / 2 + 7, o, { size: 17, weight: 700 });
      oy += tH + 8;
    });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'A supplier’s change is a proposal, not a PO amendment.', 'The PO changes only after an authorized buyer approves it, and only counts once the ERP shows the approved values.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Hypothetical acknowledgement',
    title: 'One PO, four different answers',
    subtitle: 'Harlan Pump Works, Ridgefield Industrial Supply and PO 4500-2217 are fictional. Figures are illustrative.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const cases = [
      {
        name: 'Line 1 · Shaft seal SS-220',
        rows: [
          ['Ordered', '500 EA at $4.80, needed March 10'],
          ['Confirmed', '500 EA at $4.80, March 10'],
          ['Result', 'No difference; recorded automatically'],
        ],
        tag: ['Confirmed', C.okSoft],
      },
      {
        name: 'Line 2 · Ball bearing 6205-2RS',
        rows: [
          ['Ordered', '1,200 EA, needed March 10'],
          ['Confirmed', '800 EA March 10; 400 with no date'],
          ['Result', 'Planner short for week 11; buyer asks for a date'],
        ],
        tag: ['Partly confirmed', C.brandSoft],
      },
      {
        name: 'Line 3 · Hydraulic fitting HF-12',
        rows: [
          ['Ordered', '300 EA at $7.40 (contract price)'],
          ['Confirmed', '300 EA at $7.95, $165 more on the line'],
          ['Result', 'Over the 2% tolerance; buyer disputes; revised at $7.40'],
        ],
        tag: ['Confirmed after revision', C.okSoft],
      },
      {
        name: 'Line 4 · Gasket kit GK-9',
        rows: [
          ['Ordered', '150 EA, needed March 10'],
          ['Confirmed', '150 EA, promised March 24'],
          ['Result', 'Planner reschedules; buyer approves the new date'],
        ],
        tag: ['Confirmed, new date', C.okSoft],
      },
    ];
    cases.forEach((c) => {
      const h = 64 + c.rows.length * 40 + 20;
      svg += rect(PAD, y, IW, h, { fill: C.paper, stroke: C.border, r: 14 });
      svg += text(PAD + 24, y + 42, c.name, { size: 21, weight: 700 });
      const [label, fill] = c.tag;
      const tw = 270;
      svg += rect(PAD + IW - 24 - tw, y + 18, tw, 38, { fill, stroke: 'none', r: 19 });
      svg += text(PAD + IW - 24 - tw / 2, y + 43, label, { size: 16, weight: 700, anchor: 'middle' });
      let ry = y + 64;
      c.rows.forEach(([k, v]) => {
        svg += text(PAD + 24, ry + 26, k, { size: 17, weight: 700, fill: C.muted });
        svg += text(PAD + 160, ry + 26, v, { size: 18 });
        ry += 40;
      });
      y += h + 20;
    });
    y += 20;
    svg += box(PAD, y, IW, 170, '“Acknowledged” is not the same as “confirmed as ordered”.', 'Three of four lines differ from the PO. Each needs its own owner, decision and recorded status.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Supplier PO Acknowledgement Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Compare every supplier confirmation with the PO before it reaches planning.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Capture', C.secondary],
      ['Compare', C.brandSoft],
      ['Approve', C.okSoft],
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
  'Supplier purchase order acknowledgement workflow: seventeen steps from detecting a new acknowledgement and capturing it from an approved channel, through identifying the supplier and PO, retrieving the current PO version, extracting header and line data, normalizing values, matching and comparing lines, classifying each line and applying tolerances, to routing discrepancies to the buyer, asking the supplier to clarify, authorizing commercial changes, updating the ERP once after approval, reading the saved values back, notifying planning and receiving and keeping the audit history. AI reads layouts, maps labels, suggests uncertain matches and drafts summaries and requests; buyers decide price, quantity, date, substitution and rejection changes. A supplier change is a proposal until an authorized buyer approves it and the ERP shows the approved values.';

const EXAMPLE_ALT =
  'One PO, four different answers: on fictional PO 4500-2217 from Harlan Pump Works to Ridgefield Industrial Supply, line 1 is confirmed exactly as ordered; line 2 is confirmed for 800 of 1,200 bearings with no date for the remaining 400, so the buyer asks for a date; line 3 is confirmed at $7.95 against a $7.40 contract price, $165 more and over a 2% tolerance, so the buyer disputes it and the supplier sends a revised acknowledgement at $7.40; line 4 is promised for March 24 instead of March 10, so the planner reschedules and the buyer approves the new date.';

const page = {
  slug: 'blog/supplier-purchase-order-acknowledgement-automation',
  contentDir: 'content/seo-content/blog-supplier-purchase-order-acknowledgement-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Supplier PO acknowledgement workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'example.webp', heading: 'One PO, four different answers', w: W, h: example.h, svg: example.svg, alt: EXAMPLE_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Supplier PO Acknowledgement Automation, a Clickmasters guide: capture, compare, approve.' },
  ],
};

export default page;
