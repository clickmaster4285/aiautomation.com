// scripts/content-images/pages/ai-knowledge-assistants.mjs
// Diagrams for /services/ai-knowledge-assistants (content/services/ai-knowledge-assistants.ts).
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

// 1. Anatomy of a grounded chatbot ----------------------------------------------
const STEPS = [
  ['Index', 'Approved sources indexed with titles, dates, owners and permissions.', 'SOURCES'],
  ['Ask', 'A staff member asks in Slack, Teams or a web page.', 'STAFF'],
  ['Check access', 'Only passages this person can already open are searched.', 'PERMISSIONS'],
  ['Answer', 'Written from the passages found, with links to each source.', 'RAG'],
  ['Not documented', 'Nothing fits: it says so and names the topic owner.', 'OWNER'],
  ['Review', 'Unanswered and disputed questions go to owners; documents fixed.', 'TEAM'],
];
const anatomy = compose(
  {
    kicker: 'How a knowledge assistant answers',
    title: 'Index, ask, check access, answer, review',
    subtitle: 'The model writes the words. Your documents, your permissions and your topic owners decide what it may say.',
  },
  (top) => {
    const perRow = 3;
    const gap = 50;
    const colW = (W - PAD * 2 - gap * (perRow - 1)) / perRow;
    const bh = 210;
    const gapY = 70;
    let svg = '';
    STEPS.forEach(([t, d, tag], i) => {
      const row = Math.floor(i / perRow);
      const col = i % perRow;
      const x = PAD + col * (colW + gap);
      const y = top + row * (bh + gapY);
      const person = tag === 'PERMISSIONS';
      svg += box(x, y, colW, bh, `${i + 1}. ${t}`, d, { titleSize: 32, subSize: 25, fill: person ? C.brandSoft : C.paper });
      const tagOpts = { size: 18, fill: person ? C.brand : C.secondary, color: person ? C.paper : C.ink };
      const tagW = pill(0, 0, tag, tagOpts).w;
      svg += pill(x + colW - 28 - tagW, y + 24, tag, tagOpts).svg;
      if (col < perRow - 1) svg += arrow(x + colW + 6, y + bh / 2, x + colW + gap - 6, y + bh / 2);
    });
    const x3 = PAD + 2 * (colW + gap) + colW / 2;
    const y1 = top + bh;
    const ym = y1 + gapY / 2;
    const x0 = PAD + colW / 2;
    svg += `<path d="M ${x3} ${y1 + 4} L ${x3} ${ym} L ${x0} ${ym} L ${x0} ${y1 + gapY - 8}" fill="none" stroke="${C.muted}" stroke-width="3"/>`;
    svg += arrow(x0, y1 + gapY - 20, x0, y1 + gapY - 4);
    const ly = top + 2 * bh + gapY + 40;
    const lh = 110;
    svg += rect(PAD, ly, W - PAD * 2, lh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ly + 48, 'Permissions are checked before the search', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Nobody gets an answer from a document they could not already open.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * bh + gapY + 40 + lh };
  }
);

// 2. Readiness questions ---------------------------------------------------------
const readiness = compose(
  {
    kicker: 'Are you ready?',
    title: 'Five questions before building a knowledge assistant',
    subtitle: 'Ask them in this order. The first one stops more projects than any other.',
  },
  (top) => {
    const items = [
      { q: 'Are the answers people need not written down anywhere?', yes: 'Document them first', yesNote: 'Start with the top questions' },
      { q: 'Are documents outdated or contradictory, with no owners?', yes: 'Assign owners, clean up', yesNote: 'It repeats what it reads' },
      { q: 'Are files shared more widely than they should be?', yes: 'Fix sharing first', yesNote: 'Before anything is indexed' },
      { q: 'Does your Microsoft, Google or Atlassian plan include an assistant?', yes: 'Try it on real questions', yesNote: 'Custom only where it falls short' },
      { q: 'Do answers feed legal, payroll or safety decisions?', yes: 'Keep a person checking', yesNote: 'Sources on every answer' },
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
    subtitle: 'You approve sources, permissions and topic owners before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Real questions collected; sources and their sharing checked.', foot: 'Gate: first team agreed' },
      { title: 'Strategy & design', subtitle: 'Scope, exclusions, permissions, topic owners and platform.', foot: 'Gate: you approve the design' },
      { title: 'Development', subtitle: 'Sources indexed with permissions; channel set up; test set written.', foot: 'Gate: works in test' },
      { title: 'Testing', subtitle: 'Test set run from accounts with different access.', foot: 'Gate: topic owners sign off' },
      { title: 'Deployment', subtitle: 'One team first, feedback on every answer.', foot: 'Gate: named owner, review set' },
      { title: 'Monitoring', subtitle: 'Unanswered questions, disputed answers, stale sources.', foot: 'Ongoing: next team' },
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
    title: 'Three mistakes that get knowledge assistants ignored',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Indexing everything', 'Drafts, archives and duplicates compete with current policies; it quotes the wrong version.', 'Agree sources and exclusions; keep document dates; index only current, owned content.'],
        ['Ignoring permissions', 'A file shared too widely years ago turns up in someone\'s answer.', 'Check sharing before indexing, apply permissions before search, test with restricted accounts.'],
        ['No owners after launch', 'Wrong answers are reported, nobody fixes the document, people stop asking.', 'A named owner per topic and a monthly review of unanswered and disputed questions.'],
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
    const title = textBlock(70, 210, 'AI Knowledge Assistant Development', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Internal assistants that answer from your own documents, with sources, and only show what each person may see.', 1000, { size: 28, fill: C.muted });
    const chips = ['SharePoint', 'Google Drive', 'Teams', 'Slack', 'Permissions'];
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
  anatomy: 'What AI Knowledge Assistant Development Includes',
  readiness: 'Is Your Company Ready for an AI Knowledge Assistant? Five Questions',
  process: 'How We Build a Knowledge Assistant: Six Phases, Each With a Gate',
  failures: 'Three Common Knowledge Assistant Mistakes and How to Avoid Them',
};

const page = {
  slug: 'services/ai-knowledge-assistants',
  contentDir: 'content/seo-content/ai-knowledge-assistants-seo',
  images: [
    { file: 'assistant-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg,
      alt: 'How a permission-aware knowledge assistant answers: approved sources such as SharePoint, Google Drive and Confluence are indexed with titles, dates and owners; a staff member asks in Slack or Teams; the assistant checks what that person is allowed to open, searches only those passages, answers with links to the sources, says "not documented" and names the topic owner when nothing fits, and logs questions for review.' },
    { file: 'readiness-questions.webp', heading: H2.readiness, w: W, h: readiness.h, svg: readiness.svg,
      alt: 'Five questions before building an AI knowledge assistant: if the answers people need are not written down anywhere, document them first; if documents are outdated or contradictory with no owners, assign owners and clean up first; if sharing permissions are loose, fix sharing before indexing; if your Microsoft 365, Google Workspace or Atlassian plan already includes an assistant, try it on your real questions first; and if answers feed legal, medical, payroll or safety decisions, keep a person checking the source.' },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg,
      alt: 'Six phases of an AI knowledge assistant project with the gate after each: discovery (real questions collected, sources and sharing checked), strategy and design (you approve scope, sources, permissions and topic owners), development (sources indexed with permissions, test set written), testing with accounts that have different access (owners sign off), launch with one team (named owner, feedback on) and monitoring of unanswered questions, disputed answers and stale documents.' },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg,
      alt: 'Three common knowledge assistant mistakes: indexing everything, avoided by agreeing sources and exclusions and indexing only current, owned content; ignoring permissions, avoided by checking sharing before indexing, applying permissions before search and testing with restricted accounts; and no owners after launch, avoided by a named owner per topic and a monthly review of unanswered and disputed questions.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Knowledge Assistant Development by Clickmasters: internal assistants that answer from your own documents, with sources, and only show what each person may see.' },
  ],
};

export default page;
