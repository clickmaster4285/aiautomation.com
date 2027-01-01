// app/blog/[slug]/page.tsx
// Code-owned articles (content/blog). Any other /blog/<slug> falls through to Nexus CMS, as before.
// Server-rendered: the full article text is in the initial HTML.
import Link from 'next/link';
import type { Metadata } from 'next';
import CmsRoute, { cmsRouteMetadata } from '@/components/cms/CmsRoute';
import HeroBreadcrumb from '@/components/shared/HeroBreadcrumb';
import CtaBand from '@/components/landingPage/CtaBand';
import { RelatedLinks } from '@/components/seo/RelatedLinks';
import { RelatedCards } from '@/components/seo/RelatedCards';
import { RichText } from '@/components/solutions/sections/variants/RichText';
import { blogArticleBySlug, blogArticles, headingId } from '@/content/blog';
import type { ArticleBlock, BlogArticle } from '@/content/blog/types';

/**
 * Three other guides for the "More guides" block. Each topic ring holds the posts of one category, ordered by
 * date; categories with fewer than four posts (voice agents, knowledge assistants, chatbots, integrations)
 * share one ring. Each post links to the post before it and the two after it in its ring, so every post
 * receives exactly three links from related posts (18 Dec 2026: 13 posts had only one or two internal
 * links, all from listings).
 */
function moreGuides(slug: string): BlogArticle[] {
  const size = (c: string) => blogArticles.filter((a) => a.category === c).length;
  const topic = (a: BlogArticle) => (size(a.category) >= 4 ? a.category : 'other');
  const self = blogArticles.find((a) => a.slug === slug);
  if (!self) return [];
  const ring = blogArticles
    .filter((a) => topic(a) === topic(self))
    .sort((a, b) => a.datePublished.localeCompare(b.datePublished) || a.slug.localeCompare(b.slug));
  const i = ring.findIndex((a) => a.slug === slug);
  if (ring.length < 4) return [];
  return [-1, 1, 2].map((d) => ring[(i + d + ring.length) % ring.length]);
}
import { canonicalUrl } from '@/lib/canonical';
import { withSocialDefaults, DEFAULT_SHARE_IMAGE } from '@/lib/seo';
import { WEBSITE_ID, blogAuthorNode, organizationRef } from '@/lib/organization';
import { splitAlt } from '@/lib/figure-alt';
import { COMPANY_FACTS } from '@/lib/company-facts';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticleBySlug[slug];
  if (!article) return cmsRouteMetadata(`/blog/${slug}`);
  return withSocialDefaults({
    title: { absolute: article.title },
    description: article.metaDescription,
    keywords: article.keywords,
    alternates: { canonical: canonicalUrl(`/blog/${slug}`) },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.metaDescription,
      url: canonicalUrl(`/blog/${slug}`),
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
      ...(article.ogImage ? { images: [{ url: article.ogImage, width: 1200, height: 630, alt: article.h1 }] } : {}),
    },
  });
}


const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case 'p':
      return (
        <p className="mb-5 text-base leading-relaxed text-ink/85 md:text-lg md:text-justify md:hyphens-auto">
          <RichText text={block.text} />
        </p>
      );
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul';
      return (
        <Tag className={`mb-6 space-y-3 pl-6 text-base leading-relaxed text-ink/85 md:text-lg md:text-justify md:hyphens-auto ${block.ordered ? 'list-decimal' : 'list-disc'} marker:text-brand`}>
          {block.items.map((item, i) => (
            <li key={i} className="pl-1">
              <RichText text={item} />
            </li>
          ))}
        </Tag>
      );
    }
    case 'table':
      return (
        <div className="mb-6 overflow-x-auto border border-border">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm md:text-base">
            {block.caption && <caption className="eyebrow border-b border-border p-3 text-left text-xs text-muted-foreground">{block.caption}</caption>}
            <thead className="bg-secondary">
              <tr>
                {block.head.map((h, i) => (
                  <th key={i} scope="col" className="border-b border-border p-3 font-semibold text-ink">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-border last:border-b-0">
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row" className="p-3 align-top font-semibold text-ink">
                        <RichText text={cell} />
                      </th>
                    ) : (
                      <td key={c} className="p-3 align-top text-ink/80">
                        <RichText text={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'figure': {
      const alt = splitAlt(block.alt);
      const image = (
        // Served as-is (no next/image re-encoding) so the diagram text stays sharp.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={block.src}
          srcSet={block.srcSet}
          // The article column is max-w-3xl (48rem) inside a 6-unit padded container.
          sizes="(min-width: 832px) 48rem, calc(100vw - 3rem)"
          alt={alt.short}
          width={block.width}
          height={block.height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      );
      return (
        <figure className="mb-8">
          <div className="border border-border bg-white p-2 md:p-3">
            {block.mobile ? (
              <picture>
                <source media="(max-width: 767px)" srcSet={block.mobile.src} width={block.mobile.width} height={block.mobile.height} />
                {image}
              </picture>
            ) : (
              image
            )}
          </div>
          {block.caption && <figcaption className="eyebrow mt-3 text-xs text-muted-foreground">{block.caption}</figcaption>}
          {alt.long && (
            <details className="group mt-3">
              <summary className="eyebrow inline-flex cursor-pointer list-none items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-brand">
                <span className="inline-block transition-transform group-open:rotate-90" aria-hidden="true">›</span>
                Text version of this diagram
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">{alt.long}</p>
            </details>
          )}
        </figure>
      );
    }
    case 'callout':
      return (
        <aside className="mb-6 border-l-2 border-brand bg-brand/5 p-5 md:p-6">
          {block.title && <p className="eyebrow mb-2 text-xs text-brand">{block.title}</p>}
          <p className="text-base leading-relaxed text-ink/85 md:text-lg md:text-justify md:hyphens-auto">
            <RichText text={block.text} />
          </p>
        </aside>
      );
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const article = blogArticleBySlug[slug];
  if (!article) return <CmsRoute path={`/blog/${slug}`} />;

  const url = canonicalUrl(`/blog/${slug}`);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: article.h1,
        description: article.metaDescription,
        datePublished: article.datePublished,
        dateModified: article.dateModified,
        // The post's own author if set, else the founder (same @id as Organization.founder).
        author: blogAuthorNode(article.author),
        publisher: organizationRef(),
        isPartOf: { '@id': WEBSITE_ID },
        mainEntityOfPage: url,
        image: canonicalUrl(article.ogImage ?? DEFAULT_SHARE_IMAGE.url),
        articleSection: article.category,
        ...(article.keywords ? { keywords: article.keywords } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: canonicalUrl('/blog') },
          { '@type': 'ListItem', position: 3, name: article.h1, item: url },
        ],
      },
      // The FAQs are visible on the page, so they are marked up the same way as on the other pillar pages.
      // Answers are rendered with RichText, so markdown links are reduced to their text here.
      ...(article.faqs && article.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: article.faqs.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className="bg-paper text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article>
        <header className="relative isolate overflow-hidden border-b border-border bg-paper py-12 md:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-30" />
          <div className="relative mx-auto w-full max-w-[84vw] px-6">
            <HeroBreadcrumb
              items={[
                { label: 'Home', href: '/' },
                { label: 'Blog', href: '/blog' },
                { label: article.category, href: `/blog/${slug}` },
              ]}
            />
            <p className="eyebrow mb-5 inline-flex border border-brand px-3 py-1 text-xs text-brand md:text-sm">{article.category}</p>
            <h1 className="display mb-6 max-w-5xl text-4xl leading-[1.05] sm:text-5xl md:text-6xl">{article.h1}</h1>
            <p className="eyebrow text-xs text-muted-foreground">
              {/* Byline and BlogPosting author come from the same source (PF-05/PF-07, blogAuthorNode): the
                  post's own author if set, otherwise the founder, linked to the founder section of /about. */}
              By{' '}
              {article.author ? (
                article.author.url ? (
                  <a href={article.author.url} rel="author" className="underline underline-offset-4 hover:text-brand">
                    {article.author.name}
                  </a>
                ) : (
                  article.author.name
                )
              ) : (
                <>
                  <Link href={COMPANY_FACTS.founder.profilePath} rel="author" className="underline underline-offset-4 hover:text-brand">
                    {COMPANY_FACTS.founder.name}
                  </Link>
                  , {COMPANY_FACTS.founder.jobTitle}
                </>
              )}{' '}
              · Published{' '}
              <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time>
              {article.dateModified !== article.datePublished && (
                <>
                  {' '}
                  · Updated <time dateTime={article.dateModified}>{formatDate(article.dateModified)}</time>
                </>
              )}{' '}
              · {article.readMinutes} min read
            </p>
          </div>
        </header>

        <div className="mx-auto grid w-full max-w-[84vw] gap-10 px-6 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_340px] 2xl:grid-cols-[minmax(0,1fr)_400px] 2xl:gap-16">
          <div className="min-w-0">
            {article.banner && (
              <div className="mb-8 border border-border bg-white p-2 md:p-3">
                {/* First image on the page, so it is not lazy-loaded. Served as-is, like the diagrams. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.banner.src}
                  srcSet={article.banner.srcSet}
                  sizes="(min-width: 1024px) 60vw, calc(84vw - 3rem)"
                  alt={article.banner.alt}
                  width={article.banner.width}
                  height={article.banner.height}
                  loading="eager"
                  decoding="async"
                  className="h-auto w-full"
                />
              </div>
            )}
            {article.intro.map((p, i) => (
              <p key={i} className="mb-5 text-lg leading-relaxed text-ink/85 md:text-xl md:text-justify md:hyphens-auto">
                <RichText text={p} />
              </p>
            ))}

            {article.keyTakeaways && (
              <aside className="my-8 border border-border bg-secondary p-6 md:p-8">
                <p className="eyebrow mb-4 text-xs text-brand">Key takeaways</p>
                <ul className="list-disc space-y-3 pl-6 text-base leading-relaxed text-ink/85 marker:text-brand md:text-lg md:text-justify md:hyphens-auto">
                  {article.keyTakeaways.map((t, i) => (
                    <li key={i}>
                      <RichText text={t} />
                    </li>
                  ))}
                </ul>
              </aside>
            )}

            {article.sections.map((s) => (
              <section key={s.heading} id={headingId(s.heading)} className="scroll-mt-24">
                <h2 className="display mb-5 mt-12 text-3xl md:text-4xl">{s.heading}</h2>
                {s.blocks.map((b, i) => (
                  <Block key={i} block={b} />
                ))}
                {s.subsections?.map((sub) => (
                  <div key={sub.heading}>
                    <h3 className="display mb-3 mt-8 text-2xl">{sub.heading}</h3>
                    {sub.blocks.map((b, i) => (
                      <Block key={i} block={b} />
                    ))}
                  </div>
                ))}
              </section>
            ))}

            {article.faqs && article.faqs.length > 0 && (
              <section id="faq" className="scroll-mt-24">
                <h2 className="display mb-5 mt-12 text-3xl md:text-4xl">Frequently asked questions</h2>
                <div className="divide-y divide-border border-y border-border">
                  {article.faqs.map((f) => (
                    <details key={f.question} className="group py-5">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-lg font-semibold text-ink">
                        {f.question}
                        <span aria-hidden="true" className="text-brand transition-transform group-open:rotate-45">+</span>
                      </summary>
                      <p className="mt-3 text-base leading-relaxed text-ink/80 md:text-lg md:text-justify md:hyphens-auto">
                        <RichText text={f.answer} />
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

          </div>

          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-24 border-l border-border pl-5">
              <p className="eyebrow mb-4 text-xs text-muted-foreground">On this page</p>
              <ul className="space-y-3 text-sm">
                {article.sections.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${headingId(s.heading)}`} className="text-ink/70 transition-colors hover:text-brand">
                      {s.heading}
                    </a>
                  </li>
                ))}
                {article.faqs && article.faqs.length > 0 && (
                  <li>
                    <a href="#faq" className="text-ink/70 transition-colors hover:text-brand">
                      FAQ
                    </a>
                  </li>
                )}
              </ul>
              <Link
                href="/free-automation-audit"
                className="mt-8 inline-flex bg-ink px-4 py-3 text-sm text-white transition-colors hover:bg-brand"
              >
                Book a free audit
              </Link>
            </nav>
          </aside>
        </div>
      </article>

      <RelatedLinks title="Put this into practice" eyebrow="Related services" links={article.related} />
      <RelatedCards
        eyebrow="More guides"
        heading="Keep reading"
        items={moreGuides(article.slug).map((a) => ({ title: a.h1, href: `/blog/${a.slug}`, description: a.excerpt }))}
      />
      <CtaBand
        data={{
          heading: 'Not sure which approach fits your process?',
          subheading: 'Book a free automation audit. We map one workflow and recommend the platform and build.',
          cta: { text: 'Book Your Free Automation Audit', link: '/free-automation-audit' },
        }}
        ctaPosition="page-end"
      />
    </div>
  );
}
