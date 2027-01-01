// scripts/content-images/pages/blog-production-deployment-readiness-automation.mjs
// Share image (1200x630) for the deployment readiness post (content/blog/production-deployment-readiness-automation.ts).
// The banner, workflow and architecture diagrams of this post are SVG files kept in
// public/images/blog/production-deployment-readiness-automation/ and are edited there; this script only reuses banner.svg.
// After running it, set ogImage in the article to '/images/blog/production-deployment-readiness-automation/og.webp'.
import fs from 'node:fs';
import { C, text, rect, pill, textBlock, SERIF } from '../lib.mjs';

const banner = () =>
  fs
    .readFileSync(new URL('../../../public/images/blog/production-deployment-readiness-automation/banner.svg', import.meta.url), 'utf8')
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '');

const og = () => {
  const p = pill(70, 50, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
  const title = textBlock(70, 158, 'Production Deployment Readiness Automation', 1060, { size: 48, weight: 700, family: SERIF });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
    rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) + `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
    p.svg + title.svg + text(70, 204, 'Verify every change before it reaches production', { size: 26, fill: C.muted }) +
    `<g transform="translate(60,238) scale(0.845)" font-family="Inter, 'Segoe UI', Arial, Helvetica, sans-serif">${banner()}</g></svg>`;
};

const page = {
  slug: 'blog/production-deployment-readiness-automation',
  contentDir: 'content/seo-content/blog-production-deployment-readiness-automation-seo',
  images: [
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og,
      alt: 'Production Deployment Readiness Automation, a Clickmasters guide: a release pipeline with build, test and scan passed, stopped at a closed gate before production because the recovery plan is missing.' },
  ],
};

export default page;
