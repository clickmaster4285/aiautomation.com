import { getStaticPages } from '../sitemap_utils';
import { canonicalUrl } from '@/lib/canonical';

// Generated once at build time. No <lastmod>: the only date available here is the build time, which marks
// every URL as changed on every deploy and teaches Google to ignore lastmod. Add it back per URL only
// from a real content-change date (as sitemap_blogs.xml does).
export const dynamic = 'force-static';

export async function GET() {
  
  // Get all static pages from the app directory
  const pages = getStaticPages();

  // Debug: Log what we found
  if (process.env.NODE_ENV === 'development') {
    console.log('Generating pages sitemap with:', pages);
  }

  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

  // Add all pages
  for (const page of pages) {
    const url = canonicalUrl(page === '' ? '/' : page);
    const priority = page === '' ? '1.0' : '0.8';
    const changefreq = page === '' ? 'yearly' : 'monthly';
    
    sitemap += `
  <url>
    <loc>${url}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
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