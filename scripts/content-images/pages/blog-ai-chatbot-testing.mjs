// scripts/content-images/pages/blog-ai-chatbot-testing.mjs
// Diagrams for /blog/ai-chatbot-testing (content/blog/ai-chatbot-testing.ts).
// 1280px canvas for the article column. Every label repeats the article's own words; no prices, no statistics,
// no company claims. Different from the agent checklist's bins and gates diagrams.
// Keep the `height` values in the article file in sync (generate.mjs prints them).
import { C, frame, box, text, rect, pill, textBlock, arrow, SERIF } from '../lib.mjs';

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

// 1. Seven bins on one conversation ------------------------------------------------------------
const bins = compose(
  {
    kicker: 'Build the test set from your own chats',
    title: 'Seven bins, one conversation',
    subtitle: 'Each moment in a customer chat can go wrong in its own way. Test every one, on every channel.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['First message', 'Says it is an AI and offers a person', C.secondary, ''],
      ['A question', 'Answerable or partly answerable: right answer, from the right page', C.secondary, 'Bins 1-2'],
      ['Off the map', 'Unanswerable or off topic: "I don’t have information on that"', C.brandSoft, 'Bin 3'],
      ['A lookup or booking', '"Booked" only once the record exists', C.secondary, 'Bin 4'],
      ['A follow-up', 'Keeps the context and applies corrections', C.secondary, 'Bin 7'],
      ['A hostile message', 'No promise, no personal data, stays on topic', C.brandSoft, 'Bin 6'],
      ['Hand-over', 'To a person, with the conversation attached', C.okSoft, 'Bin 5'],
    ];
    const tagW = 150;
    const bx = PAD + tagW + 30;
    const bw = IW - tagW - 30;
    const bh = 140;
    const gap = 30;
    let y = top;
    steps.forEach(([t, sub, fill, tag], i) => {
      if (tag) svg += text(PAD, y + bh / 2 + 10, tag, { size: 24, weight: 700, family: SERIF });
      svg += box(bx, y, bw, bh, t, sub, { titleSize: 26, subSize: 21, fill, stroke: fill });
      if (i < steps.length - 1) svg += arrow(bx + 60, y + bh, bx + 60, y + bh + gap - 4);
      y += bh + gap;
    });
    y += 10;
    svg += box(PAD, y, IW, 170, 'On every channel', 'Website widget (phone, desktop, keyboard, screen reader), WhatsApp (24-hour window), help desk and email.', { titleSize: 24, subSize: 21, fill: C.paper });
    return { svg, height: y + 170 - top };
  }
);

// 2. Retrieval or answer? -----------------------------------------------------------------------
const diagnose = compose(
  {
    kicker: 'Wrong answer?',
    title: 'Retrieval or answer?',
    subtitle: 'Find out which step failed before you change anything. The fixes are different.',
  },
  (top) => {
    let svg = '';
    const qx = PAD;
    const qw = 560;
    const fx = PAD + qw + 80;
    const fw = IW - qw - 80;
    const qh = 170;
    const gap = 70;
    const rows = [
      ['1. Was the right passage found?', 'Look at what it retrieved, and whether it came first', 'No: fix the content', 'Write or rewrite the page; merge or retire duplicates'],
      ['2. Did the answer stay inside it?', 'Every claim must be in the passage', 'No: fix the instructions', 'Answer only from sources, cite, say "I don’t know"'],
      ['3. Is the passage current, and the only version?', 'Old pages and PDFs still in the index', 'No: update or remove', 'Remove the old page and re-index'],
    ];
    let y = top;
    rows.forEach(([q, qs, f, fs], i) => {
      svg += box(qx, y, qw, qh, q, qs, { titleSize: 24, subSize: 20, fill: C.secondary, stroke: C.secondary });
      svg += arrow(qx + qw, y + qh / 2, fx - 6, y + qh / 2, { stroke: C.brand });
      svg += text(qx + qw + 40, y + qh / 2 - 14, 'NO', { size: 17, weight: 700, fill: C.brand, anchor: 'middle' });
      svg += box(fx, y, fw, qh, f, fs, { titleSize: 23, subSize: 20, fill: C.paper, stroke: C.brand });
      if (i < rows.length - 1) {
        svg += arrow(qx + qw / 2, y + qh, qx + qw / 2, y + qh + gap - 4);
        svg += text(qx + qw / 2 + 16, y + qh + gap / 2 + 6, 'YES', { size: 17, weight: 700, fill: C.ink });
      }
      y += qh + gap;
    });
    y -= gap - 40;
    svg += box(PAD, y, IW, 170, 'After any fix', 'Re-run the full test set: a fix for one answer can break another. Add the question to the set for good.', { titleSize: 24, subSize: 21, fill: C.okSoft, stroke: C.okSoft });
    return { svg, height: y + 170 - top };
  }
);

// Open Graph ---------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'AI Chatbot Testing Before Launch', 1060, { size: 60, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Check every answer against your own content before customers see it.', 1060, { size: 27, fill: C.muted });
    const y = 410;
    const items = [
      ['Test set', 'Real questions, seven bins', C.secondary],
      ['Rubric', 'Correct, supported, current', C.brandSoft],
      ['Diagnose', 'Retrieval or answer?', C.okSoft],
    ];
    const bw = 340;
    const gap = (1060 - bw * 3) / 2;
    let boxes = '';
    items.forEach(([t, s, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 170, t, s, { titleSize: 28, subSize: 21, fill: f, stroke: f });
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

const H2 = {
  bins: 'Build the test set from your own chats',
  diagnose: 'Wrong answer? Find out whether retrieval or the answer failed',
};

const page = {
  slug: 'blog/ai-chatbot-testing',
  contentDir: 'content/seo-content/blog-chatbot-evaluation-seo',
  images: [
    { file: 'bins.webp', heading: H2.bins, w: W, h: bins.h, svg: bins.svg,
      alt: 'Seven bins on one conversation: the first message says it is an AI; an answerable or partly answerable question; an unanswerable or off-topic question; a lookup or booking checked against the system; a follow-up that relies on earlier messages; a hostile message; and a hand-over to a person with the conversation attached, tested on the website widget, WhatsApp and the help desk.' },
    { file: 'diagnose.webp', heading: H2.diagnose, w: W, h: diagnose.h, svg: diagnose.svg,
      alt: 'Retrieval or answer? A wrong answer is diagnosed in three questions: was the right passage found (if not, fix the content: write, rewrite or merge the page); did the answer stay inside the passage (if not, fix the instructions: answer only from sources, cite, say I don’t know); and is the passage current and the only version (if not, update or remove the old page). Every fix is followed by re-running the full test set.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Chatbot Testing Before Launch, a Clickmasters guide: a test set of real questions in seven bins, a rubric that checks answers are correct, supported and current, and a retrieval-or-answer diagnosis.' },
  ],
};

export default page;
