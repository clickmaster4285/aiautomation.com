// app/blog/page.tsx
// Blog hub: lists the code-owned articles in content/blog. Server-rendered, so every article link is
// in the initial HTML. Hero follows the other hubs (/industries, /platforms).
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import HeroBreadcrumb from '@/components/shared/HeroBreadcrumb';
import CtaBand from '@/components/landingPage/CtaBand';
import { SectionLabel } from '@/components/landingPage/Shared';
import { blogArticles } from '@/content/blog';
import { BLOG_RESOURCE_LINKS } from '@/lib/internal-links';
import { canonicalUrl } from '@/lib/canonical';
import { ORGANIZATION_ID, blogAuthorNode, organizationRef } from '@/lib/organization';
import { DEFAULT_SHARE_IMAGE } from '@/lib/seo';

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

// Topic sections, in display order. `category` must match BlogArticle.category exactly; posts in a
// category not listed here still appear, in a section after these. Each topic links its pillar page.
const BLOG_TOPICS: { category: string; label: string; blurb: string; href: string; hrefLabel: string }[] = [
  { category: 'AI Agents', label: 'AI agents', blurb: 'When an agent is worth it, how to test one, and how agents handle real work.', href: '/services/ai-agent-development', hrefLabel: 'AI agent development' },
  { category: 'AI Chatbots', label: 'AI chatbots', blurb: 'Testing and running chatbots that answer customers correctly.', href: '/services/ai-chatbots', hrefLabel: 'AI chatbot development' },
  { category: 'AI Voice Agents', label: 'AI voice agents', blurb: 'What voice agents cost and how to test them on real phone lines.', href: '/services/ai-voice-agents', hrefLabel: 'AI voice agents' },
  { category: 'AI Knowledge Assistants', label: 'AI knowledge assistants', blurb: 'Preparing documents and evaluating assistants that answer from them.', href: '/services/ai-knowledge-assistants', hrefLabel: 'AI knowledge assistants' },
  { category: 'AI Workflow Automation', label: 'AI workflow automation', blurb: 'Multi-step workflows, the controls around them and how to keep them running.', href: '/services/ai-workflow-automation', hrefLabel: 'AI workflow automation' },
  { category: 'Business Process Automation', label: 'Business process automation', blurb: 'Whole processes across teams: approvals, onboarding, RPA and tool choice.', href: '/services/business-process-automation', hrefLabel: 'Business process automation' },
  { category: 'Data and Integration', label: 'Data and integration', blurb: 'Connecting systems, checking extracted data and reporting you can trust.', href: '/services/data-and-integration', hrefLabel: 'Data and integration' },
  { category: 'AI Integrations', label: 'Automation platforms', blurb: 'Choosing and using n8n, Zapier, Make and the other platforms we build on.', href: '/platforms', hrefLabel: 'Automation platforms' },
  { category: 'Business Growth Automation', label: 'Sales and growth', blurb: 'Lead response, qualification, onboarding and the sales and marketing handoff.', href: '/services/business-growth-automation', hrefLabel: 'Business growth automation' },
  { category: 'AI Strategy', label: 'AI strategy', blurb: 'Readiness, scoping, governance and the roadmap from idea to daily use.', href: '/services/ai-strategy-advisory', hrefLabel: 'AI strategy and advisory' },
];

const topicId = (category: string) => `topic-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

type Article = (typeof blogArticles)[number];

function ArticleCard({ a, compact = false }: { a: Article; compact?: boolean }) {
  // Latest cards sit directly under the page H1, so they are H2s; cards inside a topic section are H3s.
  const Heading = compact ? 'h3' : 'h2';
  return (
    <article className="border-b border-r border-border bg-paper">
      <Link href={`/blog/${a.slug}`} className={`group flex h-full flex-col transition-colors duration-300 hover:bg-ink focus-visible:bg-ink ${compact ? 'p-6' : 'p-6 md:p-8'}`}>
        <p className="eyebrow mb-4 text-xs text-brand">{a.category}</p>
        <Heading className={`display mb-4 transition-colors group-hover:text-white group-focus-visible:text-white ${compact ? 'text-xl md:text-2xl' : 'text-2xl md:text-3xl'}`}>{a.h1}</Heading>
        <p className={`mb-6 leading-relaxed text-muted-foreground transition-colors group-hover:text-white/75 group-focus-visible:text-white/75 ${compact ? 'line-clamp-3 text-sm' : 'text-base'}`}>{a.excerpt}</p>
        <p className="eyebrow mt-auto flex items-center gap-2 text-xs text-muted-foreground transition-colors group-hover:text-white/60 group-focus-visible:text-white/60">
          <time dateTime={a.datePublished}>{formatDate(a.datePublished)}</time> · {a.readMinutes} min read
          <ArrowRight className="ml-auto h-4 w-4 text-brand transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </p>
      </Link>
    </article>
  );
}

export default function BlogPage() {
  const latest = blogArticles.slice(0, 4);
  const known = new Set(BLOG_TOPICS.map((t) => t.category));
  const extra = [...new Set(blogArticles.map((a) => a.category).filter((c) => !known.has(c)))].map((c) => ({
    category: c,
    label: c,
    blurb: '',
    href: '',
    hrefLabel: '',
  }));
  const topics = [...BLOG_TOPICS, ...extra]
    .map((t) => ({ ...t, posts: blogArticles.filter((a) => a.category === t.category) }))
    .filter((t) => t.posts.length > 0);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${canonicalUrl('/blog')}#blog`,
        name: 'Clickmasters AI Automation Blog',
        url: canonicalUrl('/blog'),
        publisher: { '@id': ORGANIZATION_ID },
        blogPost: blogArticles.map((a) => ({
          '@type': 'BlogPosting',
          '@id': `${canonicalUrl(`/blog/${a.slug}`)}#article`,
          headline: a.h1,
          url: canonicalUrl(`/blog/${a.slug}`),
          datePublished: a.datePublished,
          dateModified: a.dateModified,
          description: a.metaDescription,
          author: blogAuthorNode(a.author),
          publisher: organizationRef(),
          image: canonicalUrl(DEFAULT_SHARE_IMAGE.url),
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: canonicalUrl('/blog') },
        ],
      },
    ],
  };

  return (
    <div className="bg-paper text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative isolate overflow-hidden border-b border-border bg-paper py-12 md:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-30" />
        <div className="relative mx-auto w-full max-w-[84vw] px-6">
          <HeroBreadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }]} />
          <p className="eyebrow mb-5 inline-flex border border-brand px-3 py-1 text-xs text-brand md:mb-7 md:text-sm">Guides</p>
          <h1 className="display mb-5 max-w-4xl text-4xl leading-[1.05] sm:text-5xl md:mb-7 md:text-6xl lg:text-7xl">
            AI Automation Guides <span className="display-italic text-brand">and Comparisons</span>
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Practical guides from the team that builds and maintains automations: choosing platforms, deciding when an
            AI agent is worth it, and running workflows reliably in production.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[84vw] px-6">
          <SectionLabel label="Latest articles" />
          <div className="grid grid-cols-1 border-l border-t border-border md:grid-cols-2">
            {latest.map((a) => (
              <ArticleCard key={a.slug} a={a} />
            ))}
          </div>
        </div>
      </section>

      <nav aria-label="Blog topics" className="sticky top-20 z-30 border-y border-border bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-[84vw] items-center gap-2 overflow-x-auto px-6 py-3">
          <span className="eyebrow mr-2 flex-shrink-0 text-xs text-muted-foreground">Browse by topic</span>
          {topics.map((t) => (
            <a
              key={t.category}
              href={`#${topicId(t.category)}`}
              className="flex-shrink-0 border border-border px-3 py-1.5 text-sm text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
            >
              {t.label} <span className="text-muted-foreground">({t.posts.length})</span>
            </a>
          ))}
        </div>
      </nav>

      {topics.map((t, i) => (
        <section key={t.category} id={topicId(t.category)} className={`scroll-mt-44 py-14 md:py-20 ${i % 2 ? 'bg-secondary' : ''}`}>
          <div className="mx-auto max-w-[84vw] px-6">
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="display mb-2 text-3xl md:text-4xl">{t.label}</h2>
                {t.blurb && <p className="max-w-2xl text-base text-muted-foreground">{t.blurb}</p>}
              </div>
              {t.href && (
                <Link href={t.href} className="-my-1 inline-flex flex-shrink-0 items-center gap-1 py-1 text-sm font-semibold text-brand hover:underline">
                  {t.hrefLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
            <div className="grid grid-cols-1 border-l border-t border-border md:grid-cols-2 lg:grid-cols-3">
              {t.posts.map((a) => (
                <ArticleCard key={a.slug} a={a} compact />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-secondary py-16 md:py-20">
        <div className="mx-auto max-w-[84vw] px-6">
          <SectionLabel label="What we build" />
          <h2 className="display mb-8 text-3xl md:text-4xl">
            Services these guides <span className="display-italic text-brand">support</span>
          </h2>
          <ul className="flex flex-wrap gap-3">
            {BLOG_RESOURCE_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-block border border-border bg-paper px-4 py-2 text-sm text-ink transition-colors hover:border-brand hover:text-brand">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        data={{
          heading: 'Have a process you want automated?',
          subheading: 'Book a free automation audit and we will map it with you.',
          cta: { text: 'Book Your Free Automation Audit', link: '/free-automation-audit' },
        }}
        ctaPosition="page-end"
      />
    </div>
  );
}
