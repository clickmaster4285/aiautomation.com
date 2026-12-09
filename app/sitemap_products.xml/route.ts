import { getProducts } from '../sitemap_utils';
import { canonicalUrl } from '@/lib/canonical';

// Generated once at build time: the URL list only changes with a deploy, so lastmod is the build time
// (not the request time, which told crawlers every URL changed on every fetch).
export const dynamic = 'force-static';

export async function GET() {
  const lastModified = new Date().toISOString();

  // /products, the category pages (/products/<service>) and their child pages (/products/<service>/<slug>).
  const products = getProducts();

  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

  for (const path of products) {
    // The hub and category pages rank above the individual product pages.
    const depth = path.split('/').filter(Boolean).length;
    const priority = depth <= 2 ? '0.8' : '0.7';
    sitemap += `
  <url>
    <loc>${canonicalUrl(path)}</loc>
    <lastmod>${lastModified}</lastmod>
    <changefreq>monthly</changefreq>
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
