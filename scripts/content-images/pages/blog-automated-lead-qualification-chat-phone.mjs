// scripts/content-images/pages/blog-automated-lead-qualification-chat-phone.mjs
// Diagram for the automated lead qualification blog post (content/blog/<slug>.ts).
// 1280px canvas for the article column. Inbound channels on the top row feed one shared lead record; the record moves
// through matching, conversation, structured answers and evaluation, then splits into four statuses, each with its next
// step. No statistics, vendor or company claims. Keep the `height` in the article file in sync (1920 * h / 1280).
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

const WHO = {
  rules: ['Rules', C.paper],
  ai: ['AI', C.brandSoft],
  crm: ['CRM', C.secondary],
};

const workflow = compose(
  {
    kicker: 'Automated lead qualification',
    title: 'Every channel writes to the same lead record.',
    subtitle: 'A lead who chats and then calls is not asked the same questions twice.',
  },
  (top) => {
    let svg = '';
    // Channels row
    const channels = ['Website chat', 'Phone call', 'Web form', 'Email or text'];
    const cg = 16;
    const cw = (IW - cg * 3) / 4;
    const ch = 70;
    let y = top + 10;
    channels.forEach((c, i) => {
      const x = PAD + i * (cw + cg);
      svg += rect(x, y, cw, ch, { fill: C.secondary, stroke: 'none', r: 14 });
      svg += text(x + cw / 2, y + ch / 2 + 8, c, { size: 22, weight: 700, anchor: 'middle' });
      svg += arrow(x + cw / 2, y + ch + 4, x + cw / 2, y + ch + 36);
    });
    y += ch + 40;
    const steps = [
      ['Match to one lead record', 'Phone or email first; existing customers flagged', 'rules'],
      ['Ask only what is missing', 'Earlier answers carried over from any channel', 'ai'],
      ['Store answers as fields', 'Need, fit, timing, source; transcript kept', 'crm'],
      ['Evaluate against criteria', 'Your written rules, with the reason recorded', 'rules'],
    ];
    const rowH = 88;
    const gap = 16;
    const tagW = 136;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, IW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 38, t, { size: 25, weight: 700 });
      svg += text(PAD + 84, y + 69, d, { size: 20, fill: C.muted });
      svg += rect(PAD + IW - tagW - 20, y + 21, tagW, rowH - 42, { fill, stroke: fill === C.paper ? C.border : 'none', r: 24 });
      svg += text(PAD + IW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 19, weight: 700, anchor: 'middle' });
      y += rowH;
      svg += arrow(PAD + IW / 2, y + 2, PAD + IW / 2, y + gap + (i === steps.length - 1 ? 18 : 0) - 2);
      y += gap + (i === steps.length - 1 ? 18 : 0);
    });
    // Four outcomes
    const outs = [
      ['Qualified', 'Route to the right rep and offer a booking', C.okSoft],
      ['Nurture', 'Reason and next date set; follow-up with consent', C.secondary],
      ['Not a fit', 'Reason recorded; polite close or referral', C.secondary],
      ['Needs a person', 'Handoff with fields, transcript and trigger', C.brandSoft],
    ];
    const og = 16;
    const ow = (IW - og) / 2;
    const oh = 160;
    outs.forEach(([t, d], i) => {
      const x = PAD + (i % 2) * (ow + og);
      const yy = y + Math.floor(i / 2) * (oh + og);
      svg += box(x, yy, ow, oh, t, d, { fill: outs[i][2], stroke: outs[i][2], titleSize: 25, subSize: 20 });
    });
    y += oh * 2 + og + 40;
    svg += box(PAD, y, IW, 200, 'Automation qualifies. Your team decides.', 'Rules apply the criteria you agree and record why. AI holds the conversation and turns answers into fields. Sales decides what happens with every qualified lead, and a person can take over at any point.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 200;
    return { svg, height: y - top };
  }
);

const ogImg = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Automated Lead Qualification', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Website chat, phone calls and web forms feeding one lead record, qualified and routed.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Capture', C.secondary],
      ['Qualify', C.brandSoft],
      ['Route', C.okSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 110, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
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

const WORKFLOW_ALT =
  'Automated lead qualification across channels: website chat, phone calls, web forms and email or text all feed one lead record. Rules match each inquiry to one lead record by phone or email first and flag existing customers; the AI asks only what is missing, carrying over earlier answers from any channel; the CRM stores answers as fields for need, fit, timing and source, with the transcript kept; rules evaluate the lead against your written criteria and record the reason. Each lead ends in one of four statuses: qualified, routed to the right rep with a booking offered; nurture, with a reason and next date and follow-up only with consent; not a fit, with the reason recorded and a polite close or referral; or needs a person, handed off with the fields, transcript and the trigger. Automation qualifies; your team decides.';

const page = {
  slug: 'blog/automated-lead-qualification-chat-phone',
  contentDir: 'content/seo-content/blog-automated-lead-qualification-chat-phone-seo',
  images: [
    { file: 'lifecycle.webp', heading: 'How one lead moves across channels to a status', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: ogImg.svg,
      alt: 'Automated Lead Qualification, a Clickmasters guide: capture, qualify, route.' },
  ],
};

export default page;
