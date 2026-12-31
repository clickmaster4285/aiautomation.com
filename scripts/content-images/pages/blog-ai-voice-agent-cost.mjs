// scripts/content-images/pages/blog-ai-voice-agent-cost.mjs
// Diagrams for /blog/ai-voice-agent-cost (content/blog/ai-voice-agent-cost.ts).
// 1280px canvas for the article column. Example prices are list prices read on 15 Dec 2026, matching the article.
// If the article's prices are updated, update this file and regenerate. Keep the `height` value in the article file
// in sync (generate.mjs prints it).
import { C, frame, box, text, rect, pill, textBlock, numCircle, SERIF } from '../lib.mjs';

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

// 1. Seven lines on the bill, grouped by how they are charged -------------------------------
const lines = compose(
  {
    kicker: 'AI voice agent cost',
    title: 'The seven lines on an AI voice agent bill',
    subtitle: 'Headline rates rarely include all seven. Examples: list prices, 15 December 2026.',
  },
  (top) => {
    let svg = '';
    const groups = [
      ['Charged per minute of talk', C.secondary, [
        ['Voice platform', 'Retell voice infrastructure $0.055/min; Vapi hosting $0.05/min'],
        ['Language model', 'Per minute on some platforms, per token from the provider'],
        ['Speech recognition and voice', 'Retell voices $0.015/min; ElevenLabs voices from $0.040/min'],
        ['Phone minutes', 'Twilio US local inbound $0.0085/min; outbound $0.014/min'],
      ]],
      ['Charged per month', C.okSoft, [
        ['Phone numbers', 'Twilio local $1.15/mo; toll-free $2.15/mo'],
        ['Capacity', 'Concurrent calls above the plan’s limit'],
      ]],
      ['Charged per minute or per call, if used', C.brandSoft, [
        ['Add-ons', 'Recording, denoising, removing personal data, branded caller ID'],
      ]],
    ];
    let y = top;
    let n = 1;
    const rowH = 104;
    const gap = 14;
    groups.forEach(([label, fill, items]) => {
      const p = pill(PAD, y, label.toUpperCase(), { size: 20, fill, color: C.ink });
      svg += p.svg;
      y += 62;
      items.forEach(([t, s]) => {
        svg += rect(PAD, y, IW, rowH, { fill, stroke: 'none' });
        svg += numCircle(PAD + 52, y + rowH / 2, n, { r: 28 });
        svg += text(PAD + 104, y + 44, t, { size: 27, weight: 700 });
        svg += text(PAD + 104, y + 80, s, { size: 22, fill: C.muted });
        y += rowH + gap;
        n += 1;
      });
      y += 22;
    });
    return { svg, height: y - top - 22 - gap };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'AI Voice Agent Cost: What You Actually Pay', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Every line on the bill, priced from vendor pages, with a worked month.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Per minute', 'Platform, model, voice', C.secondary],
      ['Per month', 'Numbers and capacity', C.okSoft],
      ['If used', 'Add-ons and transfers', C.brandSoft],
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
  slug: 'blog/ai-voice-agent-cost',
  contentDir: 'content/seo-content/blog-voice-agents-topic-seo',
  images: [
    { file: 'seven-lines.webp', heading: 'The seven lines on an AI voice agent bill', w: W, h: lines.h, svg: lines.svg,
      alt: 'The seven lines on an AI voice agent bill, grouped by how they are charged. Per minute of talk: 1 voice platform, 2 language model, 3 speech recognition and voice, 4 phone minutes. Per month: 5 phone numbers, 6 capacity. Per minute or per call if used: 7 add-ons.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Voice Agent Cost: What You Actually Pay, a Clickmasters guide: per-minute, per-month and add-on charges.' },
  ],
};

export default page;
