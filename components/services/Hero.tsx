'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { m as motion, Variants } from 'framer-motion';
import ProductLeadForm from '@/components/products/ProductLeadForm';
import { Section } from '@/content/type';
import { fadeInUp, heroFadeInUp, heroStaggerContainer } from '../services/Shared/animation';
import Link from 'next/link';

interface HeroProps {
  section: Section;
}

export default function Hero({ section }: HeroProps) {
  const heading = section.heading || 'AI Automation Agency';
  const subheading = section.subheading || '';
  const stats = (section.stats || []).filter((stat) => {
    const value = String(stat.value ?? '').trim();
    if (!value || /^[+%.\s]*$/.test(value)) return false;
    const match = value.match(/\d+(?:\.\d+)?/);
    const letters = value.replace(/[0-9.+%\s,]/g, '');
    if (match && Number(match[0]) <= 0 && letters.length === 0) return false;
    return true;
  });
  const ctas = section.ctas || [];

  const words = heading.split(' ');
  const primaryCta = ctas.find(c => c.primary) || ctas[0];
  const secondaryCtas = ctas.filter(c => !c.primary);

  const isChecklistStats = stats.some(
    s => typeof s.value === 'string' && s.value.length > 24
  );

  const wordVariants: Variants = {
    // No opacity: 0 start, so the H1 paints before hydration (see heroFadeInUp).
    hidden: { y: 24 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.1 + i * 0.06,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  const highlightWords = ['Automation'];

  return (
    <section className="relative bg-black">
      <div className="mx-auto max-w-[92vw] sm:max-w-[84vw] px-4 sm:px-6 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">

          {/* ==================== LEFT CONTENT ==================== */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={heroStaggerContainer}
            className="lg:col-span-7 relative z-10 flex flex-col"
          >
            {/* Eyebrow */}
           

            {/* Heading */}
            <motion.h1 className="display mb-5 text-[2rem] sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold tracking-tight text-white leading-[1.08]">
              {words.map((word, index) => {
                const isHighlighted = highlightWords.some(hw =>
                  word.toLowerCase().includes(hw.toLowerCase())
                );
                return (
                  <motion.span
                    key={index}
                    custom={index}
                    variants={wordVariants}
                    initial="hidden"
                    animate="visible"
                    className={`inline-block mr-[0.25em] ${
                      isHighlighted ? 'text-brand display-italic' : ''
                    }`}
                  >
                    {word}
                  </motion.span>
                );
              })}
            </motion.h1>

            {/* Subheading */}
            {subheading && (
              <motion.p
                variants={heroFadeInUp}
                className="mb-8 text-sm sm:text-base text-gray-400 max-w-xl leading-relaxed font-light"
              >
                {subheading}
              </motion.p>
            )}

            {/* Checklist */}
            {isChecklistStats && (
              <motion.ul
                variants={fadeInUp}
                className="mb-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 max-w-2xl"
              >
                {stats.map((stat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span className="text-sm text-gray-300 leading-snug">
                      {stat.value}
                    </span>
                  </li>
                ))}
              </motion.ul>
            )}

            {/* Inline stats + CTAs */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5 flex-wrap"
            >
              {!isChecklistStats &&
                stats.map((stat, idx) => (
                  <div key={idx} className="flex items-baseline gap-2">
                    <span className="text-xl md:text-2xl font-bold text-brand">
                      {stat.value}
                    </span>
                    <span className="text-[10px] text-gray-500 tracking-widest uppercase">
                      {stat.label}
                    </span>
                  </div>
                ))}

              {/* Primary CTA */}
              {primaryCta && (
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link href={primaryCta.link || '/contact'}>
                    <Button
                      size="lg"
                      className="bg-brand hover:bg-brand/90 text-white px-6 py-5 text-sm sm:text-base rounded-none transition-all font-medium group h-auto"
                    >
                      {primaryCta.text}
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </motion.div>
              )}

              {/* Secondary CTAs */}
              {secondaryCtas.map((cta, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link href={cta.link || '#'}>
                    <Button
                      size="lg"
                      variant="outline"
                      className="font-medium rounded-none transition-all duration-300 bg-transparent text-white border border-white/20 hover:bg-white hover:text-black hover:border-white h-auto px-6 py-5 text-sm sm:text-base"
                    >
                      {cta.text}
                    </Button>
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            {/* Trust badge */}
          </motion.div>

          {/* ==================== RIGHT — LEAD FORM ==================== */}
          {/* The site-wide working lead form (posts to the CRM, fires generate_lead). It replaced a simulated
              submit that showed "Message Sent" without sending anything and promised an unconfirmed 24-hour reply. */}
          <div className="lg:col-span-5 w-full flex">
            <ProductLeadForm product={heading} variant="hero" />
          </div>

        </div>
      </div>
    </section>
  );
}