// scripts/content-images/lib.mjs
// SVG helpers for content diagrams. Diagrams are code (real page content), not stock art.
// Every builder returns an SVG string; generate.mjs renders it to WebP with sharp.
// Design units: a 1920px-wide canvas (rendered at 3840px for the full-size file).

export const C = {
  // From app/globals.css (light theme): --brand oklch(0.62 0.22 25), --ink oklch(0.16 0.01 0), etc.
  brand: '#E0423F',
  brandSoft: '#FCECEB',
  ink: '#1C1A1A',
  paper: '#FFFFFF',
  secondary: '#F4F4F4',
  muted: '#4D4A4A', // darker than the site's muted text: diagrams are shown at ~0.6x, so light grey went faint
  border: '#E2E2E2',
  ok: '#1F7A4D',
  okSoft: '#E7F4ED',
};
// Inter / Playfair are web fonts the renderer may not have; fall back to common system fonts.
export const FONT = "Inter, 'Segoe UI', Arial, Helvetica, sans-serif";
export const SERIF = "'Playfair Display', Georgia, 'Times New Roman', serif";
export const MONO = "Consolas, 'Courier New', monospace";

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Estimated glyph width (sans) as a fraction of font size. Conservative so text never overflows. */
const GLYPH = 0.56;

/** Word-wrap text to lines that fit maxWidth at the given size. */
export function wrap(str, maxWidth, size, glyph = GLYPH) {
  const max = Math.max(1, Math.floor(maxWidth / (size * glyph)));
  const lines = [];
  let line = '';
  for (const word of String(str).split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > max && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

export function text(x, y, str, { size = 28, weight = 400, fill = C.ink, anchor = 'start', family = FONT, italic = false } = {}) {
  return `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}"${italic ? ' font-style="italic"' : ''}>${esc(str)}</text>`;
}

/** Multi-line wrapped text block; returns { svg, height }. */
export function textBlock(x, y, str, maxWidth, opts = {}) {
  const size = opts.size ?? 28;
  const lh = opts.lineHeight ?? 1.3;
  const lines = wrap(str, maxWidth, size);
  const svg = lines.map((l, i) => text(x, y + i * size * lh, l, opts)).join('');
  return { svg, height: lines.length * size * lh, lines: lines.length };
}

export function rect(x, y, w, h, { fill = C.paper, stroke = C.border, sw = 2, r = 18 } = {}) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
}

/** Card with a title and a wrapped subtitle. */
export function box(x, y, w, h, title, subtitle = '', { fill = C.paper, stroke = C.border, titleFill = C.ink, titleSize = 32, subSize = 24, center = false } = {}) {
  const pad = 28;
  const tx = center ? x + w / 2 : x + pad;
  const anchor = center ? 'middle' : 'start';
  const t = textBlock(tx, y + pad + titleSize, title, w - pad * 2, { size: titleSize, weight: 700, fill: titleFill, anchor });
  const s = subtitle
    ? textBlock(tx, y + pad + titleSize + t.height + 4, subtitle, w - pad * 2, { size: subSize, fill: C.muted, anchor })
    : { svg: '', height: 0 };
  const need = pad * 2 + t.height + s.height + (subtitle ? 10 : 0);
  if (need > h + 1) throw new Error(`box overflow: "${title}" needs ${Math.ceil(need)}px, has ${h}px`);
  return rect(x, y, w, h, { fill, stroke }) + t.svg + s.svg;
}

export function arrow(x1, y1, x2, y2, { stroke = C.muted, sw = 3 } = {}) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}" marker-end="url(#arrow)"/>`;
}

export function path(d, { stroke = C.muted, sw = 3, fill = 'none', dash = '' } = {}) {
  return `<path d="${d}" stroke="${stroke}" stroke-width="${sw}" fill="${fill}"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#arrow)"/>`;
}

export function pill(x, y, label, { fill = C.brandSoft, color = C.brand, size = 22 } = {}) {
  const w = label.length * size * 0.62 + 36;
  return { svg: rect(x, y, w, size + 22, { fill, stroke: 'none', r: (size + 22) / 2 }) + text(x + w / 2, y + size + 5, label, { size, weight: 700, fill: color, anchor: 'middle' }), w };
}

export function numCircle(cx, cy, n, { r = 30, fill = C.brand, color = C.paper } = {}) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>` + text(cx, cy + r * 0.36, String(n), { size: r, weight: 700, fill: color, anchor: 'middle' });
}

const DEFS = `<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C.muted}"/></marker></defs>`;

/** Common frame: background, kicker, title, subtitle, body, footer brand mark. */
export function frame({ w = 1920, h, kicker, title, subtitle = '', body, footer = 'clickmastersaiautomation.com' }) {
  const pad = 80;
  let y = pad + 30;
  let head = '';
  if (kicker) {
    const p = pill(pad, y - 30, kicker.toUpperCase(), { size: 20 });
    head += p.svg;
    y += 50;
  }
  const t = textBlock(pad, y + 40, title, w - pad * 2, { size: 54, weight: 700, family: SERIF });
  head += t.svg;
  y += 40 + t.height;
  if (subtitle) {
    const s = textBlock(pad, y + 10, subtitle, w - pad * 2, { size: 28, fill: C.muted });
    head += s.svg;
    y += 10 + s.height;
  }
  const top = y + 30;
  return {
    top,
    svg: (inner) =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${DEFS}` +
      rect(0, 0, w, h, { fill: C.paper, stroke: 'none', r: 0 }) +
      head +
      inner +
      `<line x1="${pad}" y1="${h - 70}" x2="${w - pad}" y2="${h - 70}" stroke="${C.border}" stroke-width="2"/>` +
      text(pad, h - 32, 'Clickmasters AI Automation', { size: 22, weight: 700, fill: C.ink }) +
      text(w - pad, h - 32, footer, { size: 22, fill: C.muted, anchor: 'end' }) +
      `</svg>`,
    bodyPlaceholder: body,
  };
}

/** Layered architecture: rows top → bottom. layers: [{title, subtitle, tag?}] */
export function stack({ x, y, w, layers, rowH = 128, gap = 18 }) {
  return layers
    .map((l, i) => {
      const ry = y + i * (rowH + gap);
      const accent = i === 0 ? C.brand : C.ink;
      return (
        rect(x, ry, w, rowH, { fill: i % 2 ? C.secondary : C.paper }) +
        `<rect x="${x}" y="${ry}" width="14" height="${rowH}" rx="7" fill="${accent}"/>` +
        numCircle(x + 70, ry + rowH / 2, i + 1, { r: 28 }) +
        text(x + 130, ry + 54, l.title, { size: 34, weight: 700 }) +
        textBlock(x + 130, ry + 94, l.subtitle, w - 170 - (l.tag ? 380 : 0), { size: 24, fill: C.muted }).svg +
        (l.tag ? text(x + w - 40, ry + 54, l.tag, { size: 22, weight: 700, fill: C.brand, anchor: 'end' }) : '')
      );
    })
    .join('');
}

/** Numbered step flow wrapping into rows. steps: [{title, subtitle, foot?}] */
export function sequence({ x, y, w, steps, perRow = 3, boxH = 250, gapX = 50, gapY = 70 }) {
  const bw = (w - gapX * (perRow - 1)) / perRow;
  let out = '';
  steps.forEach((s, i) => {
    const row = Math.floor(i / perRow);
    const col = i % perRow;
    const bx = x + col * (bw + gapX);
    const by = y + row * (boxH + gapY);
    out += rect(bx, by, bw, boxH, { fill: C.paper });
    out += numCircle(bx + 50, by + 50, i + 1, { r: 26 });
    out += text(bx + 92, by + 60, s.title, { size: 32, weight: 700 });
    const sub = textBlock(bx + 30, by + 118, s.subtitle, bw - 60, { size: 23, fill: C.muted });
    out += sub.svg;
    if (s.foot) {
      out += `<line x1="${bx + 30}" y1="${by + boxH - 64}" x2="${bx + bw - 30}" y2="${by + boxH - 64}" stroke="${C.border}" stroke-width="2"/>`;
      out += textBlock(bx + 30, by + boxH - 30, s.foot, bw - 60, { size: 21, weight: 700, fill: C.brand }).svg;
    }
    const need = 118 + sub.height + (s.foot ? 80 : 20);
    if (need > boxH) throw new Error(`sequence overflow: step "${s.title}" needs ${Math.ceil(need)}px`);
    if (col < perRow - 1 && i < steps.length - 1) out += arrow(bx + bw + 6, by + boxH / 2, bx + bw + gapX - 8, by + boxH / 2);
    if (col === perRow - 1 && i < steps.length - 1) {
      const nx = x + bw / 2;
      const ny = by + boxH + gapY;
      out += path(`M ${bx + bw / 2} ${by + boxH + 4} L ${bx + bw / 2} ${by + boxH + gapY / 2} L ${nx} ${by + boxH + gapY / 2} L ${nx} ${ny - 6}`);
    }
  });
  return out;
}

/** Question chain: each question has a "yes" outcome to the right; "no" continues down. */
export function decisionChain({ x, y, w, items, rowH = 120, gap = 34, qW = 980 }) {
  let out = '';
  items.forEach((it, i) => {
    const ry = y + i * (rowH + gap);
    out += box(x, ry, qW, rowH, it.q, '', { titleSize: 29 });
    const ox = x + qW + 170;
    out += arrow(x + qW + 8, ry + rowH / 2, ox - 10, ry + rowH / 2, { stroke: C.ok });
    out += text(x + qW + 85, ry + rowH / 2 - 14, 'Yes', { size: 22, weight: 700, fill: C.ok, anchor: 'middle' });
    out += box(ox, ry, w - (ox - x), rowH, it.yes, it.yesNote || '', { fill: C.okSoft, stroke: C.okSoft, titleSize: 27, subSize: 21 });
    if (i < items.length - 1) {
      out += arrow(x + 90, ry + rowH + 4, x + 90, ry + rowH + gap - 6);
      out += text(x + 110, ry + rowH + gap / 2 + 8, 'No', { size: 21, weight: 700, fill: C.muted });
    }
  });
  return out;
}

/** Simple table. columns: header strings; rows: arrays of cell strings; colW: widths. */
export function table({ x, y, colW, columns, rows, size = 23, headSize = 21, pad = 22, highlightFirst = true }) {
  const lh = size * 1.3;
  let out = '';
  const totalW = colW.reduce((a, b) => a + b, 0);
  const headH = headSize + pad * 2;
  out += rect(x, y, totalW, headH, { fill: C.ink, stroke: C.ink, r: 12 });
  let cx = x;
  columns.forEach((c, i) => {
    out += text(cx + pad, y + pad + headSize - 2, c.toUpperCase(), { size: headSize, weight: 700, fill: C.paper });
    cx += colW[i];
  });
  let ry = y + headH;
  rows.forEach((row, ri) => {
    const cells = row.map((cell, i) => wrap(cell, colW[i] - pad * 2, size));
    const rh = Math.max(...cells.map((l) => l.length)) * lh + pad * 2;
    out += rect(x, ry, totalW, rh, { fill: ri % 2 ? C.secondary : C.paper, stroke: C.border, r: 0 });
    let cx2 = x;
    cells.forEach((lines, i) => {
      lines.forEach((l, li) =>
        (out += text(cx2 + pad, ry + pad + size + li * lh - 4, l, {
          size,
          weight: i === 0 && highlightFirst ? 700 : 400,
          fill: i === 0 && highlightFirst ? C.ink : C.muted,
        }))
      );
      cx2 += colW[i];
    });
    ry += rh;
  });
  return { svg: out, height: ry - y };
}

/** Four numbered stages in a 2x2 grid (1280x420), used as the image at the top of a blog post. */
export function stageBanner(stages) {
  const w = 1280;
  const h = 420;
  const pad = 30;
  const gap = 24;
  const bw = (w - pad * 2 - gap) / 2;
  const bh = (h - pad * 2 - gap) / 2;
  const fills = [C.secondary, C.brandSoft, C.okSoft, C.secondary];
  const cells = stages.map((t, i) => {
    const x = pad + (i % 2) * (bw + gap);
    const y = pad + Math.floor(i / 2) * (bh + gap);
    return (
      rect(x, y, bw, bh, { fill: fills[i], stroke: fills[i], r: 20 }) +
      numCircle(x + 84, y + bh / 2, i + 1, { r: 44 }) +
      text(x + 156, y + bh / 2 + 21, t, { size: 62, weight: 700 })
    );
  });
  const svg = () =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
    rect(0, 0, w, h, { fill: C.paper, stroke: 'none', r: 0 }) + cells.join('') + '</svg>';
  return { w, h, svg };
}
