import { getPlatforms } from '../sitemap_utils';
import { canonicalUrl } from '@/lib/canonical';

// Generated once at build time. No <lastmod>: the only date available here is the build time, which marks
// every URL as changed on every deploy and teaches Google to ignore lastmod. Add it back per URL only
// from a real content-change date (as sitemap_blogs.xml does).
export const dynamic = 'force-static';

export async function GET() {
  
  // Get all platforms from the app directory
  const platforms = getPlatforms();

  // Debug: Log what we found (only in development)
  if (process.env.NODE_ENV === 'development') {
    console.log('Generating platforms sitemap with:', platforms);
    console.log('Total platforms found:', platforms.length);
  }

  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

  // If no platforms found, add a comment
  if (platforms.length === 0) {
    sitemap += `
  <!-- No platform pages found -->`;
  }

  // Add all platforms
  for (const platform of platforms) {
    sitemap += `
  <url>
    <loc>${canonicalUrl(`/platforms/${platform}`)}</loc>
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