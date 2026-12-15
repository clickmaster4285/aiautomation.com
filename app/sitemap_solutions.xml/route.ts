import { getSolutions } from '../sitemap_utils';
import { canonicalUrl } from '@/lib/canonical';

// Generated once at build time. No <lastmod>: the only date available here is the build time, which marks
// every URL as changed on every deploy and teaches Google to ignore lastmod. Add it back per URL only
// from a real content-change date (as sitemap_blogs.xml does).
export const dynamic = 'force-static';

export async function GET() {
  
  // Get all solutions from the app directory
  const solutions = getSolutions();

  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

  // Add all solutions
  for (const solution of solutions) {
    sitemap += `
  <url>
    <loc>${canonicalUrl(`/solutions/${solution}`)}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`;
  }

  sitemap += `
</urlset>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}