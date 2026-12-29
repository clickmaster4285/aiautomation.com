import { getStaticPages, getServices, getSolutions, getProducts, getIndustries, getBlogPosts, getPlatforms } from '../sitemap_utils';

const siteUrl = "https://clickmastersaiautomation.com";

// Generated once at build time. A child sitemap gets <lastmod> only where its pages have real content dates
// (the newest one). The build time is never used: it marked every sitemap as changed on every deploy.
export const dynamic = 'force-static';

const lastmod = (dates: (string | undefined)[]) => {
  const newest = dates.filter((d): d is string => !!d).sort().pop();
  return newest ? `\n    <lastmod>${newest}</lastmod>` : '';
};

export async function GET() {
  
  // Get all dynamic data
  const services = getServices();
  const solutions = getSolutions();
  const products = getProducts();
  const industries = getIndustries();
  const blogs = getBlogPosts();
  const platforms = getPlatforms();

  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

  // Always include pages sitemap
  sitemap += `
  <sitemap>
    <loc>${siteUrl}/sitemap_pages.xml</loc>
  </sitemap>`;

  if (services.length > 0) {
    sitemap += `
  <sitemap>
    <loc>${siteUrl}/sitemap_services.xml</loc>${lastmod(services.map((s) => s.date))}
  </sitemap>`;
  }

  if (solutions.length > 0) {
    sitemap += `
  <sitemap>
    <loc>${siteUrl}/sitemap_solutions.xml</loc>
  </sitemap>`;
  }

  if (products.length > 0) {
    sitemap += `
  <sitemap>
    <loc>${siteUrl}/sitemap_products.xml</loc>
  </sitemap>`;
  }

  if (industries.length > 0) {
    sitemap += `
  <sitemap>
    <loc>${siteUrl}/sitemap_industries.xml</loc>
  </sitemap>`;
  }

  if (blogs.length > 0) {
    sitemap += `
  <sitemap>
    <loc>${siteUrl}/sitemap_blogs.xml</loc>${lastmod(blogs.map((b) => b.date))}
  </sitemap>`;
  }

  if (platforms.length > 0) {
    sitemap += `
  <sitemap>
    <loc>${siteUrl}/sitemap_platforms.xml</loc>
  </sitemap>`;
  }

  sitemap += `
</sitemapindex>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}