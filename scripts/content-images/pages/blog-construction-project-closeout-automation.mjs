// scripts/content-images/pages/blog-construction-project-closeout-automation.mjs
// Diagrams for the construction project closeout post (content/blog/construction-project-closeout-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: eight stages from requirements register to owner handover, each tagged with who performs it, plus the
//    status ladder (required → handed over) split into automation and people.
// 2. example: the fictional Larkspur Office Center closeout (same facts as the article table).
// No statistics, vendor or company claims. Keep the `height` values in the article file in sync (1920 * h / 1280).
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
  auto: ['Automation', C.paper],
  ai: ['AI drafts', C.secondary],
  person: ['Reviewers', C.okSoft],
  gc: ['GC team', C.brandSoft],
  sub: ['Subcontractors', C.paper],
  owner: ['Owner', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Construction project closeout',
    title: 'From open documents to owner handover',
    subtitle: 'Automation collects, checks and assembles. People review and accept.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Requirements register', 'Drafted at kickoff with source links', 'ai'],
      ['Responsibility assignment', 'One owner and due date per deliverable', 'gc'],
      ['Document collection', 'As work is installed; one channel', 'sub'],
      ['Validation', 'Type, equipment ID, revision, fields', 'auto'],
      ['Review', 'Accept or reject with reasons', 'person'],
      ['Punch-list closure', 'Evidence, then verified by the raiser', 'person'],
      ['Package assembly', 'Accepted records indexed by system', 'auto'],
      ['Owner handover', 'Delivery recorded; exceptions listed', 'owner'],
    ];
    const MW = 790;
    const rowH = 92;
    const gap = 22;
    const tagW = 200;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 44, y + rowH / 2, i + 1, { r: 24 });
      svg += text(PAD + 90, y + 38, t, { size: 24, weight: 700 });
      svg += text(PAD + 90, y + 68, d, { size: 17, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 24, tagW, rowH - 48, { fill, stroke: fill === C.paper ? C.border : 'none', r: 22 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 6, label, { size: 16, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2, bottom: y + rowH });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 44, y + 2, PAD + 44, y + gap - 2);
        y += gap;
      }
    });
    const LX = PAD + MW + 36;
    const NX = LX + 46;
    const NW = PAD + IW - NX;
    const note = (yTop, fill, title, body) => {
      const t = textBlock(NX + 14, yTop + 32, title, NW - 28, { size: 18, weight: 700 });
      const b = textBlock(NX + 14, yTop + 32 + t.height + 6, body, NW - 28, { size: 15, fill: C.muted });
      const h = 32 + t.height + 6 + b.height + 14;
      return rect(NX, yTop, NW, h, { fill, stroke: 'none', r: 14 }) + t.svg + b.svg;
    };
    // Incomplete: back to collection.
    svg += path(`M ${PAD + MW} ${rows[3].mid} H ${LX + 20} V ${rows[2].mid} H ${PAD + MW + 8}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += arrow(PAD + MW + 18, rows[2].mid, PAD + MW + 4, rows[2].mid, { stroke: C.brand });
    svg += note(rows[2].top + 10, C.brandSoft, 'Incomplete?', 'Returned to its owner with a list');
    // Rejected: back to collection from review.
    svg += path(`M ${PAD + MW} ${rows[4].mid} H ${LX + 20} V ${rows[3].bottom + 4}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[4].top + 4, C.brandSoft, 'Rejected?', 'Resubmitted on the same row');
    // Exceptions at handover.
    svg += path(`M ${PAD + MW} ${rows[7].mid} H ${NX - 6}`, { stroke: C.ok, sw: 3 });
    svg += note(rows[7].top - 6, C.okSoft, 'Open exceptions', 'Each with an owner and a date');
    y += 40;
    // Status ladder.
    svg += text(PAD, y + 24, 'Status ladder for every deliverable', { size: 21, weight: 700 });
    y += 44;
    const ladder = [
      ['Required', 'auto'], ['Requested', 'auto'], ['Received', 'auto'], ['Complete', 'auto'],
      ['Reviewed', 'person'], ['Accepted', 'person'], ['Packaged', 'auto'], ['Handed over', 'owner'],
    ];
    const lgap = 10;
    const lw = (IW - lgap * 3) / 4;
    ladder.forEach(([t, who], i) => {
      const fill = who === 'person' ? C.okSoft : who === 'owner' ? C.brandSoft : C.paper;
      const x = PAD + (i % 4) * (lw + lgap);
      const yy = y + Math.floor(i / 4) * 70;
      svg += rect(x, yy, lw, 56, { fill, stroke: fill === C.paper ? C.border : 'none', r: 12 });
      svg += text(x + lw / 2, yy + 35, `${i + 1}. ${t}`, { size: 18, weight: 700, anchor: 'middle' });
    });
    y += 140 + 20;
    svg += box(PAD, y, IW, 160, 'Received is not accepted.', 'Automation moves an item to “complete”. Only the people the contract names review and accept it.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Illustrative example',
    title: 'Larkspur Office Center: six weeks out',
    subtitle: 'Summit Line Construction, Brightwater Mechanical, Keystone Electric and Larkspur Properties are fictional.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const items = [
      ['Register', '186 deliverables from kickoff, each with an owner. 142 received, 118 accepted.'],
      ['O&M manuals', 'RTU-1 and RTU-2 manuals are generic catalogs: returned to Brightwater with a list.'],
      ['Warranty', 'Roofing warranty waits on the manufacturer’s inspection: date tracked.'],
      ['Inspection', 'Fire alarm acceptance report missing: inspection booked, Keystone owns it.'],
      ['Equipment', 'RTU-2 serial on the warranty letter does not match the nameplate: corrected.'],
      ['Follow-up', 'Weekly lists per company; overdue items to the PM. 12 open at substantial completion.'],
      ['Package', 'Accepted records indexed by system and asset; manuals and warranties linked.'],
      ['Handover', 'Delivered with two listed exceptions. Owner acknowledges receipt.'],
    ];
    const kw = 220;
    items.forEach(([k, v], i) => {
      const lines = textBlock(PAD + kw + 40, 0, v, IW - kw - 64, { size: 18 });
      const h = Math.max(78, lines.height + 40);
      const fill = k === 'Handover' ? C.okSoft : ['O&M manuals', 'Inspection', 'Equipment'].includes(k) ? C.brandSoft : C.paper;
      svg += rect(PAD, y, IW, h, { fill, stroke: fill === C.paper ? C.border : 'none', r: 14 });
      svg += numCircle(PAD + 36, y + h / 2, i + 1, { r: 20 });
      svg += text(PAD + 70, y + h / 2 + 7, k, { size: 19, weight: 700 });
      svg += textBlock(PAD + kw + 40, y + (h - lines.height) / 2 + 20, v, IW - kw - 64, { size: 18 }).svg;
      y += h + 14;
    });
    y += 16;
    svg += box(PAD, y, IW, 160, 'Gaps found weeks early, not at handover.', 'Each open item has an owner and a date, and the owner sees the exceptions.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Construction Project Closeout Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From open documents to an owner-ready handover.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Collect', C.secondary],
      ['Accept', C.brandSoft],
      ['Hand over', C.okSoft],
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
  'Construction closeout workflow in eight stages. 1. Requirements register: AI drafts closeout requirements with source links, and the project engineer confirms them. 2. Responsibility assignment: each deliverable gets a subcontractor or supplier owner and a due date. 3. Document collection: records arrive as work is installed, through one channel. 4. Validation: automation checks type, equipment ID, project, revision and required fields. Incomplete files go back with a list. 5. Review: authorized reviewers check content; rejected items are resubmitted. 6. Punch-list closure: items closed with evidence and verified by the person who raised them. 7. Package assembly: accepted records are indexed by system and asset. 8. Owner handover: delivery recorded, open exceptions listed, owner acknowledges. The status ladder runs from required, requested, received and complete (automation) to reviewed and accepted (people), then packaged and handed over.';

const EXAMPLE_ALT =
  'Illustrative closeout of a fictional three-story office building. Six weeks before substantial completion, the closeout register built at kickoff lists 186 deliverables, and the readiness view shows 142 received, 118 accepted and 44 not yet received. Two rooftop unit O&M manuals are generic product-line catalogs, so validation returns them to Brightwater Mechanical with a list of what is missing. The roofing warranty depends on the manufacturer’s inspection, which is scheduled and tracked as a dependency. The fire alarm acceptance test report is missing; the record shows the inspection is booked and Keystone Electric owns the follow-up. The serial number on the RTU-2 warranty does not match the nameplate photo; the mechanical sub sends a corrected letter. Reminders and escalation go to each subcontractor’s contact. Accepted records are assembled by system and asset with an index. At handover, the owner receives the package, two exceptions are listed with owners and dates, and the owner acknowledges receipt.';

const page = {
  slug: 'blog/construction-project-closeout-automation',
  contentDir: 'content/seo-content/blog-construction-project-closeout-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The complete construction closeout automation workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'example.webp', heading: 'Illustrative example: a commercial office building approaching handover', w: W, h: example.h, svg: example.svg, alt: EXAMPLE_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Construction Project Closeout Automation, a Clickmasters guide: collect, accept, hand over.' },
  ],
};

export default page;
