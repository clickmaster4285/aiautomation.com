// scripts/content-images/pages/professional-services-industry.mjs
// Diagrams for /industries/ai-automation-for-professional-services (content/Industries/professional-services.ts).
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
    label: 'WINNING AND STARTING WORK',
    steps: [
      ['Enquiry', 'Logged once, owner assigned.', 'RULES'],
      ['Proposal', 'Drafted from approved clauses.', 'PERSON'],
      ['Onboarding', 'Contract signed, set-up starts.', 'RULES'],
      ['Resourcing', 'Skills and dates matched.', 'PERSON'],
      ['Kickoff', 'Access, folders and dates.', 'RULES'],
    ],
  },
  {
    label: 'DELIVERING AND BILLING',
    steps: [
      ['Time', 'Captured and gaps flagged.', 'RULES'],
      ['Changes', 'Logged against the scope.', 'PERSON'],
      ['Status', 'Reports from live data.', ''],
      ['Invoicing', 'Drafts reviewed before sending.', 'PERSON'],
      ['Close-out', 'Lessons and files kept.', 'RULES'],
    ],
  },
];
const anatomy = compose(
  {
    kicker: 'AI automation for professional services',
    title: 'Where work piles up in a services firm',
    subtitle: 'Most of the lost hours sit around the client work: proposals, set-up, time, changes and invoices.',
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
    svg += text(W / 2, ly + 48, 'Built on your CRM, project, time and finance tools', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Advice, scope and price decisions, hiring decisions and anything that moves money stay with people.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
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
        ['Proposals from scratch', 'Each proposal starts from the last one sent', 'Drafts from an approved clause and rate library'],
        ['Slow starts', 'Signed work waits days for access and set-up', 'A kickoff checklist triggered by the signature'],
        ['Missing time', 'Timesheets chased every week or month end', 'Reminders and gap flags from calendars and tasks'],
        ['Unbilled changes', 'Extra work done but never agreed or billed', 'A change log tied to the statement of work'],
        ['Late invoices', 'Billing waits for someone to compile time', 'Invoice drafts from approved time for review'],
        ['Status chasing', 'Clients and partners ask where things are', 'Status reports from the project record'],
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
    subtitle: 'Data rules, wording and approvals are agreed before anything reaches a client or an invoice.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Services, client journey, systems, contracts and approvals.', foot: 'Gate: first process agreed' },
      { title: 'Design', subtitle: 'Data flow, templates, wording, approvals and access.', foot: 'Gate: a partner approves' },
      { title: 'Build', subtitle: 'In your accounts, with test clients and test projects.', foot: 'Gate: runs on test cases' },
      { title: 'Testing', subtitle: 'Real past engagements, changes, gaps and failures.', foot: 'Gate: team leads sign off' },
      { title: 'Launch', subtitle: 'One team, service line or client group first.', foot: 'Gate: owner and alerts on' },
      { title: 'Monitoring', subtitle: 'Errors, waiting times, edits to drafts, running costs.', foot: 'Ongoing: next process' },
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
    title: 'Three mistakes services firms make with automation',
    subtitle: 'What happens, and the habit that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Drafting from stale proposals', 'Old scope, rates and promises reach new clients unnoticed.', 'An approved clause and rate library; a partner signs off.'],
        ['Invoicing straight from timesheets', 'Wrong or padded bills go out, then write-offs and disputes.', 'Drafts from approved time, reviewed by the engagement lead.'],
        ['Client data in any AI tool', 'Confidential material lands where contracts never allowed it.', 'Check client contracts and each tool\'s data terms first.'],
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
    const title = textBlock(70, 210, 'AI Automation for Professional Services Firms', 1060, { size: 60, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Proposals, onboarding, time, changes and invoicing automated. Advice and decisions stay with your people.', 1000, { size: 28, fill: C.muted });
    const chips = ['Proposals', 'Onboarding', 'Time', 'Changes', 'Invoicing'];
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
  anatomy: 'Where work piles up in a professional services firm. Winning and starting work: the enquiry is logged once with an owner; the proposal is drafted from approved clauses and a person approves it; once the contract is signed, set-up starts; resourcing matches skills and dates and a person decides; and kickoff arranges access, folders and dates. Delivering and billing: time is captured and gaps flagged; changes are logged against the scope and a person agrees them; status reports come from live data; invoice drafts are reviewed before sending; and at close-out lessons and files are kept. Advice, scope and price decisions, hiring decisions and anything that moves money stay with people.',
  first: 'Six signals for choosing what to automate first in a professional services firm. Proposals that start from the last one sent suggest drafts from an approved clause and rate library. Signed work that waits days for access and set-up suggests a kickoff checklist triggered by the signature. Timesheets chased every week suggest reminders and gap flags from calendars and tasks. Extra work done but never agreed or billed suggests a change log tied to the statement of work. Billing that waits for someone to compile time suggests invoice drafts from approved time for review. Clients and partners asking where things are suggests status reports from the project record.',
  process: 'Six phases of a professional services automation project with the gate after each: discovery maps services, the client journey, systems, contracts and approvals (gate: first process agreed); design sets data flow, templates, wording, approvals and access (gate: a partner approves); build works in your accounts with test clients and test projects (gate: runs on test cases); testing uses real past engagements, changes, gaps and failures (gate: team leads sign off); launch starts with one team, service line or client group (gate: named owner and alerts on); and monitoring tracks errors, waiting times, edits to drafts and running costs.',
  failures: 'Three common professional services automation mistakes: drafting proposals from stale ones, so old scope, rates and promises reach new clients, avoided by an approved clause and rate library with partner sign-off; invoicing straight from timesheets, so wrong bills go out and lead to write-offs and disputes, avoided by drafting from approved time for the engagement lead to review; and putting client data into any AI tool, so confidential material lands where contracts never allowed it, avoided by checking client contracts and each tool\'s data terms first.',
};

const H2 = {
  anatomy: 'Where Work Piles Up in a Professional Services Firm',
  first: 'What to Automate First: Start Where Hours Leak',
  process: 'How We Automate a Services Firm: Six Phases, Each With a Gate',
  failures: 'Three Automation Mistakes Professional Services Firms Make',
};

const page = {
  slug: 'industries/ai-automation-for-professional-services',
  contentDir: 'content/seo-content/professional-services-industry-seo',
  images: [
    { file: 'firm-workload.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'first-automation.webp', heading: H2.first, w: W, h: first.h, svg: first.svg, alt: ALT.first },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Automation for Professional Services Firms by Clickmasters: proposals, onboarding, time capture, change requests and invoicing automated in the tools you already run, with advice and decisions kept with your people.' },
  ],
};

export default page;
