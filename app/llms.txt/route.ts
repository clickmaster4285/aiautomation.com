// /llms.txt (https://llmstxt.org): a plain-text map of the site for AI assistants and crawlers.
// Built from the same lists as the sitemaps, so it only names live, indexable pages and stays current
// with each deploy. The company description is the one used in the Organization schema.
import { PROJECT_CARDS, PROJECT_SLUGS, projectPath } from '@/content/projects/data';
import { canonicalUrl } from '@/lib/canonical';
import { organizationNode } from '@/lib/organization';
import { COMPANY_FACTS, COMPANY_FACTS_LINE } from '@/lib/company-facts';
import { PHONES, SALES_EMAIL, SITE_NAME } from '@/lib/site-contact';
import { allServices, getServiceBySlug } from '@/content/services/index';
import { blogArticles } from '@/content/blog';
import { productCategories } from '@/content/products';
import { isIndexableProductPath } from '@/lib/solution-indexing';
import { getIndustries, getPlatforms, getSolutions } from '../sitemap_utils';

export const dynamic = 'force-static';

const titleFromSlug = (slug: string) =>
  slug
    .split('-')
    .map((w) => (w === 'ai' ? 'AI' : w === 'crm' ? 'CRM' : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ');

const item = (title: string, path: string, description?: string) =>
  `- [${title}](${canonicalUrl(path)})${description ? `: ${description}` : ''}`;

export async function GET() {
  const services = allServices
    .filter((s, i, all) => all.findIndex((x) => x.slug === s.slug) === i)
    .map((s) => item(s.title, s.path, getServiceBySlug(s.slug)?.metaDescription));

  // Service-level solution hubs only (/solutions/<service>); the deeper pages are linked from them.
  const solutionHubs = getSolutions()
    .filter((p) => /^\/solutions\/[^/]+$/.test(p))
    .map((p) => item(titleFromSlug(p.split('/').pop() as string), p));

  // Product category hubs only (/products/<category>); each links to its own guides.
  const productHubs = productCategories
    .filter((c) => c.live && isIndexableProductPath(c.path))
    .map((c) => item(c.title, c.path, c.description));

  const industries = getIndustries().map((i) => item(titleFromSlug(i.slug), `/industries/${i.slug}`));
  const platforms = getPlatforms().map((p) => item(titleFromSlug(p), `/platforms/${p}`));
  const posts = blogArticles.map((a) => item(a.h1, `/blog/${a.slug}`, a.excerpt));

  const text = [
    `# ${SITE_NAME}`,
    '',
    `> ${organizationNode().description} ${COMPANY_FACTS_LINE}`,
    '',
    `Clickmasters AI Automation is the AI automation practice of Clickmasters (${COMPANY_FACTS.parentUrl}), a ${COMPANY_FACTS.agencyType} founded by ${COMPANY_FACTS.founder.name} in ${COMPANY_FACTS.foundingYear}. Guides are written by ${COMPANY_FACTS.founder.name}, ${COMPANY_FACTS.founder.jobTitle}. Other Clickmasters practices, with their own services: ${COMPANY_FACTS.sisterPractices.map((p) => `${p.label} (${p.url}, ${p.focus})`).join('; ')}.`,
    '',
    `Contact: ${SALES_EMAIL}, ${PHONES.map((p) => p.display).join(', ')}. Book a free automation audit: ${canonicalUrl('/free-automation-audit')}`,
    '',
    '## Key pages',
    item('Home', '/'),
    item('About', '/about', 'Founder and company background'),
    item('Free automation audit', '/free-automation-audit'),
    item('Contact', '/contact'),
    item('Case studies', '/case-studies'),
    item('Projects', '/projects', 'Concept designs, not client case studies'),
    ...PROJECT_SLUGS.map((s) => item(PROJECT_CARDS[s].name, projectPath(s), `Concept project: ${PROJECT_CARDS[s].kind}`)),
    '',
    '## Services',
    ...services,
    '',
    '## Products',
    item('All products', '/products'),
    ...productHubs,
    '',
    '## Solutions',
    item('All solutions', '/solutions'),
    ...solutionHubs,
    '',
    '## Industries',
    ...industries,
    '',
    '## Platforms',
    ...platforms,
    '',
    '## Guides',
    ...posts,
    '',
  ].join('\n');

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
