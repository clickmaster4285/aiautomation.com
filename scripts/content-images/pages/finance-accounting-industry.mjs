// scripts/content-images/pages/finance-accounting-industry.mjs
// Diagrams for /industries/ai-automation-for-finance-accounting (content/Industries/finance-accounting.ts).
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

// 1. Where work piles up -------------------------------------------------------------
const LANES = [
  {
    label: 'TAKING ON A CLIENT',
    steps: [
      ['Enquiry', 'Logged once, scope noted.', 'RULES'],
      ['ID checks', 'Collected; a person decides.', 'PERSON'],
      ['Engagement', 'Letter drafted and e-signed.', 'RULES'],
      ['Set-up', 'Portal, folders, client record.', 'RULES'],
      ['Recurring jobs', 'Deadlines and tasks scheduled.', 'RULES'],
    ],
  },
  {
    label: 'DOING THE WORK',
    steps: [
      ['Documents', 'Requested and chased.', 'RULES'],
      ['Preparation', 'Coding and matches drafted.', ''],
      ['Review', 'Queue with context attached.', 'PERSON'],
      ['Sign-off', 'Client approves; firm files.', 'PERSON'],
      ['Billing', 'Invoices and queries routed.', 'RULES'],
    ],
  },
];
const anatomy = compose(
  {
    kicker: 'AI automation for accounting firms',
    title: 'Where work piles up in an accounting firm',
    subtitle: 'Most of the hours sit between steps: waiting for documents, re-typing details and queuing for review.',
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
    svg += text(W / 2, ly + 48, 'Built on your practice management and accounting tools', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Advice, judgements, sign-off and anything that moves money stay with people.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 1b. Finance team workflows (same lane layout) ------------------------------------
const FT_LANES = [
  {
    label: 'MONEY OUT AND IN',
    steps: [
      ['Invoice in', 'Read, supplier matched, duplicates checked.', 'RULES'],
      ['PO match', 'Order and receipt compared.', 'RULES'],
      ['Approval', 'Routed to the budget holder.', 'PERSON'],
      ['Posting', 'Bill posted after approval.', 'RULES'],
      ['Receivables', 'Invoices out, reminders, escalation.', ''],
    ],
  },
  {
    label: 'CLOSE AND REPORT',
    steps: [
      ['Bank match', 'Lines matched; unclear ones queued.', 'PERSON'],
      ['Expenses', 'Receipts read, policy checked.', 'RULES'],
      ['Close tasks', 'Checklist, owners and reminders.', 'RULES'],
      ['Reports', 'Packs built, variances flagged.', ''],
      ['Sign-off', 'Reviewed and approved by finance.', 'PERSON'],
    ],
  },
];
const ftWork = compose(
  {
    kicker: 'AI automation for finance teams',
    title: 'Where automation helps an in-house finance team',
    subtitle: 'Rules and AI prepare, check and route the work. Approvals, payments and conclusions stay with people.',
  },
  (top) => {
    const n = 5;
    const gap = 40;
    const colW = (W - PAD * 2 - gap * (n - 1)) / n;
    const bh = 240;
    const labelH = 56;
    const laneGap = 50;
    let svg = '';
    FT_LANES.forEach((lane, li) => {
      const y0 = top + li * (labelH + bh + laneGap);
      svg += pill(PAD, y0, lane.label, { size: 20 }).svg;
      lane.steps.forEach(([t, d, tag], i) => {
        const x = PAD + i * (colW + gap);
        const y = y0 + labelH;
        svg += box(x, y, colW, bh, t, d, { titleSize: 30, subSize: 24, fill: tag ? C.brandSoft : C.paper });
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
    svg += text(W / 2, ly + 48, 'Built on your accounting, ERP and banking tools', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Nothing approves, pays or changes bank details on its own.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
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
        ['Document chasing', 'Staff email clients for the same missing items', 'Portal requests from a standard list, with reminders'],
        ['Re-typed client details', 'New clients typed into several systems', 'One intake form feeding the client record'],
        ['Coding backlog', 'Uncategorised transactions pile up at month end', 'Suggested coding, approved by a reviewer'],
        ['Deadline spreadsheets', 'Deadlines tracked by hand in a sheet', 'Recurring jobs and reminders in your tools'],
        ['Review bottleneck', 'Work waits for a reviewer with no context', 'A review queue with checklists and notes'],
        ['Status questions', '"Where is my return?" emails every day', 'Status updates from the job record'],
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
    subtitle: 'Data rules, wording and review steps are agreed before anything contacts a client or touches the books.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Services, client journey, systems, data rules, review points.', foot: 'Gate: first process agreed' },
      { title: 'Design', subtitle: 'Data flow, request lists, wording, approvals and access.', foot: 'Gate: a partner approves' },
      { title: 'Build', subtitle: 'In your accounts, with test clients and test companies.', foot: 'Gate: runs on test cases' },
      { title: 'Testing', subtitle: 'Real past jobs, exceptions, missing documents, failures.', foot: 'Gate: team leads sign off' },
      { title: 'Launch', subtitle: 'One service or client group first, outside peak season.', foot: 'Gate: owner and alerts on' },
      { title: 'Monitoring', subtitle: 'Errors, waiting times, review changes, running costs.', foot: 'Ongoing: next process' },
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
    title: 'Three mistakes accounting firms make with automation',
    subtitle: 'What happens, and the habit that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Automating a messy request list', 'Clients get reminders for things they do not have, and learn to ignore them.', 'Agree a standard list per service first; request only from that list.'],
        ['Letting suggestions post unreviewed', 'Wrong coding reaches the books, the accounts and the return.', 'Suggestions wait for a reviewer; posting rules and spot checks agreed.'],
        ['Sending client data anywhere', 'Tools hold client data your security plan and consents never covered.', 'Check every tool against your security plan, consents and contracts first.'],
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
    const title = textBlock(70, 210, 'AI Automation for Finance and Accounting', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'For accounting firms and in-house finance teams. Work prepared, checked and routed; approvals and advice stay with people.', 1000, { size: 28, fill: C.muted });
    const chips = ['Accounting firms', 'Finance teams', 'Payables', 'Reconciliation', 'Close'];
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
  ftWork: 'Where automation helps an in-house finance team. Money out and in: supplier invoices are read, the supplier matched and duplicates checked; purchase order and receipt are compared; approval is routed to the budget holder, a person; the bill is posted after approval; and customer invoices, reminders and escalations are handled. Close and report: bank lines are matched and unclear ones queued for a person; receipts are read and policy checked; the close checklist assigns owners and reminders; report packs are built and variances flagged; and finance reviews and signs off. Nothing approves, pays or changes bank details on its own.',
  anatomy: 'Where work piles up in an accounting firm. Taking on a client: the enquiry is logged once with its scope noted; identity and anti-money-laundering documents are collected and a person decides; the engagement letter is drafted and e-signed; the client portal, folders and client record are set up; and recurring jobs and deadlines are scheduled. Doing the work: documents are requested and chased; coding and reconciliation matches are drafted; a reviewer works from a queue with the context attached; the client approves and the firm files; and invoices and client queries are routed. Advice, judgements, sign-off and anything that moves money stay with people.',
  first: 'Six signals for choosing what to automate first in an accounting firm. Staff emailing clients for the same missing items suggests portal requests from a standard list with reminders. New client details typed into several systems suggest one intake form feeding the client record. Uncategorised transactions piling up at month end suggest suggested coding approved by a reviewer. Deadlines tracked by hand in a spreadsheet suggest recurring jobs and reminders in your tools. Work waiting for a reviewer with no context suggests a review queue with checklists and notes. Daily emails asking where a return is suggest status updates from the job record.',
  process: 'Six phases of an accounting firm automation project with the gate after each: discovery maps services, the client journey, systems, data rules and review points (gate: first process agreed); design sets data flow, request lists, message wording, approvals and access (gate: a partner approves); build works in your accounts with test clients and test companies (gate: runs on test cases); testing uses real past jobs, exceptions, missing documents and failures (gate: team leads sign off); launch starts with one service or client group outside peak season (gate: named owner and alerts on); and monitoring tracks errors, waiting times, reviewer changes and running costs.',
  failures: 'Three common accounting firm automation mistakes: automating a messy document request list, so clients get reminders for things they do not have and learn to ignore them, avoided by agreeing a standard list per service first; letting suggested coding post without review, so errors reach the books, the accounts and the return, avoided by holding suggestions for a reviewer with agreed posting rules and spot checks; and sending client data to any tool, so tools hold data the firm\'s security plan and client consents never covered, avoided by checking every tool against the security plan, consents and contracts first.',
};

const H2 = {
  ftWork: 'AI Automation for Finance Departments: Where It Helps',
  anatomy: 'Where Work Piles Up in an Accounting Firm',
  first: 'What to Automate First: Start Where Work Waits',
  process: 'How We Automate Finance and Accounting Work: Six Phases, Each With a Gate',
  failures: 'Three Automation Mistakes Accounting Firms Make',
};

const page = {
  slug: 'industries/ai-automation-for-finance-accounting',
  contentDir: 'content/seo-content/finance-accounting-industry-seo',
  images: [
    { file: 'firm-workload.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'finance-team-workflows.webp', heading: H2.ftWork, w: W, h: ftWork.h, svg: ftWork.svg, alt: ALT.ftWork },
    { file: 'first-automation.webp', heading: H2.first, w: W, h: first.h, svg: first.svg, alt: ALT.first },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI automation for finance and accounting by Clickmasters, for accounting firms and in-house finance teams: payables, reconciliation and the close prepared, checked and routed in the tools you already run, with approvals and advice kept with people.' },
  ],
};

export default page;
