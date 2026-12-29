// components/products/ProductPage.tsx
'use client';

// Shared product-page layout. Each product page passes its own content object (see content/products/*.ts).
// Inline [anchor](/path) markers in the copy are rendered as internal links.
//
// Layout system (classes in app/globals.css, "PRODUCT PAGES"):
// - one content width (.pp-wrap), one section rhythm (.pp-section), one heading size (.pp-h2);
// - every section gets the next number in order, including optional explainer and extras;
// - light sections alternate paper / soft grey; black is kept for the call-to-action blocks;
// - long-form sections put the prose on the left and a top-aligned "Key points" panel on the right.

import { Fragment, type ReactNode } from 'react';
import Link from 'next/link';
import { m as motion } from 'framer-motion';

import Marquee from '@/components/landingPage/Marquee';
import CTA from '@/components/landingPage/CTA';
import { SectionLabel, splitHeading } from '@/components/landingPage/Shared';
import { HubJsonLd } from '@/components/seo/HubJsonLd';
import ProductLeadForm from '@/components/products/ProductLeadForm';
import { type RelatedCardItem } from '@/components/seo/RelatedCards';
import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';
import type { RelatedProducts } from '@/content/products';
import type { ProductSource } from '@/content/products/sources';
import { isNoindexHref } from '@/lib/solution-indexing';

// ─── Helpers ───────────────────────────────────────────

/** Renders copy with [anchor](/path) markers as internal next/link links. */
function RichText({ text, dark = false }: { text: string; dark?: boolean }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return <Fragment key={i}>{part}</Fragment>;
        // Links to noindex pages (for-<industry>) keep their words as plain text.
        if (isNoindexHref(m[2])) return <Fragment key={i}>{m[1]}</Fragment>;
        return (
          <Link
            key={i}
            href={m[2]}
            className={`ctx-link font-medium underline decoration-brand underline-offset-4 hover:text-brand transition-colors ${
              dark ? 'text-white' : 'text-ink'
            }`}
          >
            {m[1]}
          </Link>
        );
      })}
    </>
  );
}

type Tone = 'paper' | 'secondary' | 'ink';
const TONE: Record<Tone, string> = {
  paper: 'bg-paper text-ink',
  secondary: 'bg-secondary text-ink',
  ink: 'bg-ink text-white',
};

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay: Math.min(i, 6) * 0.04 },
});

/** Section shell: background tone, shared width and vertical rhythm. */
function Section({ tone, id, children }: { tone: Tone; id?: string; children: ReactNode }) {
  return (
    <section id={id} className={`pp-section ${TONE[tone]} ${id ? 'scroll-mt-24' : ''}`}>
      <div className="pp-wrap">{children}</div>
    </section>
  );
}

/** Label row with the section number, then the heading (accent words inline) and an optional lead. */
function SectionHead({
  label,
  marker,
  heading,
  accentWords = 2,
  lead,
  dark = false,
}: {
  label: string;
  marker?: string;
  heading: string;
  accentWords?: number;
  lead?: string;
  dark?: boolean;
}) {
  const { head, tail } = splitHeading(heading, accentWords);
  return (
    <div className="pp-head">
      <SectionLabel label={label} marker={marker} dark={dark} />
      <h2 className="pp-h2">
        {head}
        {head && ' '}
        <span className="display-italic text-brand">{tail}</span>
      </h2>
      {lead && (
        <p className={dark ? 'pp-lead text-white/70' : 'pp-lead'}>
          <RichText text={lead} dark={dark} />
        </p>
      )}
    </div>
  );
}

/** Paragraphs of rich text. */
function Prose({ paragraphs, dark = false }: { paragraphs: string[]; dark?: boolean }) {
  return (
    <div className={dark ? 'pp-prose text-white/75' : 'pp-prose'}>
      {paragraphs.map((p, i) => (
        <p key={i}>
          <RichText text={p} dark={dark} />
        </p>
      ))}
    </div>
  );
}

/** Top-aligned "Key points" panel beside long-form copy. */
function PointsPanel({
  title,
  points,
  dark = false,
}: {
  title: string;
  points: { title: string; description?: string }[];
  dark?: boolean;
}) {
  return (
    <aside className={`pp-side ${dark ? 'pp-panel-dark' : 'pp-panel'}`}>
      <h3 className={dark ? 'pp-panel-title text-white/60' : 'pp-panel-title'}>{title}</h3>
      <ol className={`divide-y ${dark ? 'divide-white/10' : 'divide-border'}`}>
        {points.map((pt, i) => (
          <motion.li key={pt.title} {...fadeUp(i)} className="pp-point">
            <span className="pp-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <p className="pp-point-title">{pt.title}</p>
              {pt.description && (
                <p className={dark ? 'pp-point-text text-white/60' : 'pp-point-text'}>{pt.description}</p>
              )}
            </div>
          </motion.li>
        ))}
      </ol>
    </aside>
  );
}

/** Desktop column count that leaves no single card alone in the last row. */
function gridCols(count: number) {
  if (count === 2 || count === 4) return 'grid gap-5 sm:grid-cols-2';
  if (count % 3 === 0) return 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3';
  if (count % 4 === 0) return 'grid gap-5 sm:grid-cols-2 lg:grid-cols-4';
  if (count === 5) return 'grid gap-5 sm:grid-cols-2 lg:grid-cols-5';
  return 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3';
}

/** Numbered card grid (features, benefits, audience, why us). */
function CardGrid({ items, numbered = true }: { items: { title: string; description: string }[]; numbered?: boolean }) {
  return (
    <div className={gridCols(items.length)}>
      {items.map((it, i) => (
        <motion.div key={it.title} {...fadeUp(i)} className="pp-card">
          {numbered ? (
            <span className="pp-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          ) : (
            <span className="block size-2 rounded-full bg-brand" aria-hidden="true" />
          )}
          <h3 className="pp-card-title">{it.title}</h3>
          <p className="pp-card-text">{it.description}</p>
        </motion.div>
      ))}
    </div>
  );
}

/** Numbered steps: two balanced columns at full width, one column beside a side panel. */
function Steps({
  steps,
  dark = false,
  single = false,
}: {
  steps: { title: string; description: string }[];
  dark?: boolean;
  single?: boolean;
}) {
  // Content titles sometimes start with "1. "; the number is shown in the badge instead.
  const clean = (t: string) => t.replace(/^\d+\.\s*/, '');
  return (
    <ol className={single ? 'grid' : 'pp-steps'}>
      {steps.map((s, i) => (
        <motion.li key={s.title} {...fadeUp(i)} className={dark ? 'pp-step-dark' : 'pp-step'}>
          <span className="pp-step-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3 className="display text-xl leading-snug">{clean(s.title)}</h3>
            <p className={`mt-1.5 text-sm leading-relaxed ${dark ? 'text-white/60' : 'text-muted-foreground'}`}>
              {s.description}
            </p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

/** Related-page cards in the product-page style. Links to noindex pages are named, not linked. */
function Related({
  tone,
  eyebrow,
  heading,
  intro,
  items,
}: {
  tone: Tone;
  eyebrow: string;
  heading: string;
  intro?: string;
  items: RelatedCardItem[];
}) {
  const unique = items.filter((it, i) => it.href && items.findIndex((x) => x.href === it.href) === i);
  if (unique.length === 0) return null;
  return (
    <Section tone={tone}>
      <SectionHead label={eyebrow} heading={heading} lead={intro} />
      <div className={gridCols(unique.length)}>
        {unique.map((r, i) => (
          <motion.div key={r.href} {...fadeUp(i)}>
            {isNoindexHref(r.href) ? (
              <div className="pp-card">
                <h3 className="pp-card-title mt-0">{r.title}</h3>
                {r.description && <p className="pp-card-text">{r.description}</p>}
              </div>
            ) : (
              <Link href={r.href} className="related-link pp-card group">
                <h3 className="pp-card-title mt-0 transition-colors group-hover:text-brand">{r.title}</h3>
                {r.description && <p className="pp-card-text">{r.description}</p>}
                <span className="eyebrow mt-auto pt-5 text-xs text-muted-foreground group-hover:text-brand">
                  Explore <span aria-hidden="true">→</span>
                </span>
              </Link>
            )}
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/** FAQ: every answer is in the HTML; native <details> toggles it, so it reads without JavaScript. */
function Faq({
  tone,
  heading,
  items,
  sideText,
  auditHref,
}: {
  tone: Tone;
  heading: string;
  items: { question: string; answer: string }[];
  sideText?: string;
  auditHref: string;
}) {
  return (
    <section id="faq" className={`pp-section scroll-mt-24 ${TONE[tone]}`}>
      <div className="pp-wrap pp-split">
        <div className="lg:sticky lg:top-28 lg:col-span-4">
          <SectionHead label="FAQ" heading={heading} lead={sideText} />
          <Link href={auditHref} data-cta-position="faq" className="pp-btn -mt-4">
            Book a Free Audit <span aria-hidden="true">›</span>
          </Link>
        </div>
        <div className="space-y-3 lg:col-span-8">
          {items.map((faq, idx) => (
            <details key={faq.question} open={idx === 0} className="faq-item group">
              <summary className="faq-summary">
                <h3 className="faq-question">{faq.question}</h3>
                <span aria-hidden="true" className="faq-toggle">
                  <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5v14" /></svg>
                </span>
              </summary>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Page ──────────────────────────────────────────────

export default function ProductPage({
  content: c,
  seo,
  relatedProducts,
  relatedServices,
  sources,
  proof,
}: {
  content: ProductPageContent;
  seo: HubSeo;
  /** Three related product pages, shown as cards just before the final CTA. */
  relatedProducts?: RelatedProducts;
  /** Service pages that deliver this product, then its solution hub (links the product up the hierarchy). */
  relatedServices?: RelatedCardItem[];
  /** Primary sources for the page's facts (content/products/sources.ts). */
  sources?: ProductSource[];
  /** Server-rendered concept project cards, shown before the FAQ. */
  proof?: ReactNode;
}) {
  const AUDIT = c.hero.primaryCta.href;
  const heroTitle = splitHeading(c.hero.heading, c.hero.accentWords ?? 4);
  // Trail follows the URL: Home / Products / <category> [/ <product>]. Page files list only Home and
  // their own levels, so the /products hub level is added here for both the visible trail and the schema.
  const crumbsSeo =
    seo.crumbs.some((cr) => cr.path === '/products') || !seo.crumbs.some((cr) => cr.path.startsWith('/products/'))
      ? seo
      : { ...seo, crumbs: [seo.crumbs[0], { name: 'Products', path: '/products' }, ...seo.crumbs.slice(1)] };

  // Sections are numbered in the order they appear, and light sections alternate paper / soft grey.
  let n = 0;
  const num = () => String(++n).padStart(2, '0');
  let light = 0;
  const tone = (): Tone => (light++ % 2 === 0 ? 'secondary' : 'paper');
  // After the dark Getting started block the closing sections alternate on their own.
  const flip = (t: Tone): Tone => (t === 'paper' ? 'secondary' : 'paper');
  const faqTone: Tone = c.related ? 'secondary' : 'paper';
  const relatedProductsTone = flip(faqTone);
  const relatedServicesTone = relatedProducts?.items.length ? flip(relatedProductsTone) : flip(faqTone);

  return (
    // Root layout renders the single <main>; this page uses a <div> like the homepage.
    <div className="bg-paper text-ink">
      <HubJsonLd hub={crumbsSeo} faqs={c.faqs} />

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="bg-paper pt-8 pb-16 md:pt-10 md:pb-20">
        <div className="pp-wrap">
          <nav aria-label="Breadcrumb" className="mb-8 md:mb-10">
            <ol className="flex flex-wrap items-center gap-2 eyebrow text-xs text-muted-foreground">
              {crumbsSeo.crumbs.map((cr, i) => {
                const last = i === crumbsSeo.crumbs.length - 1;
                return (
                  <li key={cr.path} className="flex items-center gap-2">
                    {last ? (
                      <span aria-current="page" className="text-ink">{cr.name}</span>
                    ) : (
                      <>
                        <Link href={cr.path} className="hover:text-brand transition-colors">{cr.name}</Link>
                        <span aria-hidden="true">/</span>
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="eyebrow inline-block border border-brand px-3 py-1 text-xs text-brand"
              >
                {c.hero.badge}
              </motion.span>

              <motion.h1
                initial={{ y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="display mt-6 text-balance text-4xl leading-[1.08] sm:text-5xl lg:text-[3.5rem]"
              >
                {heroTitle.head}
                {heroTitle.head && ' '}
                <span className="display-italic font-normal text-brand">{heroTitle.tail}</span>
              </motion.h1>

              <motion.p
                initial={{ y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
              >
                {c.hero.subheading}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-8 flex flex-col gap-3 sm:flex-row"
              >
                <Link href={c.hero.primaryCta.href} data-cta-position="hero" className="pp-btn">
                  {c.hero.primaryCta.text} <span aria-hidden="true">›</span>
                </Link>
                <a href={c.hero.secondaryCta.href} className="pp-btn-ghost">
                  {c.hero.secondaryCta.text}
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="lg:col-span-5 lg:pt-2"
            >
              <ProductLeadForm product={seo.name} variant="hero" id="get-started" />
            </motion.div>
          </div>
        </div>
      </section>

      <Marquee items={c.hero.marquee} />

      {/* ── WHAT IT IS ───────────────────────────────── */}
      <Section tone={tone()}>
        <SectionHead label={c.intro.eyebrow} marker={num()} heading={c.intro.heading} />
        <div className="pp-split">
          <div className="pp-main">
            <Prose paragraphs={c.intro.paragraphs} />
          </div>
          <PointsPanel title="Problems it solves" points={c.intro.problems.map((t) => ({ title: t }))} />
        </div>
      </Section>

      {/* ── EXPLAINER (optional) ─────────────────────── */}
      {c.explainer && (
        <Section tone={tone()}>
          <SectionHead label={c.explainer.eyebrow} marker={num()} heading={c.explainer.heading} />
          <div className="pp-split">
            <div className="pp-main">
              <Prose paragraphs={c.explainer.paragraphs} />
            </div>
            <PointsPanel title="Key points" points={c.explainer.points} />
          </div>
        </Section>
      )}

      {/* ── FEATURES ─────────────────────────────────── */}
      <Section tone={tone()}>
        <SectionHead label={c.features.eyebrow} marker={num()} heading={c.features.heading} lead={c.features.intro} />
        <CardGrid items={c.features.items} />
      </Section>

      {/* ── MID-PAGE CTA BAND ────────────────────────── */}
      <section className="bg-ink py-14 text-white md:py-16">
        <div className="pp-wrap flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <h2 className="display text-2xl leading-tight sm:text-3xl lg:text-4xl">{c.cta.bandHeading}</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/65 md:text-base">{c.cta.description}</p>
          </div>
          <Link
            href={AUDIT}
            data-cta-position="mid-page"
            className="inline-flex shrink-0 items-center justify-center gap-2 bg-brand px-7 py-4 text-sm text-white transition-colors hover:bg-white hover:text-ink"
          >
            Book a Free Audit <span aria-hidden="true">›</span>
          </Link>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────── */}
      <Section tone={tone()} id="how-it-works">
        <SectionHead
          label={c.howItWorks.eyebrow}
          marker={num()}
          heading={c.howItWorks.heading}
          lead={c.howItWorks.intro}
        />
        <Steps steps={c.howItWorks.steps} />
      </Section>

      {/* ── BENEFITS ─────────────────────────────────── */}
      <Section tone={tone()}>
        <SectionHead label={c.benefits.eyebrow} marker={num()} heading={c.benefits.heading} lead={c.benefits.intro} />
        <CardGrid items={c.benefits.items} />
      </Section>

      {/* ── AI AND PEOPLE ────────────────────────────── */}
      <Section tone={tone()}>
        <SectionHead label={c.aiAutomation.eyebrow} marker={num()} heading={c.aiAutomation.heading} accentWords={3} />
        <div className="pp-split">
          <div className="pp-main">
            <Prose paragraphs={c.aiAutomation.paragraphs} />
          </div>
          <div className="pp-side grid gap-5">
            {[
              { title: 'What the AI handles', tag: 'AI', items: c.aiAutomation.aiDoes, dark: true },
              { title: 'What your team keeps', tag: 'People', items: c.aiAutomation.peopleDo, dark: false },
            ].map((col) => (
              <div key={col.title} className={col.dark ? 'border border-ink bg-ink p-6 text-white md:p-8' : 'pp-panel'}>
                <p className="eyebrow text-xs text-brand">{col.tag}</p>
                <h3 className="display mt-2 text-xl">{col.title}</h3>
                <ul className={`mt-4 divide-y ${col.dark ? 'divide-white/10' : 'divide-border'}`}>
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className={`flex gap-3 py-2.5 text-sm ${col.dark ? 'text-white/80' : 'text-muted-foreground'}`}
                    >
                      <span className="text-brand" aria-hidden="true">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── SPOTLIGHT ────────────────────────────────── */}
      <Section tone={tone()}>
        <SectionHead label={c.spotlight.eyebrow} marker={num()} heading={c.spotlight.heading} accentWords={3} />
        <div className="pp-split">
          <div className="pp-main">
            <Prose paragraphs={c.spotlight.paragraphs} />
          </div>
          <PointsPanel title="Key points" points={c.spotlight.points} />
        </div>
      </Section>

      {/* ── DEEP DIVES (optional) ────────────────────── */}
      {c.extras?.map((x) => (
        <Section key={x.heading} tone={tone()}>
          <SectionHead label={x.eyebrow} marker={num()} heading={x.heading} accentWords={x.accentWords ?? 2} />
          <div className="pp-split">
            <div className="pp-main">
              <Prose paragraphs={x.paragraphs} />
              {x.code && (
                <figure className="pp-code">
                  <figcaption className="pp-panel-title">{x.code.caption}</figcaption>
                  <pre tabIndex={0} aria-label={x.code.caption}>
                    <code className={`language-${x.code.language}`}>{x.code.content}</code>
                  </pre>
                </figure>
              )}
            </div>
            <PointsPanel title="Key points" points={x.points} />
          </div>
          {x.table && (
            <div className="pp-table-wrap" tabIndex={0} role="region" aria-label={x.table.caption}>
              <table className="pp-table">
                <caption>{x.table.caption}</caption>
                <thead>
                  <tr>
                    {x.table.columns.map((col) => (
                      <th key={col} scope="col">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {x.table.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, ci) =>
                        ci === 0 ? <th key={ci} scope="row">{cell}</th> : <td key={ci}>{cell}</td>,
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Section>
      ))}

      {/* ── WHO IT'S FOR ─────────────────────────────── */}
      <Section tone={tone()} id="who-its-for">
        <SectionHead label={c.audience.eyebrow} marker={num()} heading={c.audience.heading} />
        <CardGrid items={c.audience.items} numbered={false} />
      </Section>

      {/* ── INTEGRATIONS ─────────────────────────────── */}
      <Section tone={tone()}>
        <SectionHead label={c.integrations.eyebrow} marker={num()} heading={c.integrations.heading} />
        <div className="mb-12">
          <Prose paragraphs={c.integrations.paragraphs} />
        </div>
        <div className={gridCols(c.integrations.groups.length)}>
          {c.integrations.groups.map((g, i) => (
            <motion.div key={g.label} {...fadeUp(i)} className="pp-card">
              <span className="pp-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="pp-card-title">{g.label}</h3>
              <ul className="mt-4 space-y-2">
                {g.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="size-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ── WHY CLICKMASTERS ─────────────────────────── */}
      <Section tone={tone()}>
        <SectionHead label={c.whyUs.eyebrow} marker={num()} heading={c.whyUs.heading} lead={c.whyUs.intro} />
        <CardGrid items={c.whyUs.items} numbered={false} />
      </Section>

      {/* ── GETTING STARTED (dark) ───────────────────── */}
      <Section tone="ink">
        <SectionHead
          label={c.gettingStarted.eyebrow}
          marker={num()}
          heading={c.gettingStarted.heading}
          accentWords={3}
          lead={c.gettingStarted.intro}
          dark
        />
        <div className="pp-split">
          <div className="pp-main">
            <Steps steps={c.gettingStarted.steps} dark single />
          </div>
          <aside className="pp-side pp-panel-dark">
            <h3 className="pp-panel-title text-white/60">Before you start</h3>
            <p className="border-l-2 border-brand pl-4 text-sm leading-relaxed text-white/80 md:text-base">
              {c.gettingStarted.note}
            </p>
            <Link
              href={AUDIT}
              data-cta-position="getting-started"
              className="mt-6 inline-flex items-center gap-2 bg-brand px-6 py-3.5 text-sm text-white transition-colors hover:bg-white hover:text-ink"
            >
              Book a Free Audit <span aria-hidden="true">›</span>
            </Link>
          </aside>
        </div>
      </Section>

      {/* ── RELATED (optional, topic-cluster links) ──── */}
      {c.related && (
        <Related
          tone="paper"
          eyebrow={c.related.eyebrow}
          heading={c.related.heading}
          intro={c.related.intro}
          items={c.related.items}
        />
      )}

      {proof}

      {/* ── FAQ (<details>, answers always in HTML) ──── */}
      <Faq tone={faqTone} heading={c.faqHeading} items={c.faqs} sideText={c.faqSideText} auditHref={AUDIT} />

      {/* ── SOURCES (content/products/sources.ts), same background as the FAQ ─ */}
      {sources && sources.length > 0 && (
        <section aria-labelledby="sources-heading" className={`pb-20 md:pb-24 ${TONE[faqTone]}`}>
          <div className="pp-wrap">
            <div className="border-t border-border pt-10 md:pt-12">
              <p className="eyebrow mb-3 text-xs text-brand">References</p>
              <h2 id="sources-heading" className="display mb-3 text-2xl md:text-3xl">Sources</h2>
              <p className="mb-8 max-w-2xl text-sm text-muted-foreground">
                The primary sources behind the facts on this page.
              </p>
              <ol className="grid list-decimal gap-x-12 gap-y-3 pl-5 text-sm text-muted-foreground md:grid-cols-2">
                {sources.map((s) => (
                  <li key={s.href} className="pl-1">
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink underline decoration-brand underline-offset-4 hover:text-brand transition-colors"
                    >
                      {s.label}
                    </a>
                    <span>, {s.publisher}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      {/* ── RELATED PRODUCTS (3 cards, internal links) ─ */}
      {relatedProducts && relatedProducts.items.length > 0 && (
        <Related
          tone={relatedProductsTone}
          eyebrow={relatedProducts.eyebrow}
          heading={relatedProducts.heading}
          items={relatedProducts.items}
        />
      )}

      {/* ── SERVICE BEHIND THE PRODUCT (links up to /services) ─ */}
      {relatedServices && relatedServices.length > 0 && (() => {
        // Cards are services (/services/*) and, when the product has one, its solution hub (/solutions/*).
        const hasService = relatedServices.some((r) => r.href.startsWith('/services/'));
        const hasSolution = relatedServices.some((r) => r.href.startsWith('/solutions/'));
        const intro = [
          hasService && 'We design, build and maintain this as part of these services.',
          hasSolution && 'The solution page covers the wider workflow it belongs to.',
        ].filter(Boolean).join(' ');
        return (
          <Related
            tone={relatedServicesTone}
            eyebrow={hasService && hasSolution ? 'Service and solution' : hasSolution ? 'Solution' : 'Service'}
            heading={hasService && hasSolution ? 'The Service and Solution Behind It' : hasSolution ? 'The Solution Behind It' : 'The Service Behind It'}
            intro={intro}
            items={relatedServices}
          />
        );
      })()}

      {/* ── FINAL CTA ────────────────────────────────── */}
      <CTA
        showMascots={false}
        ctaPosition="footer"
        data={{
          heading: c.cta.heading,
          subheading: c.cta.description,
          cta: { text: c.cta.primary.text, link: c.cta.primary.href },
        }}
      />
    </div>
  );
}
