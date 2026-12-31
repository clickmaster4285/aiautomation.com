// scripts/content-images/pages/blog-ai-voice-agent-testing.mjs
// Diagrams for /blog/ai-voice-agent-testing (content/blog/ai-voice-agent-testing.ts).
// 1280px canvas for the article column. Labels repeat the article's own words; no prices, no latency figures,
// no statistics, no company claims. The coverage matrix is a planning aid, not a vendor claim.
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

// 1. Where response delay comes from ----------------------------------------------------------
const delay = compose(
  {
    kicker: 'Test 1: Response delay',
    title: 'Where the silence comes from',
    subtitle: 'The caller hears every step. A platform dashboard usually shows only the middle ones.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Caller stops speaking', '', C.paper, false],
      ['Phone network', 'Audio travels to the voice platform', C.secondary, false],
      ['End of turn', 'The system decides the caller has finished', C.brandSoft, true],
      ['Speech to text', 'The words are transcribed', C.secondary, true],
      ['Language model', 'Starts the reply, sometimes after a calendar or CRM lookup', C.secondary, true],
      ['Text to speech', 'The reply becomes audio', C.secondary, true],
      ['Phone network', 'Audio travels back to the caller', C.secondary, false],
      ['Caller hears the reply', '', C.okSoft, false],
    ];
    const bw = IW - 300;
    const bh = 130;
    const gap = 22;
    let y = top;
    let platTop = 0;
    let platBot = 0;
    steps.forEach(([t, sub, fill, plat], i) => {
      const h = sub ? bh : 96;
      svg += box(PAD, y, bw, h, t, sub, { titleSize: 25, subSize: 20, fill, stroke: fill === C.paper ? C.border : fill });
      if (plat && !platTop) platTop = y;
      if (plat) platBot = y + h;
      if (i < steps.length - 1) svg += arrow(PAD + 60, y + h, PAD + 60, y + h + gap - 4);
      y += h + gap;
    });
    const end = y - gap;
    // Brackets
    const bx1 = PAD + bw + 40;
    const bx2 = PAD + bw + 170;
    const bracket = (x, y1, y2, label1, label2, color) =>
      `<path d="M${x - 14} ${y1} H${x} V${y2} H${x - 14}" fill="none" stroke="${color}" stroke-width="4"/>` +
      text(x + 16, (y1 + y2) / 2 - 6, label1, { size: 20, weight: 700, fill: color }) +
      text(x + 16, (y1 + y2) / 2 + 22, label2, { size: 20, weight: 700, fill: color });
    svg += bracket(bx1, platTop, platBot, 'Platform', 'turn gap', C.brand);
    svg += bracket(bx2, top, end, 'Mouth-to-', 'ear gap', C.ink);
    return { svg, height: end - top };
  }
);

// 2. Which method proves which test -----------------------------------------------------------
const coverage = compose(
  {
    kicker: 'Simulated callers, recordings and real calls',
    title: 'Which test method proves what',
    subtitle: 'Use simulated callers for breadth. Only real calls reach the phone network.',
  },
  (top) => {
    let svg = '';
    const cols = ['Simulated caller', 'Recording replay', 'Browser call', 'Real phone call', 'Supervised launch'];
    // 2 = proves it, 1 = partly, 0 = cannot
    const rows = [
      ['Response delay', [1, 0, 1, 2, 2]],
      ['Turn-taking', [2, 0, 2, 2, 2]],
      ['Interruptions and noise', [1, 0, 1, 2, 2]],
      ['Transfers, keypad, texts', [0, 0, 0, 2, 2]],
      ['Misheard details', [1, 2, 1, 2, 1]],
      ['Legal moments', [2, 0, 2, 2, 2]],
      ['Cost per completed call', [0, 0, 0, 1, 2]],
    ];
    const labelW = 330;
    const cw = (IW - labelW) / cols.length;
    const headH = 110;
    const rh = 92;
    let y = top;
    svg += rect(PAD, y, IW, headH, { fill: C.secondary, stroke: C.secondary, r: 12 });
    cols.forEach((c, i) => {
      const cx = PAD + labelW + cw * i + cw / 2;
      const words = c.split(' ');
      svg += text(cx, y + 48, words[0], { size: 19, weight: 700, anchor: 'middle' });
      if (words[1]) svg += text(cx, y + 74, words.slice(1).join(' '), { size: 19, weight: 700, anchor: 'middle' });
    });
    y += headH;
    rows.forEach(([label, vals], r) => {
      if (r % 2 === 1) svg += rect(PAD, y, IW, rh, { fill: '#FAFAFA', stroke: 'none', r: 0 });
      svg += text(PAD + 20, y + rh / 2 + 8, label, { size: 22, weight: 600 });
      vals.forEach((v, i) => {
        const cx = PAD + labelW + cw * i + cw / 2;
        const cy = y + rh / 2;
        if (v === 2) svg += `<circle cx="${cx}" cy="${cy}" r="17" fill="${C.brand}"/>`;
        else if (v === 1) svg += `<circle cx="${cx}" cy="${cy}" r="15" fill="none" stroke="${C.brand}" stroke-width="4"/>`;
        else svg += `<line x1="${cx - 12}" y1="${cy}" x2="${cx + 12}" y2="${cy}" stroke="${C.muted}" stroke-width="3"/>`;
      });
      svg += `<line x1="${PAD}" y1="${y + rh}" x2="${PAD + IW}" y2="${y + rh}" stroke="${C.border}" stroke-width="2"/>`;
      y += rh;
    });
    y += 40;
    svg += `<circle cx="${PAD + 17}" cy="${y}" r="17" fill="${C.brand}"/>` + text(PAD + 48, y + 8, 'Can prove it', { size: 20 });
    svg += `<circle cx="${PAD + 300}" cy="${y}" r="15" fill="none" stroke="${C.brand}" stroke-width="4"/>` + text(PAD + 330, y + 8, 'Partly', { size: 20 });
    svg += `<line x1="${PAD + 470}" y1="${y}" x2="${PAD + 494}" y2="${y}" stroke="${C.muted}" stroke-width="3"/>` + text(PAD + 510, y + 8, 'Cannot', { size: 20 });
    return { svg, height: y + 20 - top };
  }
);

// Open Graph ---------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'AI Voice Agent Testing: 7 Tests', 1060, { size: 60, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'What only a real phone call shows, checked before the agent takes calls.', 1060, { size: 27, fill: C.muted });
    const y = 410;
    const items = [
      ['Delay', 'As the caller hears it', C.secondary],
      ['Transfers', 'On a real phone line', C.brandSoft],
      ['Cost', 'Per completed call', C.okSoft],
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
  delay: 'Test 1: Response delay, as the caller hears it',
  coverage: 'Simulated callers, recordings and real calls: what each can prove',
};

const page = {
  slug: 'blog/ai-voice-agent-testing',
  contentDir: 'content/seo-content/blog-voice-agent-testing-seo',
  images: [
    { file: 'delay.webp', heading: H2.delay, w: W, h: delay.h, svg: delay.svg,
      alt: 'Where response delay comes from: the caller stops speaking; the audio crosses the phone network; the system decides the caller has finished; speech is turned into text; the language model starts its reply, sometimes after a lookup; the reply is turned into speech; and the audio crosses the network back to the caller. The platform turn gap covers only the middle steps; the mouth-to-ear gap covers all of them.' },
    { file: 'coverage.webp', heading: H2.coverage, w: W, h: coverage.h, svg: coverage.svg,
      alt: 'Which test method proves what: simulated callers prove turn-taking and the legal moments and partly cover delay, interruptions and misheard details; recording replay proves misheard details; a browser call is like a simulated caller with a person listening; real phone calls prove every test except cost, which they cover partly; a supervised launch proves all of them except misheard details, which it covers partly. Only real calls and a supervised launch reach transfers, keypad input and text messages.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Voice Agent Testing: 7 Tests, a Clickmasters guide: response delay as the caller hears it, transfers tested on a real phone line, and cost per completed call.' },
  ],
};

export default page;
