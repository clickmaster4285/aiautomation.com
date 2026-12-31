// scripts/content-images/pages/law-firms-industry.mjs
// Diagrams for /industries/ai-automation-for-law-firms (content/Industries/law-firms.ts).
// Every diagram shows content from the page itself; no company claims beyond the published process.
// Heights are computed from content; keep the `fig(..., height)` values in the page file in sync.
import { C, frame, box, sequence, table, text, rect, pill, textBlock, SERIF } from '../lib.mjs';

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

// 1. Where admin work piles up -----------------------------------------------------
const LANES = [
  {
    label: 'GETTING THE CLIENT',
    steps: [
      ['Enquiry', 'Answered and logged at once.', 'RULES'],
      ['Intake', 'Only what conflicts need.', ''],
      ['Conflicts', 'Names prepared for the search.', 'LAWYER'],
      ['Engagement', 'Letter from your template.', 'LAWYER'],
      ['Matter opening', 'Record, folder, first tasks.', 'RULES'],
    ],
  },
  {
    label: 'RUNNING THE MATTER',
    steps: [
      ['Deadlines', 'Reminders from the docket.', 'RULES'],
      ['Documents', 'Assembled for review.', 'LAWYER'],
      ['Updates', 'Status sent to the client.', ''],
      ['Time & billing', 'Drafts for the partner.', 'LAWYER'],
      ['Closing', 'File closed and retained.', ''],
    ],
  },
];
const anatomy = compose(
  {
    kicker: 'AI automation for law firms',
    title: 'Where administrative work piles up in a law firm',
    subtitle: 'Getting the client in the door, and running the matter once they are. Both grow with the number of matters.',
  },
  (top) => {
    const n = 5;
    const gap = 40;
    const colW = (W - PAD * 2 - gap * (n - 1)) / n;
    const bh = 240;
    const labelH = 56;
    const laneGap = 50;
    let svg = '';
    LANES.forEach((lane, li) => {
      const y0 = top + li * (labelH + bh + laneGap);
      svg += pill(PAD, y0, lane.label, { size: 20 }).svg;
      lane.steps.forEach(([t, d, tag], i) => {
        const x = PAD + i * (colW + gap);
        const y = y0 + labelH;
        const hl = Boolean(tag);
        svg += box(x, y, colW, bh, t, d, { titleSize: 30, subSize: 24, fill: hl ? C.brandSoft : C.paper });
        if (tag) {
          const tagOpts = { size: 16, fill: C.brand, color: C.paper };
          const tw = pill(0, 0, tag, tagOpts).w;
          svg += pill(x + colW - 20 - tw, y + bh - 20 - 38, tag, tagOpts).svg;
        }
      });
    });
    const ly = top + 2 * (labelH + bh) + laneGap + 40;
    const lh = 110;
    svg += rect(PAD, ly, W - PAD * 2, lh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ly + 48, 'Admin work only, in the systems you already use', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Legal advice, conflict decisions, deadline calculation and client money stay with lawyers.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. What to automate first ---------------------------------------------------------
const first = compose(
  {
    kicker: 'Choosing where to start',
    title: 'Six signals for what to automate first',
    subtitle: 'Score your firm against all six. Where several point to the same process, start there.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [440, 660, 660],
      columns: ['Signal', 'What you see', 'Usually automate'],
      rows: [
        ['Re-keying', 'Client and party details typed into several systems', 'A connection between the systems'],
        ['Chasing', 'Hours chasing engagement letters, documents and invoices', 'Automated requests and reminders'],
        ['Slow enquiry response', 'Enquiries wait until someone is free', 'Immediate logging, reply and booking'],
        ['Deadlines in one inbox', 'Reminders depend on one person\'s calendar', 'Reminders and escalations from the docket'],
        ['Repeat drafting', 'The same letters retyped for every matter', 'Template assembly for lawyer review'],
        ['Late time entries', 'Time reconstructed at month end', 'Prompts for missing time entries'],
      ],
      size: 26,
      headSize: 22,
      pad: 26,
    });
    return { svg: t.svg, height: t.height };
  }
);

// 3. Process phases -------------------------------------------------------------
const process = compose(
  {
    kicker: 'Our process',
    title: 'Six phases from audit to live, each with a gate',
    subtitle: 'Vendor terms, access and wording are approved before anything touches live client information.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Where time goes, the systems involved, the steps that need a lawyer.', foot: 'Gate: first process agreed' },
      { title: 'Design', subtitle: 'Data flow, vendor terms, approvals, ethical walls and wording.', foot: 'Gate: responsible partner approves' },
      { title: 'Build', subtitle: 'In your systems, with test matters only.', foot: 'Gate: runs on test cases' },
      { title: 'Testing', subtitle: 'Past matters, edge cases, failures and hand-offs to lawyers.', foot: 'Gate: lawyers and staff sign off' },
      { title: 'Launch', subtitle: 'One practice group first, alongside the old process.', foot: 'Gate: owner and alerts on' },
      { title: 'Monitoring', subtitle: 'Errors, hand-offs, access and running costs.', foot: 'Ongoing: next process' },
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
    title: 'Three mistakes that create ethics problems',
    subtitle: 'What happens, and the habit that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Client data in an AI tool nobody checked', 'Confidential information is kept or used under terms the firm never reviewed.', 'Review what each vendor keeps and trains on; keep a written AI policy.'],
        ['An intake chatbot that answers legal questions', 'Prospective clients get advice, or tell their whole story before conflicts are checked.', 'Ask only what the conflict check needs; route anything substantive to a lawyer.'],
        ['Reminders built from a copy of the calendar', 'The copy drifts out of step and a real deadline gets no reminder.', 'Read every reminder from the calendar of record; flag matters with no dates.'],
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
    const title = textBlock(70, 210, 'AI Automation for Law Firms', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Administrative work first: intake, conflicts, engagement, deadlines and billing. Legal judgement stays with lawyers.', 1000, { size: 28, fill: C.muted });
    const chips = ['Intake', 'Conflict prep', 'Engagement letters', 'Deadline reminders'];
    let cx = 70;
    let chipSvg = '';
    for (const c of chips) {
      const ch = pill(cx, 520, c, { size: 22, fill: C.secondary, color: C.ink });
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
  anatomy: 'Where administrative work piles up in a law firm. Getting the client: an enquiry arrives and is answered; intake details are collected once; names are prepared for the conflict check; an engagement letter is drafted from the firm\'s template and sent for signature; and the matter is opened with its folder and first tasks. Running the matter: docketed deadlines trigger reminders; standard documents are assembled from templates; clients receive status updates; time is captured and invoices drafted for review; and the file is closed and retained under policy. Legal advice, conflict decisions, deadline calculation and client money stay with lawyers and authorized staff.',
  first: 'Six signals for choosing what to automate first in a law firm. Re-keying client and party details into several systems suggests a connection between them. Chasing engagement letters, documents and invoices suggests automated requests and reminders. Slow enquiry response suggests immediate logging, acknowledgement and booking. Deadlines kept in one person\'s inbox suggest reminders and escalations from the docketed date. Repeat drafting of standard letters and documents suggests template assembly for lawyer review. Late time entries suggest prompts for missing time, with the lawyer writing the entry.',
  process: 'Six phases of a law firm automation project with the gate after each: discovery maps where time goes, the systems involved and the steps that need a lawyer (gate: first process agreed); design sets the data flow, vendor terms, approvals, ethical walls and wording (gate: the responsible partner approves); build works in your systems with test matters (gate: runs on test cases); testing uses past matters, edge cases and failures (gate: lawyers and staff sign off); launch starts with one practice group alongside the old process (gate: named owner and alerts on); and monitoring tracks errors, hand-offs, access and costs.',
  failures: 'Three common law firm automation mistakes: putting client information into an AI tool before checking its data terms, avoided by reviewing what each vendor keeps and whether it trains on inputs, and keeping a written AI policy; letting an intake chatbot answer legal questions or collect the whole story before conflicts are checked, avoided by asking only what the conflict check needs and routing anything substantive to a lawyer; and building reminders from a copy of the calendar, avoided by reading every reminder from the calendar of record and flagging matters with no deadlines entered.',
};

const H2 = {
  anatomy: 'Where Administrative Work Piles Up in a Law Firm',
  first: 'What to Automate First: Follow the Re-Keying and the Chasing',
  process: 'How We Automate Law Firm Admin: Six Phases, Each With a Gate',
  failures: 'Three Law Firm Automation Mistakes That Create Ethics Problems',
};

const page = {
  slug: 'industries/ai-automation-for-law-firms',
  contentDir: 'content/seo-content/law-firms-industry-seo',
  images: [
    { file: 'matter-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'first-automation.webp', heading: H2.first, w: W, h: first.h, svg: first.svg, alt: ALT.first },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Automation for Law Firms by Clickmasters: administrative work first, from intake, conflict preparation and engagement letters to deadline reminders and billing, with legal judgement kept with lawyers.' },
  ],
};

export default page;
