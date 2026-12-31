// scripts/content-images/pages/invoice-automation.mjs
// Diagrams for /solutions/invoice-automation (content/Solutions/invoice-automation.ts).
// Every diagram shows content from the page itself; no company claims beyond the published process.
// Heights are computed from content; keep the `fig(..., height)` values in the page file in sync.
import { C, frame, box, sequence, decisionChain, table, text, rect, arrow, pill, textBlock, SERIF } from '../lib.mjs';

const W = 1920;
const PAD = 80;

/** Two-pass compose: measure the header, build the body, then size the canvas. */
function compose(head, body) {
  const { top } = frame({ ...head, h: 1000 });
  const b = body(top);
  const h = Math.ceil(top + b.height + 130);
  const f = frame({ ...head, h });
  return { h, svg: () => f.svg(b.svg) };
}

// 1. Two flows, one ledger --------------------------------------------------------
const LANES = [
  {
    label: 'SUPPLIER INVOICES IN',
    steps: [
      ['Collect', 'Email, uploads and supplier portals.'],
      ['Read', 'Document AI: supplier, dates, tax, lines.'],
      ['Check', 'Duplicates, supplier, order and bank details.'],
      ['Approve', 'By amount and cost centre, with delegates.'],
      ['Post', 'Draft bill; finance releases payment.'],
    ],
    person: 3,
  },
  {
    label: 'CUSTOMER INVOICES OUT',
    steps: [
      ['Create', 'From a won deal, order, contract or hours.'],
      ['Approve', 'Finance checks drafts before sending.'],
      ['Send', 'Email or an e-invoicing network.'],
      ['Remind', 'Before and after due; stops when paid.'],
      ['Match', 'Payment matched, CRM updated.'],
    ],
    person: 1,
  },
];
const flows = compose(
  {
    kicker: 'Invoice automation',
    title: 'Two flows, one ledger',
    subtitle: 'Data is entered once, checked every time, and people only see what needs a decision.',
  },
  (top) => {
    const n = 5;
    const gap = 40;
    const colW = (W - PAD * 2 - gap * (n - 1)) / n;
    const bh = 220;
    const labelH = 56;
    const laneGap = 50;
    let svg = '';
    LANES.forEach((lane, li) => {
      const y0 = top + li * (labelH + bh + laneGap);
      svg += pill(PAD, y0, lane.label, { size: 20 }).svg;
      lane.steps.forEach(([t, d], i) => {
        const x = PAD + i * (colW + gap);
        const y = y0 + labelH;
        const person = i === lane.person;
        svg += box(x, y, colW, bh, t, d, { titleSize: 30, subSize: 24, fill: person ? C.brandSoft : C.paper });
        if (person) {
          const tagOpts = { size: 16, fill: C.brand, color: C.paper };
          const tw = pill(0, 0, 'PERSON', tagOpts).w;
          svg += pill(x + colW - 20 - tw, y + 20, 'PERSON', tagOpts).svg;
        }
        if (i < n - 1) svg += arrow(x + colW + 4, y + bh / 2, x + colW + gap - 4, y + bh / 2);
      });
    });
    const ly = top + 2 * (labelH + bh) + laneGap + 40;
    const lh = 110;
    svg += rect(PAD, ly, W - PAD * 2, lh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ly + 48, 'Both flows end in the same ledger', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Xero, QuickBooks Online, NetSuite, Business Central or your ERP: built-in features first.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Readiness questions ---------------------------------------------------------
const readiness = compose(
  {
    kicker: 'Are you ready?',
    title: 'Five questions before automating invoices',
    subtitle: 'Ask them in this order before choosing any tool.',
  },
  (top) => {
    const items = [
      { q: 'Can nobody say who approves which bills?', yes: 'Write the approval rules first', yesNote: 'Limits, cost centres, delegates' },
      { q: 'Are supplier records duplicated or missing tax and bank details?', yes: 'Clean up suppliers first', yesNote: 'Then enforce it' },
      { q: 'Do you handle only a few invoices a month?', yes: 'Use built-in features', yesNote: 'Repeating invoices, reminders' },
      { q: 'Are you about to change accounting system?', yes: 'Automate after the move', yesNote: 'Not before' },
      { q: 'Do you sell into a country with an e-invoicing mandate?', yes: 'Plan the format first', yesNote: 'Peppol or the national system' },
    ];
    const rowH = 140;
    const gap = 36;
    return { svg: decisionChain({ x: PAD, y: top, w: W - PAD * 2, items, rowH, gap, qW: 900 }), height: items.length * (rowH + gap) - gap };
  }
);

// 3. Process phases -------------------------------------------------------------
const process = compose(
  {
    kicker: 'Our process',
    title: 'Six phases from audit to live, each with a gate',
    subtitle: 'Finance approves fields, checks, limits and tax rules before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Volumes, approval rules, systems and a sample of real documents.', foot: 'Gate: first flow agreed' },
      { title: 'Strategy & design', subtitle: 'Fields, checks, tolerances, approval limits, tax and reminders.', foot: 'Gate: finance lead approves' },
      { title: 'Development', subtitle: 'Built against a test company or sandbox, in your accounts.', foot: 'Gate: works on samples' },
      { title: 'Testing', subtitle: 'Duplicates, credit notes, currencies, wrong tax, bank-detail changes.', foot: 'Gate: finance signs off' },
      { title: 'Deployment', subtitle: 'Alongside the old process first, then switched over in groups.', foot: 'Gate: named owner, alerts on' },
      { title: 'Monitoring', subtitle: 'Exceptions, extraction accuracy, approval time, days to pay.', foot: 'Ongoing: next flow' },
    ];
    const boxH = 290;
    const gapY = 70;
    return { svg: sequence({ x: PAD, y: top, w: W - PAD * 2, steps, perRow: 3, boxH, gapY }), height: 2 * boxH + gapY };
  }
);

// 4. Failure modes --------------------------------------------------------------
const failures = compose(
  {
    kicker: 'Failure modes',
    title: 'Three mistakes that get invoice automation switched off',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Two tools syncing the same thing', 'Both create the bill or the payment; suppliers are paid twice or balances stop agreeing.', 'One system of record per object, duplicate checks before posting, a daily reconciliation.'],
        ['Letting AI choose tax codes and suppliers', 'Wrong VAT code or a similar-named supplier; errors surface at the tax return.', 'Defaults on the supplier record; AI only reads values; mismatches go to a person.'],
        ['Approvals with no way around a person', 'An approver leaves or is on holiday; bills stall and suppliers chase.', 'Named delegates, reminders, escalation after a set time, approvers owned by finance.'],
      ],
      size: 26,
      headSize: 22,
      pad: 26,
    });
    return { svg: t.svg, height: t.height };
  }
);

// 5. Open Graph -----------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION', { size: 18 });
    const title = textBlock(70, 210, 'Invoice Automation Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Supplier bills read, checked and approved. Customer invoices created, sent and chased. In the ledger you already use.', 1000, { size: 28, fill: C.muted });
    const chips = ['Xero', 'QuickBooks', 'NetSuite', 'Business Central', 'E-invoicing'];
    let cx = 70;
    let chipSvg = '';
    for (const c of chips) {
      const ch = pill(cx, 500, c, { size: 22, fill: C.secondary, color: C.ink });
      chipSvg += ch.svg;
      cx += ch.w + 14;
    }
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) +
      `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + sub.svg + chipSvg +
      `</svg>`
    );
  },
};

const H2 = {
  flows: 'What Invoice Automation Covers: Bills In, Invoices Out',
  readiness: 'Is Your Invoice Process Ready to Automate? Five Questions',
  process: 'How We Build Invoice Automation: Six Phases, Each With a Gate',
  failures: 'Three Common Invoice Automation Mistakes and How to Avoid Them',
};

const page = {
  slug: 'solutions/invoice-automation',
  contentDir: 'content/seo-content/invoice-automation-seo',
  images: [
    { file: 'invoice-flows.webp', heading: H2.flows, w: W, h: flows.h, svg: flows.svg,
      alt: 'Invoice automation in two directions. Supplier invoices in: collect from email and uploads, read with document AI, check for duplicates, supplier and purchase order, route for approval by amount and cost centre, and post as a draft bill for a person to release payment. Customer invoices out: create from a won deal, order, contract or timesheet, approve, send by email or e-invoicing network, remind before and after the due date, and match the payment. Both flows end in the same ledger.' },
    { file: 'readiness-questions.webp', heading: H2.readiness, w: W, h: readiness.h, svg: readiness.svg,
      alt: 'Five questions before automating invoices: if nobody can say who approves which bills, write the approval rules first; if supplier records are duplicated or missing tax and bank details, clean them up first; if you handle only a few invoices a month, keep it manual and use your accounting system\'s built-in features; if you are about to change accounting system, automate after the move; and if you sell into a country with an e-invoicing mandate, plan the e-invoicing format first.' },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg,
      alt: 'Six phases of an invoice automation project with the gate after each: discovery (volumes, approval rules and a sample of real bills and invoices), strategy and design (finance approves fields, checks, approval limits and tax rules), development (built against a test company or sandbox), testing with real document samples including duplicates, credit notes and bank-detail changes (finance signs off), deployment alongside the old process before switching over, and monitoring of exceptions, extraction accuracy and days to pay.' },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg,
      alt: 'Three common invoice automation mistakes: two tools syncing the same thing, avoided with one system of record per object, duplicate checks and a daily reconciliation; letting AI choose tax codes and suppliers, avoided with defaults on the supplier record and mismatches sent to a person; and approvals with no way around a person, avoided with named delegates, reminders and escalation.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Invoice Automation Services by Clickmasters: supplier bills read, checked and approved, and customer invoices created, sent and chased, in the ledger you already use.' },
  ],
};

export default page;
