// scripts/content-images/pages/blog-unapplied-cash-management-automation.mjs
// Diagrams for the unapplied cash post (content/blog/unapplied-cash-management-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: thirteen steps from bank deposit to verified closure, each tagged with who or what performs it; on the
//    right, what AI does (suggests and explains, never allocates ambiguous funds) and what people decide.
// 2. example: the hypothetical unapplied cash queue at a fictional distributor (same figures as the article): five items
//    with reason, age, owner and outcome, and the balance before and after the week's work.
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
    kicker: 'Unapplied cash management',
    title: 'From unmatched deposit to verified closure',
    subtitle: 'Rules match what is certain. AI gathers and explains evidence. People approve every ambiguous allocation.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Import bank and payment records', 'Bank feed, lockbox, processor payouts', 'integration'],
      ['Capture remittance', 'Email, portal, EDI 820, payment addenda', 'ai'],
      ['Normalize payer and references', 'Names, invoice and PO formats', 'rules'],
      ['Search open items', 'Invoices, credits, related accounts', 'rules'],
      ['Test combinations and partials', 'Invoice groups, short and over pays', 'rules'],
      ['Propose candidates with evidence', 'Ranked, each with its reasons', 'ai'],
      ['Classify the reason', 'Why it is still unapplied', 'rules'],
      ['Assign an owner and due date', 'By reason, amount and customer', 'workflow'],
      ['Request missing remittance', 'Drafted message, logged reply', 'ai'],
      ['Approve ambiguous allocations', 'Within authority, never self-approved', 'person'],
      ['Post the approved application', 'Accounting system update', 'integration'],
      ['Verify the balance cleared', 'Read back, reconcile to the bank', 'rules'],
      ['Keep the investigation history', 'Evidence, decisions, outcome', 'workflow'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 80;
    const gap = 12;
    const tagW = 170;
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
    const kTop = rows[1].top + 20;
    const ai = ['Reads remittance documents', 'Interprets messy references', 'Suggests payer and invoices', 'Summarizes the evidence', 'Drafts customer requests'];
    svg += text(EX, kTop - 16, 'AI suggests and explains', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    ai.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 16, ky + tH / 2 + 7, k, { size: 17, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[8].top + 10;
    const people = ['Unknown or new payers', 'Conflicting candidates', 'Third-party payments', 'Refunds and write-offs'];
    svg += text(EX, oTop - 16, 'People decide', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    people.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 16, oy + tH / 2 + 7, o, { size: 17, weight: 700 });
      oy += tH + 8;
    });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'A matching amount is a clue, not proof.', 'Every allocation traces to a remittance, a reference or a confirmed customer instruction. AI never allocates ambiguous funds on its own.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Hypothetical missing remittance',
    title: 'One deposit, two plausible answers',
    subtitle: 'Ridgeway Supply and Hartwell Manufacturing are fictional. Figures are illustrative, not a client result.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    svg += rect(PAD, y, IW, 96, { fill: C.secondary, stroke: 'none', r: 14 });
    svg += text(PAD + 24, y + 40, 'ACH deposit: $14,250.00', { size: 24, weight: 700 });
    svg += text(PAD + 24, y + 74, 'Bank description: HARTWELL MFG PAYMENT. No invoice numbers, no remittance.', { size: 18, fill: C.muted });
    y += 126;
    svg += text(PAD, y, 'Hartwell’s open invoices', { size: 22, weight: 700 });
    y += 20;
    const inv = [
      ['INV-4417', 'Issued Oct 2', '$6,100.00'],
      ['INV-4423', 'Issued Oct 9', '$8,150.00'],
      ['INV-4431', 'Issued Oct 21', '$14,250.00'],
    ];
    inv.forEach(([n, d, a]) => {
      svg += rect(PAD, y, IW, 56, { fill: C.paper, stroke: C.border, r: 12 });
      svg += text(PAD + 24, y + 36, n, { size: 19, weight: 700 });
      svg += text(PAD + 240, y + 36, d, { size: 19, fill: C.muted });
      svg += text(PAD + IW - 24, y + 36, a, { size: 19, weight: 700, anchor: 'end' });
      y += 64;
    });
    y += 30;
    const cw = (IW - 30) / 2;
    const cands = [
      ['Candidate A', 'INV-4431 alone', 'Exact amount, single invoice. An amount-only rule would apply it here.', C.brandSoft],
      ['Candidate B', 'INV-4417 + INV-4423', '$6,100 + $8,150 = $14,250. The two oldest invoices, also an exact total.', C.brandSoft],
    ];
    cands.forEach(([t, s, d], i) => {
      const x = PAD + i * (cw + 30);
      svg += rect(x, y, cw, 170, { fill: C.brandSoft, stroke: 'none', r: 14 });
      svg += text(x + 24, y + 42, t, { size: 20, weight: 700, fill: C.brand });
      svg += text(x + 24, y + 80, s, { size: 22, weight: 700 });
      const b = textBlock(x + 24, y + 120, d, cw - 48, { size: 18 });
      svg += b.svg;
    });
    y += 200;
    svg += text(PAD, y, 'What the workflow does instead', { size: 22, weight: 700 });
    y += 16;
    const steps = [
      ['Hold', 'Keep the $14,250 as unapplied on Hartwell’s account, reason "no remittance", owner cash application.'],
      ['Ask', 'Send a drafted remittance request listing both candidates to Hartwell’s accounts payable contact.'],
      ['Confirm', 'Hartwell replies: the payment covers INV-4417 and INV-4423. The reply is attached to the receipt.'],
      ['Apply', 'Apply to the two confirmed invoices, read the balances back, and close the item with its evidence.'],
    ];
    steps.forEach(([t, d], i) => {
      y += 18;
      svg += numCircle(PAD + 22, y + 22, i + 1, { r: 20 });
      svg += text(PAD + 60, y + 30, t, { size: 20, weight: 700 });
      const b = textBlock(PAD + 170, y + 30, d, IW - 170, { size: 18 });
      svg += b.svg;
      y += Math.max(b.height, 30) + 14;
    });
    y += 30;
    svg += box(PAD, y, IW, 170, 'Applying to INV-4431 would have been wrong.', 'Collections would then chase two invoices Hartwell had already paid. The amount narrowed the search; the remittance decided it.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const EXAMPLE_ALT =
  'Hypothetical missing-remittance case: Ridgeway Supply receives a $14,250 ACH deposit described only as HARTWELL MFG PAYMENT. Hartwell Manufacturing has three open invoices: INV-4417 for $6,100, INV-4423 for $8,150 and INV-4431 for $14,250. Two candidates fit exactly: INV-4431 alone, or INV-4417 plus INV-4423. The workflow holds the payment as unapplied on Hartwell’s account, sends a remittance request listing both candidates, receives Hartwell’s confirmation that the payment covers INV-4417 and INV-4423, applies it to those two invoices and closes the item with its evidence. Applying it to INV-4431 by amount alone would have left two paid invoices open for collections to chase.';

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Unapplied Cash Management Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Identify, investigate and clear customer payments that cannot yet be matched to invoices.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Identify', C.secondary],
      ['Investigate', C.brandSoft],
      ['Clear', C.okSoft],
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
  'Unapplied cash management workflow in thirteen steps: bank transactions and payment records are imported; remittance is captured from email, portals, EDI 820 or payment addenda; payer names and references are normalized; open invoices, credits and related accounts are searched; invoice combinations, partial payments and overpayments are tested; candidate matches are proposed with the evidence for each; the reason the payment is still unapplied is classified; an owner and due date are assigned; missing remittance is requested from the customer; a person approves any ambiguous allocation within their authority; the approved application is posted to the accounting system; the balance is verified as cleared and reconciled to the bank; and the investigation history is kept. AI reads remittance, interprets references, suggests payers and invoices, summarizes evidence and drafts requests, but never allocates ambiguous funds on its own.';

const page = {
  slug: 'blog/unapplied-cash-management-automation',
  contentDir: 'content/seo-content/blog-unapplied-cash-management-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Unapplied cash management workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'example.webp', heading: 'Hypothetical missing remittance: one deposit, two plausible answers', w: W, h: example.h, svg: example.svg, alt: EXAMPLE_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Unapplied Cash Management Automation, a Clickmasters guide: identify, investigate, clear.' },
  ],
};

export default page;
