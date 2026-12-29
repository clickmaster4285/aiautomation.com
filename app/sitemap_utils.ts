import { PROJECT_SLUGS, projectPath } from '@/content/projects/data';
import fs from 'fs';
import path from 'path';
import { LIVE_PRODUCT_PATH_LIST } from '@/content/products/routes';
import { allSolutionPaths } from '@/content/Solutions/pages';
import { blogArticles } from '@/content/blog';
import { getServiceBySlug } from '@/content/services/index';
import { isIndexableSolutionPath, isIndexableProductPath } from '@/lib/solution-indexing';

// Get all routes from the app directory
export function getAllRoutes(): string[] {
  const appDir = path.join(process.cwd(), 'app');
  const routes: string[] = [];
  
  // Skip these directories
  const excludeDirs = [
    'api',
    'favicon.ico',
    'robots.txt',
    'sitemap.xml',
    'sitemap_pages.xml',
    'sitemap_services.xml',
    'sitemap_solutions.xml',
    'sitemap_products.xml',
    'sitemap_industries.xml',
    'sitemap_blogs.xml',
    'sitemap_platforms.xml',
    'components',
    'content',
    'hooks',
    'lib',
    'utils',
    'styles',
    'public',
    'node_modules',
    'sitemap_utils.ts',
    'sitemap_utils.d.ts',
    'debug-routes',
    'debug-blogs',
    'debug-services',
    'debug-pages',
    'debug-platforms',
    'debug-industries',
    '(landing)',
  ];

  function scanDirectory(dir: string, basePath: string = '') {
    try {
      const items = fs.readdirSync(dir);
      
      for (const item of items) {
        // Skip excluded directories
        if (excludeDirs.includes(item)) continue;
        
        // Skip directories that start with ( ) like (landing)
        if (item.startsWith('(') && item.endsWith(')')) continue;
        
        const itemPath = path.join(dir, item);
        const stat = fs.statSync(itemPath);
        
        if (stat.isDirectory()) {
          // Check if this directory contains a page file
          const files = fs.readdirSync(itemPath);
          const hasPageFile = files.some(file => 
            file.match(/^page\.(tsx|jsx|js|ts)$/)
          );
          
          // Check if it's a dynamic route (has [slug] or [...slug])
          const isDynamic = item.includes('[') && item.includes(']');
          
          if (hasPageFile && !isDynamic) {
            // This is a route
            const routePath = basePath + '/' + item;
            // Clean up the route
            let cleanRoute = routePath.replace(/\/index$/, '').replace(/\/page$/, '');
            
            // Convert to lowercase for consistency
            cleanRoute = cleanRoute.toLowerCase();
            
            if (cleanRoute && !cleanRoute.includes('[')) {
              routes.push(cleanRoute);
            }
          }
          
          // Recursively scan subdirectories
          scanDirectory(itemPath, basePath + '/' + item);
        }
      }
    } catch (error) {
      console.error('Error scanning directory:', error);
    }
  }

  scanDirectory(appDir);
  
  // Add root route if not present
  if (!routes.includes('')) {
    routes.unshift('');
  }
  
  // Remove duplicates and sort
  const uniqueRoutes = [...new Set(routes)];
  uniqueRoutes.sort();
  
  return uniqueRoutes;
}

// Get only static pages
export function getStaticPages(): string[] {
  const allRoutes = getAllRoutes();
  
  const mainPages = [
    '',           // Home page
    '/about',
    '/about/our-approach',
    '/about/our-process',
    '/about/why-clickmasters',
    '/contact',
    '/platforms',
    '/industries',
    '/services',
    '/solutions',
    '/case-studies',
    '/free-automation-audit',
    '/privacy-policy',
    '/terms-conditions',
    // Declared canonical for the live case study. Alias slugs 301 here.
    '/case-studies/ai-receptionist-lead-response-automation',
    '/projects',
    ...PROJECT_SLUGS.map(projectPath),
  ];
  
  // Product pages have their own sitemap (sitemap_products.xml, see getProducts).
  return mainPages.filter(route =>
    allRoutes.includes(route) || route === '' || route.startsWith('/case-studies/') || route.startsWith('/projects/')
  );
}

// Get products: /products, the category pages and every child page. They come from dynamic routes
// (app/products/[service] and [service]/[slug]), so they are listed from the route registry, not a folder scan.
export function getProducts(): string[] {
  // Guides in NOINDEX_PRODUCT_PAGES (lib/solution-indexing.ts) stay live but are left out of the sitemap.
  return LIVE_PRODUCT_PATH_LIST.filter(isIndexableProductPath);
}

// Get services
// All services now live at the root level (main category pages removed),
// so we return a flat list of the 11 live service URLs with no sub-pages.
// `date` is the page's own lastReviewed or lastModified date (content/services/*). Pages without one get no <lastmod>.
export function getServices(): { path: string; subPages: string[]; date?: string }[] {
  const services = [
    { path: '/services/ai-automation', subPages: [] },
    { path: '/services/ai-agents-and-assistants', subPages: [] },
    { path: '/services/business-growth-automation', subPages: [] },
    { path: '/services/data-and-integration', subPages: [] },
    { path: '/services/ai-workflow-automation', subPages: [] },
    { path: '/services/business-process-automation', subPages: [] },
    { path: '/services/robotic-process-automation', subPages: [] },
    { path: '/services/ai-reporting-automation', subPages: [] },
    { path: '/services/ai-agent-development', subPages: [] },
    { path: '/services/ai-chatbots', subPages: [] },
    { path: '/services/ai-voice-agents', subPages: [] },
    { path: '/services/ai-lead-generation', subPages: [] },
    { path: '/services/ai-knowledge-assistants', subPages: [] },
    { path: '/services/ai-strategy-advisory', subPages: [] },
    { path: '/services/custom-ai-development', subPages: [] },
  ];
  return services.map((s) => {
    const content = getServiceBySlug(s.path.replace('/services/', ''));
    return { ...s, date: content?.lastReviewed ?? content?.lastModified };
  });
}

// Get solutions: every page below /solutions comes from the route registry
// (app/solutions/[service] and [service]/[slug] are dynamic, so there are no folders to scan).
// Only solution pages offered for indexing (lib/solution-indexing.ts) go in the sitemap.
export function getSolutions(): string[] {
  return allSolutionPaths().filter(isIndexableSolutionPath);
}

// Industries that are linked in the UI but do not have a published page yet.
export function getIndustries(): { slug: string; subPages: string[] }[] {
  const allRoutes = getAllRoutes();
  
  const excludeIndustries = [
    'logistics-supply-chain',
    'education'
  ];
  
  // Try to find industries in the routes
  const industryRoutes = allRoutes.filter(route => 
    route.startsWith('/industries') && 
    route !== '/industries' &&
    !route.includes('[')
  );
  
  // If industries found, extract them (excluding the ones we don't want)
  if (industryRoutes.length > 0) {
    const mainIndustries: string[] = [];
    const subPages: { [key: string]: string[] } = {};
    
    for (const route of industryRoutes) {
      const parts = route.split('/').filter(p => p !== '');
      if (parts.length === 2) {
        const slug = parts[1];
        // Skip excluded industries
        if (!excludeIndustries.includes(slug) && !mainIndustries.includes(slug)) {
          mainIndustries.push(slug);
        }
      } else if (parts.length > 2) {
        const industrySlug = parts[1];
        // Skip sub-pages of excluded industries
        if (!excludeIndustries.includes(industrySlug)) {
          if (!subPages[industrySlug]) {
            subPages[industrySlug] = [];
          }
          if (!subPages[industrySlug].includes(route)) {
            subPages[industrySlug].push(route);
          }
        }
      }
    }
    
    return mainIndustries.map(slug => ({
      slug: slug,
      subPages: subPages[slug] || [],
    }));
  }
  
  // Hardcoded fallback (excluding the ones you don't want)
  return [
    {
      slug: 'finance-accounting',
      subPages: [],
    },
    {
      slug: 'healthcare',
      subPages: [],
    },
    {
      slug: 'law-firms',
      subPages: [],
    },
    {
      slug: 'ecommerce',
      subPages: [],
    },
    {
      slug: 'saas',
      subPages: [],
    },
    {
      slug: 'real-estate',
      subPages: [],
    },
    {
      slug: 'professional-services',
      subPages: [],
    },
   
  ];
}

// The blog hub plus every code-owned article (content/blog). lastmod is the article's dateModified.
export function getBlogPosts(): { slug: string; subPages: string[]; date?: string }[] {
  const latest = blogArticles.reduce((d, a) => (a.dateModified > d ? a.dateModified : d), '');
  return [
    { slug: '', subPages: [], date: latest || undefined },
    ...blogArticles.map((a) => ({ slug: a.slug, subPages: [], date: a.dateModified })),
  ];
}

// Get platforms
export function getPlatforms(): string[] {
  const allRoutes = getAllRoutes();
  
  const platformRoutes = allRoutes.filter(route => 
    route.startsWith('/platforms') && 
    route !== '/platforms' &&
    !route.includes('[')
  );
  
  if (platformRoutes.length > 0) {
    return platformRoutes.map(route => route.replace('/platforms/', ''));
  }
  
  // Return hardcoded platforms
  return [
    'zapier-automation-services',
    'make-automation-services',
    'n8n-automation-services',
    'hubspot-automation-services',
    'gohighlevel-automation-services',
    'airtable-automation-services',
  ];
}