// scripts/content-images/pages/marketing-agencies-industry.mjs
// Diagrams for /industries/ai-automation-for-marketing-agencies (content/Industries/marketing-agencies.ts).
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
    label: 'ONBOARDING AND DELIVERY',
    steps: [
      ['Contract', 'Signed, so onboarding starts.', 'RULES'],
      ['Access', 'Each platform request tracked.', 'RULES'],
      ['Brief', 'Goals, assets and owners collected.', ''],
      ['Production', 'Drafts move through reviewers.', 'PERSON'],
      ['Approval', 'Client sign-off logged.', 'PERSON'],
    ],
  },
  {
    label: 'RUNNING, REPORTING AND OFFBOARDING',
    steps: [
      ['Launch QA', 'Links, tracking and budgets checked.', 'RULES'],
      ['Pacing', 'Spend against plan, daily.', 'RULES'],
      ['Reporting', 'Data checked, summary drafted.', 'PERSON'],
      ['Retainer', 'Hours against scope, alerts.', 'RULES'],
      ['Offboarding', 'Access removed, files returned.', 'RULES'],
    ],
  },
];
const anatomy = compose(
  {
    kicker: 'AI automation for marketing agencies',
    title: 'Where work piles up in an agency',
    subtitle: 'Most of the lost hours sit around the client work: access, approvals, checks, reports and hours.',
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
    svg += text(W / 2, ly + 48, 'Built on your ad, analytics, project and CRM tools', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Strategy, creative judgement, spend decisions, what clients are told and anything that moves money stay with people.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. What to automate first ---------------------------------------------------------
const first = compose(
  {
    kicker: 'Choosing where to start',
    title: 'Six signals for what to automate first',
    subtitle: 'Score your agency against all six. Where several point to the same process, start there.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [440, 660, 660],
      columns: ['Signal', 'What you see', 'Usually automate'],
      rows: [
        ['Access chasing', 'New clients wait days for platform access', 'An access checklist with reminders per platform'],
        ['Feedback by email', 'Approvals buried in threads and versions', 'A review path with owners, dates and a logged sign-off'],
        ['Report crunch', 'Month end spent exporting and pasting', 'Scheduled pulls and data checks; a person writes the story'],
        ['Launch errors', 'Wrong links, tracking or budgets found live', 'A pre-launch checklist that runs every time'],
        ['Over-servicing', 'Retainers overrun before anyone notices', 'Hours against retainer, with mid-month alerts'],
        ['Lingering access', 'Former clients and staff still in accounts', 'An offboarding checklist that removes access'],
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
    subtitle: 'Access rules, wording and approvals are agreed before anything reaches a client or the public.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Services, client journey, platforms, access and approvals.', foot: 'Gate: first process agreed' },
      { title: 'Design', subtitle: 'Shared parts, per-client settings, wording and reviews.', foot: 'Gate: agency lead approves' },
      { title: 'Build', subtitle: 'In your accounts, with a test client and test campaigns.', foot: 'Gate: runs on test cases' },
      { title: 'Testing', subtitle: 'Real past clients, missing data, rejections, failures.', foot: 'Gate: account leads sign off' },
      { title: 'Launch', subtitle: 'One team or a few clients first, beside the old way.', foot: 'Gate: owner and alerts on' },
      { title: 'Monitoring', subtitle: 'Errors, edits to drafts, waiting times, running costs.', foot: 'Ongoing: next process' },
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
    title: 'Three mistakes agencies make with automation',
    subtitle: 'What happens, and the habit that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Shared logins instead of partner access', 'Access outlives the contract and nobody can say who changed what.', 'Platform partner access and roles; the client owns its assets.'],
        ['AI drafts sent unreviewed', 'Errors, missing disclosures or unlabelled AI media reach the public.', 'A named person approves everything a client or the public sees.'],
        ['One rigid template for every client', 'Each account needs workarounds and the automation is dropped.', 'Shared parts set up per client, each with a named owner.'],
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
    const title = textBlock(70, 210, 'AI Automation for Marketing Agencies', 1060, { size: 60, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Onboarding, access, approvals, reporting and retainers automated. Strategy and creative stay with your people.', 1000, { size: 28, fill: C.muted });
    const chips = ['Onboarding', 'Access', 'Approvals', 'Reporting', 'Offboarding'];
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
  anatomy: 'Where work piles up in a marketing agency. Onboarding and delivery: a signed contract starts onboarding; access requests to each platform are tracked; the brief collects goals, assets and owners; drafts move through reviewers and a person approves them; and the client sign-off is logged. Running, reporting and offboarding: links, tracking and budgets are checked before launch; spend is compared with plan daily; report data is checked and a summary drafted for a person to finish; hours are compared with the retainer with alerts; and at offboarding access is removed and files returned. Strategy, creative judgement, spend decisions, what clients are told and anything that moves money stay with people.',
  first: 'Six signals for choosing what to automate first in a marketing agency. New clients waiting days for platform access suggest an access checklist with reminders per platform. Approvals buried in email threads suggest a review path with owners, due dates and a logged sign-off. Month end spent exporting and pasting suggests scheduled data pulls and checks, with a person writing the story. Wrong links, tracking or budgets found after launch suggest a pre-launch checklist that runs every time. Retainers overrunning unnoticed suggest hours-against-retainer alerts mid-month. Former clients and staff still in accounts suggest an offboarding checklist that removes access.',
  process: 'Six phases of a marketing agency automation project with the gate after each: discovery maps services, the client journey, platforms, access and approvals (gate: first process agreed); design sets shared parts, per-client settings, wording and reviews (gate: the agency lead approves); build works in your accounts with a test client and test campaigns (gate: runs on test cases); testing uses real past clients, missing data, rejections and failures (gate: account leads sign off); launch starts with one team or a few clients beside the old way (gate: named owner and alerts on); and monitoring tracks errors, edits to drafts, waiting times and running costs.',
  failures: 'Three common marketing agency automation mistakes: sharing logins instead of using platform partner access, so access outlives the contract and nobody can say who changed what, avoided by partner access and roles with the client owning its assets; sending AI drafts unreviewed, so errors, missing disclosures or unlabelled AI media reach the public, avoided by a named person approving everything a client or the public sees; and forcing one rigid template on every client, so each account needs workarounds and the automation is dropped, avoided by shared parts set up per client with a named owner.',
};

const H2 = {
  anatomy: 'Where Work Piles Up in a Marketing Agency',
  first: 'What to Automate First: Start Where Hours Leak',
  process: 'How We Automate an Agency: Six Phases, Each With a Gate',
  failures: 'Three Automation Mistakes Marketing Agencies Make',
};

const page = {
  slug: 'industries/ai-automation-for-marketing-agencies',
  contentDir: 'content/seo-content/marketing-agencies-industry-seo',
  images: [
    { file: 'agency-workload.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'first-automation.webp', heading: H2.first, w: W, h: first.h, svg: first.svg, alt: ALT.first },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Automation for Marketing Agencies by Clickmasters: client onboarding, platform access, approvals, reporting and retainer tracking automated in the tools you already run, with strategy and creative kept with your people.' },
  ],
};

export default page;
