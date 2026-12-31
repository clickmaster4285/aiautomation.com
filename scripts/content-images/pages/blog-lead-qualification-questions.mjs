// scripts/content-images/pages/blog-lead-qualification-questions.mjs
// Diagrams for /blog/lead-qualification-questions (content/blog/lead-qualification-questions.ts).
// 1280px canvas for the article column. No statistics, no company claims. Keep the `height` value in the article file
// in sync (generate.mjs prints it).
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

// 1. Question flow: five answers, the next step, three outcomes -------------------------------
const flow = compose(
  {
    kicker: 'Lead qualification questions',
    title: 'What to learn from an inbound lead, in order',
    subtitle: 'Ask only what changes who gets the lead or how soon. Skip anything you already know.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Need', 'What would you like help with?'],
      ['Fit', 'Service, location and size: can you serve them?'],
      ['Timing', 'When would you like this started?'],
      ['Decision', 'Is anyone else involved in choosing?'],
      ['Budget range', 'Only where price varies a lot; ranges, after need'],
      ['Next step', 'Would a call or a visit suit you better, and when?'],
    ];
    let y = top;
    const rowH = 104;
    const gap = 14;
    steps.forEach(([t, s], i) => {
      const fill = i === 5 ? C.okSoft : C.secondary;
      svg += rect(PAD, y, IW, rowH, { fill, stroke: 'none' });
      svg += numCircle(PAD + 52, y + rowH / 2, i + 1, { r: 28 });
      svg += text(PAD + 104, y + 44, t, { size: 27, weight: 700 });
      svg += text(PAD + 104, y + 80, s, { size: 22, fill: C.muted });
      y += rowH + gap;
    });
    y += 10;
    svg += arrow(W / 2, y, W / 2, y + 50);
    y += 70;
    const p = pill(PAD, y, 'THEN ONE OF THREE OUTCOMES', { size: 20, fill: C.brandSoft, color: C.ink });
    svg += p.svg;
    y += 62;
    const outs = [
      ['Hand over', 'Fits, asks for a person, or a question the AI cannot answer'],
      ['Book directly', 'Fits and wants to move; answers go with the booking'],
      ['Polite no or not now', 'Reason recorded; "not now" goes to nurture'],
    ];
    const bw = (IW - 2 * 24) / 3;
    let maxH = 0;
    const boxes = outs.map(([t, s], i) => box(PAD + i * (bw + 24), y, bw, 190, t, s, { titleSize: 26, subSize: 21, fill: C.brandSoft, stroke: C.brandSoft }));
    boxes.forEach((b) => { svg += b.svg ?? b; });
    maxH = 190;
    y += maxH;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Lead Qualification Questions: What to Ask', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'For inbound leads, by form, chat, text and phone, with hand-over rules.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Ask', 'Need, fit, timing', C.secondary],
      ['Place', 'The right channel', C.okSoft],
      ['Hand over', 'When a person takes it', C.brandSoft],
    ];
    const bw = 340;
    const gap = (1060 - bw * 3) / 2;
    let boxes = '';
    items.forEach(([t, s, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 150, t, s, { titleSize: 28, subSize: 21, fill: f, stroke: f });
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

const page = {
  slug: 'blog/lead-qualification-questions',
  contentDir: 'content/seo-content/blog-lead-generation-topic-seo',
  images: [
    { file: 'question-flow.webp', heading: 'Lead qualification questions at a glance', w: W, h: flow.h, svg: flow.svg,
      alt: 'Lead qualification question flow for inbound leads: 1 need, 2 fit (service, location and size), 3 timing, 4 who decides, 5 a budget range only where price varies a lot, 6 the next step. Then one of three outcomes: hand over to a person, book directly, or a polite no or not now.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Lead Qualification Questions: What to Ask, a Clickmasters guide: ask, place each question on the right channel, hand over.' },
  ],
};

export default page;
