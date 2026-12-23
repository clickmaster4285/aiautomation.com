// scripts/content-images/pages/blog-customer-master-data-change-automation.mjs
// Diagrams for the customer master data change post (content/blog/customer-master-data-change-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: sixteen stages from request to verified record, each tagged with who does it; on the right, what AI
//    never does and what people decide.
// 2. field-tiers: three control tiers for customer fields with examples, checks and reviewers.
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
  requester: ['Requester', C.paper],
  ai: ['AI', C.secondary],
  rules: ['Rules', C.paper],
  integration: ['Integration', C.paper],
  person: ['Approver', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Customer master data changes',
    title: 'From update request to verified record',
    subtitle: 'AI reads. Rules check. Designated people approve. Integrations write once and verify.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Submit the request', 'Customer, rep, account manager, team', 'requester'],
      ['One controlled intake', 'Request ID; original kept', 'integration'],
      ['Extract the details', 'Fields, new values, documents', 'ai'],
      ['Identify the customer', 'Account number, tax ID, known sender', 'rules'],
      ['Compare field by field', 'Existing value vs requested value', 'rules'],
      ['List what is missing', 'Information and required documents', 'rules'],
      ['Validate each field', 'Formats, allowed values, evidence', 'rules'],
      ['Detect duplicates and conflicts', 'Repeats, open requests, twin records', 'rules'],
      ['Decide the reviewers', 'Field owner by field', 'rules'],
      ['Approve', 'Before and after, with evidence', 'person'],
      ['Separate duties', 'No self-approval; independent check', 'rules'],
      ['Write to the master once', 'Approved values, request ID', 'integration'],
      ['Update connected systems', 'CRM, billing, portal', 'integration'],
      ['Verify the results', 'Read back and compare', 'integration'],
      ['Confirm to the requester', 'Done, held or rejected, and why', 'integration'],
      ['Keep the audit trail', 'Request, evidence, decisions, writes', 'integration'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 80;
    const gap = 12;
    const tagW = 190;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 34, t, { size: 22, weight: 700 });
      svg += text(PAD + 84, y + 62, d, { size: 17, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 19, tagW, rowH - 38, { fill, stroke: fill === C.paper ? C.border : 'none', r: 22 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 6, label, { size: 16, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    const tH = 56;
    const kTop = rows[2].top + 40;
    const never = ['Approve a change', 'Judge a document legally valid', 'Pick a customer by similarity', 'Write to the master alone'];
    svg += text(EX, kTop - 16, 'AI never', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    never.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 16, ky + tH / 2 + 7, k, { size: 17, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[9].top - 40;
    const people = ['Legal identity disputes', 'Tax and bank details', 'Credit and payment terms', 'Hierarchy conflicts'];
    svg += text(EX, oTop - 16, 'People decide', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    people.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 16, oy + tH / 2 + 7, o, { size: 17, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[9].mid, EX - 6, rows[9].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'A requested change is not a changed record.', 'The record changes when it is approved, written once and read back to match in every system.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const tiers = compose(
  {
    kicker: 'Field-level governance',
    title: 'Not every customer field needs the same control',
    subtitle: 'An illustrative policy. Your policies, jurisdiction, contracts and systems set the final mapping.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const T = [
      ['Tier 1', 'Validate and apply', C.okSoft, 'Contact phone and email for existing contacts, shipping instructions', 'Format checks and a log entry', 'No approval; owner can review the log'],
      ['Tier 2', 'Single approval', C.secondary, 'Shipping and billing addresses, classification and account group, account status', 'Standardized address, allowed values, impact on orders and invoices', 'Data owner: accounts receivable or sales operations'],
      ['Tier 3', 'Approval with evidence and separate verification', C.brandSoft, 'Legal name, tax ID and exemption, payment terms, credit attributes, parent account, new authorized contacts, bank details', 'Documents on file; check through a contact already known', 'Finance, tax or credit, plus an independent verifier'],
    ];
    const bh = 272;
    T.forEach(([tier, name, fill, fields, checks, who], i) => {
      svg += rect(PAD, y, IW, bh, { fill: C.paper, stroke: C.border, r: 18 });
      svg += rect(PAD, y, 220, bh, { fill, stroke: 'none', r: 18 });
      svg += text(PAD + 110, y + 70, tier, { size: 30, weight: 700, anchor: 'middle' });
      const nm = textBlock(PAD + 24, y + 110, name, 172, { size: 19, weight: 700 });
      svg += nm.svg;
      const X = PAD + 250;
      const TW = IW - 280;
      svg += text(X, y + 44, 'Fields', { size: 17, weight: 700, fill: C.muted });
      const f = textBlock(X, y + 72, fields, TW, { size: 20 });
      svg += f.svg;
      let yy = y + 72 + f.height + 18;
      svg += text(X, yy, 'Checks', { size: 17, weight: 700, fill: C.muted });
      const c = textBlock(X, yy + 28, checks, TW, { size: 20 });
      svg += c.svg;
      yy += 28 + c.height + 18;
      svg += text(X, yy, 'Reviewer', { size: 17, weight: 700, fill: C.muted });
      const r = textBlock(X, yy + 28, who, TW, { size: 20 });
      svg += r.svg;
      y += bh;
      if (i < T.length - 1) {
        svg += arrow(PAD + 110, y + 4, PAD + 110, y + 30);
        y += 34;
      }
    });
    y += 40;
    svg += box(PAD, y, IW, 170, 'Route by field, not by request.', 'A phone number should not wait for the credit manager. Payment terms should never skip them.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Customer Master Data Changes', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From update request to verified ERP record: match, approve by field, write once, verify.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Match', C.secondary],
      ['Approve', C.brandSoft],
      ['Verify', C.okSoft],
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
  'Customer master data change workflow in sixteen stages: a customer, sales rep, account manager or internal team submits a request; it enters one controlled intake; AI extracts the requested details from emails, forms and attachments; rules identify the customer by stable identifiers; rules compare requested and existing values field by field; rules list missing information and required documents; field-level validation rules run; rules detect duplicate and conflicting requests; rules decide which teams must review each field; the request routes to authorized approvers; separation-of-duties rules block self-approval; integration applies approved changes to the authoritative customer master; integration updates connected systems; integration verifies the results by reading records back; the requester is confirmed only after completion; and the request, evidence, decisions and system updates stay in the audit trail. AI never approves a change, never judges a document legally valid and never writes to the master on its own.';

const TIERS_ALT =
  'Customer master data fields in three control tiers: tier 1, validate and apply, covers contact phone and email for existing contacts, shipping instructions and other low-risk fields, with format checks and a log entry; tier 2, single approval, covers shipping addresses, billing addresses, classification and account group, and account status, reviewed by the data owner such as accounts receivable or sales operations; tier 3, approval with evidence and separate verification, covers legal name, tax identification and exemption status, payment terms and credit attributes, parent account and hierarchy, new authorized contacts and bank details, reviewed by finance, tax or credit with documents and a check through a known contact. The exact tiers depend on your policies, jurisdiction, contracts and system configuration.';

const page = {
  slug: 'blog/customer-master-data-change-automation',
  contentDir: 'content/seo-content/blog-customer-master-data-change-automation-seo',
  images: [
    { file: 'field-tiers.webp', heading: 'Customer master data fields in three control tiers', w: W, h: tiers.h, svg: tiers.svg, alt: TIERS_ALT },
    { file: 'workflow.webp', heading: 'Customer master data change workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Customer Master Data Changes, a Clickmasters guide: match, approve, verify.' },
  ],
};

export default page;
