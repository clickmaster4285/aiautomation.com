// scripts/content-images/pages/document-automation.mjs
// Diagrams for /solutions/document-automation (content/Solutions/document-automation.ts).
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

// 1. Documents out and in ---------------------------------------------------------
const LANES = [
  {
    label: 'DOCUMENTS OUT',
    steps: [
      ['Trigger', 'Won deal, new hire, month end, job done.'],
      ['Draft', 'Approved template and your data.'],
      ['Review', 'The document owner checks and approves.'],
      ['Sign', 'E-signature in the right order, with reminders.'],
      ['File', 'Named, permissioned, data written back.'],
    ],
    person: 2,
  },
  {
    label: 'DOCUMENTS IN',
    steps: [
      ['Receive', 'Email, upload, portal or signed copy back.'],
      ['Read', 'Document AI extracts the fields you need.'],
      ['Check', 'Against your records and allowed values.'],
      ['Review', 'Uncertain values go to a person.'],
      ['File', 'Saved and its data written to your systems.'],
    ],
    person: 3,
  },
];
const flows = compose(
  {
    kicker: 'Document automation',
    title: 'Documents out and documents in',
    subtitle: 'Approved templates, one source of data, a record of every step.',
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
    svg += text(W / 2, ly + 48, 'Built on the tools your team already uses', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Word and SharePoint, Google Docs, PandaDoc, DocuSign and your CRM. AI never sends or signs.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Readiness questions ---------------------------------------------------------
const readiness = compose(
  {
    kicker: 'Are you ready?',
    title: 'Five questions before automating documents',
    subtitle: 'Ask them in this order before choosing any tool.',
  },
  (top) => {
    const items = [
      { q: 'Are many versions of the same document in use?', yes: 'Agree one master first', yesNote: 'Conditional sections, not copies' },
      { q: 'Does nobody own the wording?', yes: 'Name an owner', yesNote: 'For each template and clause' },
      { q: 'Does the data live in spreadsheets and inboxes?', yes: 'Put it in one system first', yesNote: 'CRM, HR or project tool' },
      { q: 'Do you produce only a few of this document a month?', yes: 'Use a good template by hand', yesNote: 'No automation needed yet' },
      { q: 'Does it need a witness or a special signature?', yes: 'Confirm the method first', yesNote: 'With your legal adviser' },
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
    subtitle: 'Document owners approve templates, clauses and signing order before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Document types, versions in use, data sources, where signed copies go.', foot: 'Gate: first documents agreed' },
      { title: 'Strategy & design', subtitle: 'Master templates, clauses, field rules, approvals, signing, filing.', foot: 'Gate: owners approve wording' },
      { title: 'Development', subtitle: 'Templates in the tool your team edits; workflows in your accounts.', foot: 'Gate: generates from test data' },
      { title: 'Testing', subtitle: 'Every condition, empty and long fields, signing order, checked as PDF.', foot: 'Gate: owners sign off' },
      { title: 'Deployment', subtitle: 'One document type at a time; old templates retired.', foot: 'Gate: owner per template' },
      { title: 'Monitoring', subtitle: 'Edits after generation, errors, turnaround, change requests.', foot: 'Ongoing: next document' },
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
    title: 'Three mistakes that get document automation bypassed',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Automating every old version', 'Ten templates for one document drift apart; nobody knows which clause is current.', 'One master per document type, conditional sections, a clause library with owners.'],
        ['Trusting the data blindly', 'A blank field, old address or wrong fee table goes straight into a client contract.', 'Rules for every field: block, ask a person or approved default; review before sending.'],
        ['Forgetting what happens after signing', 'Signed copies stay in inboxes; renewals and obligations are missed.', 'Filing, permissions and data write-back designed into the workflow.'],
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
    const title = textBlock(70, 210, 'Document Automation Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Contracts, proposals and letters drafted from approved templates, signed in the right order and filed where they belong.', 1000, { size: 28, fill: C.muted });
    const chips = ['Word', 'Google Docs', 'PandaDoc', 'DocuSign', 'Your CRM'];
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

const ALT = {
  "flows": "Document automation in two directions. Documents out: a trigger such as a won deal, new hire or month end; a draft built from an approved template and data from the CRM or form, with optional AI drafting from approved clauses; review and approval by the document owner; e-signature in the right order; and filing with a clear name, permissions and retention. Documents in: files received, read by document AI, checked, sent for review when unsure, and filed with their data written to your systems.",
  "readiness": "Five questions before automating documents: if there are many versions of the same document in use, agree one master template first; if nobody owns the wording, name an owner for each template and clause; if the data behind the document lives in spreadsheets and inboxes, put it in one system first; if you produce only a few documents of a type each month, use a well-built template without automation; and if a document needs a witness, a wet signature or a qualified signature, confirm the signing method with your adviser first.",
  "process": "Six phases of a document automation project with the gate after each: discovery (document types, versions in use, data sources and where signed copies go), strategy and design (owners approve master templates, clause set, fields, approvals and signing order), development (templates and workflows built in your accounts), testing with every combination of conditions and empty fields, checked as PDF (document owners sign off), deployment one document type at a time, and monitoring of errors, turnaround and template changes.",
  "failures": "Three common document automation mistakes: automating every old version, avoided with one master template per document type, conditional sections and an owned clause library; trusting the data blindly, avoided with rules for every field and a review before sending; and forgetting what happens after signing, avoided by designing filing, permissions and data write-back into the workflow."
};

const H2 = {
  flows: 'What Document Automation Covers: Documents Out and Documents In',
  readiness: 'Are Your Documents Ready to Automate? Five Questions',
  process: 'How We Build Document Automation: Six Phases, Each With a Gate',
  failures: 'Three Common Document Automation Mistakes and How to Avoid Them',
};

const page = {
  slug: 'solutions/document-automation',
  contentDir: 'content/seo-content/document-automation-seo',
  images: [
    { file: 'document-flows.webp', heading: H2.flows, w: W, h: flows.h, svg: flows.svg,
      alt: ALT.flows },
    { file: 'readiness-questions.webp', heading: H2.readiness, w: W, h: readiness.h, svg: readiness.svg,
      alt: ALT.readiness },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg,
      alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg,
      alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Document Automation Services by Clickmasters: contracts, proposals and letters drafted from approved templates, signed in the right order and filed where they belong.' },
  ],
};

export default page;
