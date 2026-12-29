// components/about/AboutSubPage.tsx
// Layout for the About menu's sub-pages (/about/our-approach, /about/our-process, /about/why-clickmasters).
// Server component: plain sections, no animation, same visual language as /about (components/about/pageAbout.tsx).
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import HeroBreadcrumb from '@/components/shared/HeroBreadcrumb';
import HeroCta from '@/components/shared/HeroCta';
import ProductLeadForm from '@/components/products/ProductLeadForm';
import { ABOUT_PAGES, type AboutItem } from '@/content/about';

export type AboutSection =
  | { kind: 'cards'; id: string; eyebrow: string; heading: string; intro?: string; items: AboutItem[]; columns?: 2 | 3 | 4 }
  | { kind: 'steps'; id: string; eyebrow: string; heading: string; intro?: string; steps: (AboutItem & { detail: string; youGet: string })[] }
  | { kind: 'prose'; id: string; eyebrow: string; heading: string; paragraphs: React.ReactNode[] };

const COLS = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4' } as const;

function SectionHead({ eyebrow, heading, intro, dark }: { eyebrow: string; heading: string; intro?: string; dark: boolean }) {
  return (
    <div className="mb-10 max-w-3xl md:mb-14">
      <p className="eyebrow mb-4 text-brand">{eyebrow}</p>
      <h2 className="display text-3xl sm:text-4xl md:text-5xl">{heading}</h2>
      {intro && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? 'text-white/70' : 'text-muted-foreground'}`}>{intro}</p>}
    </div>
  );
}

function Section({ section, dark }: { section: AboutSection; dark: boolean }) {
  const muted = dark ? 'text-white/70' : 'text-muted-foreground';
  const grid = dark ? 'border-white/10 bg-white/10' : 'border-border bg-border';
  const cell = dark ? 'bg-ink' : 'bg-paper';
  return (
    <section
      id={section.id}
      className={`scroll-mt-24 border-t py-16 sm:py-20 md:py-24 ${dark ? 'border-white/10 bg-ink text-white' : 'border-border bg-paper'}`}
    >
      <div className="mx-auto max-w-[84vw] px-6">
        {section.kind === 'prose' ? (
          <div className="max-w-3xl">
            <p className="eyebrow mb-4 text-brand">{section.eyebrow}</p>
            <h2 className="display mb-6 text-3xl sm:text-4xl md:text-5xl">{section.heading}</h2>
            <div className={`space-y-4 text-base leading-relaxed sm:text-lg ${muted}`}>
              {section.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        ) : (
          <SectionHead eyebrow={section.eyebrow} heading={section.heading} intro={section.intro} dark={dark} />
        )}

        {section.kind === 'cards' && (
          <div className={`grid grid-cols-1 gap-px border ${grid} ${COLS[section.columns ?? 2]}`}>
            {section.items.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className={`${cell} p-6 sm:p-8`}>
                  {Icon && (
                    <div className="mb-5 flex h-10 w-10 items-center justify-center border border-brand/30 bg-brand/10 sm:h-12 sm:w-12">
                      <Icon className="h-6 w-6 text-brand" aria-hidden="true" />
                    </div>
                  )}
                  <h3 className="display mb-3 text-lg sm:text-xl">{item.title}</h3>
                  <p className={`text-sm leading-relaxed sm:text-base ${muted}`}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        )}

        {section.kind === 'steps' && (
          <ol className={`grid grid-cols-1 gap-px border ${grid} md:grid-cols-2`}>
            {section.steps.map((step, i) => (
              <li key={step.title} className={`${cell} p-6 sm:p-8`}>
                <p className="eyebrow mb-2 text-brand">Step {i + 1}</p>
                <h3 className="display mb-3 text-xl sm:text-2xl">{step.title}</h3>
                <p className={`mb-3 text-sm leading-relaxed sm:text-base ${dark ? 'text-white' : 'text-ink'}`}>{step.desc}</p>
                <p className={`mb-4 text-sm leading-relaxed sm:text-base ${muted}`}>{step.detail}</p>
                <p className="border-l-2 border-brand pl-4 text-sm leading-relaxed">
                  <span className="font-semibold">You get: </span>
                  <span className={muted}>{step.youGet}</span>
                </p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export default function AboutSubPage({
  path,
  eyebrow,
  title,
  titleAccent,
  intro,
  sections,
  formProduct,
  proof,
}: {
  path: string;
  /** Short page name: breadcrumb and eyebrow. */
  eyebrow: string;
  title: string;
  titleAccent: string;
  intro: string;
  sections: AboutSection[];
  /** Lead form source label. */
  formProduct: string;
  /** Optional block shown before the contact form. */
  proof?: React.ReactNode;
}) {
  const others = ABOUT_PAGES.filter((p) => p.href !== path);
  return (
    <div className="overflow-hidden bg-paper text-ink">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-paper py-12 md:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-30" />
        <div className="relative mx-auto w-full max-w-[84vw] px-6">
          <HeroBreadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'About', href: '/about' },
              { label: eyebrow, href: path },
            ]}
          />
          <div className="max-w-4xl">
            <p className="eyebrow mb-5 inline-flex border border-brand px-3 py-1 text-xs text-brand md:mb-7 md:text-sm">{eyebrow}</p>
            <h1 className="display mb-5 text-4xl leading-[1.05] sm:text-5xl md:mb-7 md:text-6xl lg:text-7xl">
              {title} <span className="display-italic text-brand">{titleAccent}</span>
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">{intro}</p>
            <HeroCta />
          </div>
        </div>
      </section>

      {sections.map((section, i) => (
        <Section key={section.id} section={section} dark={i % 2 === 0} />
      ))}

      {/* More about us */}
      <section className="border-t border-border bg-secondary py-16 sm:py-20">
        <div className="mx-auto max-w-[84vw] px-6">
          <p className="eyebrow mb-4 text-brand">More About Us</p>
          <h2 className="display mb-10 text-3xl sm:text-4xl">Keep reading.</h2>
          <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
            {others.map((p) => (
              <div key={p.href} className="bg-paper p-6 sm:p-8">
                <h3 className="display mb-3 text-lg sm:text-xl">
                  <Link href={p.href} className="group inline-flex items-center gap-2 transition-colors hover:text-brand">
                    {p.label}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {proof}

      {/* Get in touch */}
      <section id="get-in-touch" className="scroll-mt-24 bg-paper py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-[84vw] px-6">
          <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-2">
            <div>
              <p className="eyebrow mb-4 text-brand">Work With Us</p>
              <h2 className="display text-3xl sm:text-4xl md:text-5xl">Tell us what you want to fix.</h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                In a free automation audit we review your current processes and tools, then tell you which tasks are worth automating first and which are not. There is no obligation to proceed. Prefer to talk first?{' '}
                <Link href="/contact" className="text-brand underline underline-offset-2 transition-colors hover:text-ink">Contact us</Link>.
              </p>
            </div>
            <div className="flex lg:justify-end">
              <ProductLeadForm product={formProduct} variant="hero" id="get-started" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
