import { getServices } from '../sitemap_utils';
import { canonicalUrl } from '@/lib/canonical';

// Generated once at build time. <lastmod> appears only for pages with a real content date (lastReviewed in
// content/services/*). Never fall back to the build time: it marks every URL as changed on every deploy
// and teaches Google to ignore lastmod.
export const dynamic = 'force-static';

export async function GET() {
  
  // Get all services and their sub-pages from the app directory
  const services = getServices();

  // Debug: Log what we found (only in development)
  if (process.env.NODE_ENV === 'development') {
    console.log('Generating services sitemap with:', services);
    console.log('Total services:', services.length);
    console.log('Total sub-pages:', services.reduce((acc, s) => acc + s.subPages.length, 0));
  }

  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

  // If no services found, add a comment
  if (services.length === 0) {
    sitemap += `
  <!-- No service pages found -->`;
  }

  // Add all services and their sub-pages
  for (const service of services) {
    // Add the main service page
    sitemap += `
  <url>
    <loc>${canonicalUrl(service.path)}</loc>${service.date ? `
    <lastmod>${service.date}</lastmod>` : ''}
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
    
    // Add sub-pages if they exist
    if (service.subPages && service.subPages.length > 0) {
      for (const subPage of service.subPages) {
        const cleanSubPage = subPage.replace(/\/index$/, '').replace(/\/page$/, '');
        sitemap += `
  <url>
    <loc>${canonicalUrl(cleanSubPage)}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>`;
      }
    }
  }

  sitemap += `
</urlset>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}