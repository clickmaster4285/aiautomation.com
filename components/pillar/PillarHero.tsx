'use client';

// Pillar hero: same layout as the industry and hub heroes (breadcrumb, outlined badge, H1 with
// italic brand tail, lead, CTAs on the left; audit form on the right; marquee on the bottom edge).
// Adds the trust chips (section.stats) as a bordered checklist under the lead.
import Link from 'next/link';
import { m as motion, Variants } from 'framer-motion';
import { Check } from 'lucide-react';
import type { Section } from '@/content/type';
import { splitHeading } from '@/components/landingPage/Shared';
import Marquee from '@/components/landingPage/Marquee';
import HeroBreadcrumb from '@/components/shared/HeroBreadcrumb';
import HeroCta from '@/components/shared/HeroCta';
import ProductLeadForm from '@/components/products/ProductLeadForm';

// No opacity: 0 start, so the H1 and lead (the likely LCP element) paint before hydration.
const heroIn: Variants = {
  hidden: { y: 24 },
  visible: { y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function PillarHero({
  section,
  crumbs,
  badge,
  formLabel,
  offer,
  formIntro,
  messagePlaceholder,
  lastReviewed,
}: {
  section: Section;
  crumbs: { label: string; href: string }[];
  badge: string;
  formLabel: string;
  offer?: string;
  formIntro?: string;
  messagePlaceholder?: string;
  /** ISO date, shown as text; the same date is in the page schema. */
  lastReviewed?: string;
}) {
  const { head, tail } = splitHeading(section.heading || '', 4);
  const ctas = section.ctas || [];
  const primary = ctas.find((c) => c.primary) || ctas[0];
  const secondary = ctas.filter((c) => c !== primary);
  const chips = (section.stats || []).map((s) => s.value).filter(Boolean);

  return (
    <div className="flex min-h-[calc(100svh-4rem)] flex-col">
      <section className="relative isolate flex flex-1 items-center overflow-hidden bg-paper py-12 md:py-14">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-30" />
        <div className="relative mx-auto w-full max-w-[84vw] px-6">
          <HeroBreadcrumb items={crumbs} />
          <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-[1.15fr_1fr] lg:gap-16">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
            >
              <motion.div
                variants={heroIn}
                className="eyebrow mb-5 inline-flex items-center gap-2 border border-brand px-3 py-1 text-xs text-brand-strong md:mb-7 md:text-sm"
              >
                <span>{badge}</span>
              </motion.div>
              <motion.h1
                variants={heroIn}
                className="display mb-5 max-w-4xl text-4xl leading-[1.05] sm:text-5xl md:mb-7 md:text-6xl"
              >
                {head}
                {head && ' '}
                <span className="display-italic text-brand">{tail}</span>
              </motion.h1>
              {section.subheading && (
                <motion.p variants={heroIn} className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                  {section.subheading}
                </motion.p>
              )}

              {chips.length > 0 && (
                <motion.ul
                  variants={heroIn}
                  className="mt-8 grid max-w-2xl grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2"
                >
                  {chips.map((chip) => (
                    <li key={chip} className="flex items-start gap-3 bg-paper px-4 py-3 text-sm text-ink/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      <span>{chip}</span>
                    </li>
                  ))}
                </motion.ul>
              )}

              <motion.div variants={heroIn} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-10">
                <HeroCta href={primary?.link} text={primary?.text || 'Book a Free Audit'} className="" />
                {secondary.map((c) => (
                  <Link
                    key={c.link}
                    href={c.link}
                    className="eyebrow text-xs text-ink underline decoration-brand/50 decoration-2 underline-offset-8 transition-colors hover:text-brand md:text-sm"
                  >
                    {c.text} <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </motion.div>
              {lastReviewed && (
                <p className="mt-6 text-sm text-muted-foreground">
                  Page last reviewed{' '}
                  <time dateTime={lastReviewed}>
                    {new Date(`${lastReviewed}T00:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' })}
                  </time>
                </p>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="flex md:justify-end"
            >
              <ProductLeadForm
                product={formLabel}
                variant="hero"
                id="get-started"
                offer={offer}
                intro={formIntro}
                messagePlaceholder={messagePlaceholder}
              />
            </motion.div>
          </div>
        </div>
      </section>
      <Marquee />
    </div>
  );
}
