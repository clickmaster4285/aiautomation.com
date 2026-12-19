// lib/figure-alt.ts
// Diagram alt texts are written as "Short name: full description" or "Short sentence. Full description".
// Alt text over about 100 characters is hard to listen to and flagged by crawlers, so the image gets the short
// part and the full description stays on the page as a visible text version under the diagram (same words,
// nothing hidden). Used by the pillar/industry Figure (components/pillar/shared.tsx) and blog figures
// (app/blog/[slug]/page.tsx).

const MAX_ALT = 100;

export function splitAlt(alt: string): { short: string; long?: string } {
  if (alt.length <= MAX_ALT) return { short: alt };
  const colon = alt.indexOf(': ');
  const stop = alt.indexOf('. ');
  const cuts = [colon, stop].filter((i) => i > 0 && i <= MAX_ALT);
  if (!cuts.length) return { short: alt };
  return { short: alt.slice(0, Math.min(...cuts)), long: alt };
}
