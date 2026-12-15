'use client';

import Link from 'next/link';
import { m as motion } from 'framer-motion';
import { fadeInUp, heroFadeInUp, heroStaggerContainer, staggerContainer } from '@/components/services/Shared/animation';
import {
  ArrowRight,
  BrainCircuit,
  Code,
  Shield,
  BookOpen,
  Target,
} from 'lucide-react';
import Image from 'next/image';
import ProductLeadForm from '@/components/products/ProductLeadForm';
import { PHONES, SALES_EMAIL, SERVICE_AREA } from '@/lib/site-contact';
import { COMPANY_FACTS } from '@/lib/company-facts';
import HeroBreadcrumb from '@/components/shared/HeroBreadcrumb';
import HeroCta from '@/components/shared/HeroCta';

// Copy rules for this page (About brief, Dec 2026):
// - One visible brand name: "Clickmasters" (the practice is "Clickmasters AI Automation").
// - The relationship to the parent agency uses the wording already approved on the
//   homepage FAQ and in the footer. Founding year (2022) and projects delivered (1,000+) come from
//   lib/company-facts.ts (owner-confirmed 15 Dec 2026). Do not add years in business, team size, clients or results.
// - Founder copy states only what the site already publishes (lib/organization.ts).
// - Organization and founder schema come from lib/organization.ts; the AboutPage
//   node comes from PageJsonLd in app/about/page.tsx. Do not add a second copy here.

const linkClass = 'text-brand underline underline-offset-2 hover:text-ink transition-colors';
const darkLinkClass = 'text-white underline underline-offset-2 decoration-brand hover:text-brand transition-colors';

const approach = [
  {
    icon: <Code className="h-6 w-6 text-brand" aria-hidden="true" />,
    title: "Build, don't just advise",
    desc: 'We ship working systems, not strategy decks. The value is in production, not PowerPoint.',
  },
  {
    icon: <Shield className="h-6 w-6 text-brand" aria-hidden="true" />,
    title: 'Platform-honest',
    desc: 'We recommend the right tool for your situation, even the cheaper one, even when it means less work for us.',
  },
  {
    icon: <BookOpen className="h-6 w-6 text-brand" aria-hidden="true" />,
    title: 'You own it',
    desc: 'Transparent, documented systems with no black boxes and no lock-in. Take it in-house at any time.',
  },
  {
    icon: <Target className="h-6 w-6 text-brand" aria-hidden="true" />,
    title: 'Worth automating first',
    desc: 'We start with the tasks that cost your team the most time or cause the most errors, and we tell you when a task is not worth automating.',
  },
];

// Same six steps as the homepage "How we work" section (content/services/homepage.ts).
const steps = [
  { title: 'Discovery', desc: 'We review your current processes, tools and pain points to find the best automation opportunities.' },
  { title: 'Strategy and mapping', desc: 'We map the workflow: triggers, decision points, actions, integrations and the points where a person approves.' },
  { title: 'Development', desc: 'We build the automation, whether that is a workflow, an AI agent or a custom integration.' },
  { title: 'Testing', desc: 'We test before launch, including edge cases and failure scenarios.' },
  { title: 'Deployment', desc: 'We launch into your live environment and hand over documentation and access.' },
  { title: 'Monitoring and improvement', desc: 'Where support after launch is part of the project, we monitor the system and refine it as your business changes.' },
];

const ownership = [
  {
    title: 'Yours',
    desc: 'The workflows, custom code and integrations we build for you, the accounts they run in and the documentation that explains them. They are handed over to you.',
  },
  {
    title: 'Under the provider’s terms',
    desc: 'The platforms and AI models the system runs on, such as n8n, Make, Zapier, HubSpot or an AI model provider. You use them under that provider’s terms and pay its subscription. Neither you nor we own those products.',
  },
  {
    title: 'Agreed in writing',
    desc: 'What is included in a project, any support after launch and who looks after the system are set out before work starts.',
  },
];

const work = [
  { href: '/services', label: 'AI automation services', desc: 'Workflow automation, AI agents, chatbots and voice agents, reporting, RPA and custom AI development.' },
  { href: '/platforms', label: 'Platforms we build on', desc: 'n8n, Make, Zapier, HubSpot, GoHighLevel and Airtable, chosen to fit your tools and budget.' },
  { href: '/industries', label: 'Industries we work with', desc: 'Finance and accounting, healthcare, law firms, e-commerce, SaaS, professional services, real estate and marketing agencies.' },
  { href: '/solutions', label: 'Common starting points', desc: 'Lead response, document and invoice processing, CRM updates, appointment booking and customer support.' },
];

export default function AboutPage({ showCaseStudy = false }: { showCaseStudy?: boolean }) {
  return (
    <div className="bg-paper text-ink overflow-hidden">

      {/* ====== HERO ====== */}
      <section className="relative overflow-hidden bg-paper isolate py-12 md:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-30" />
        <div className="relative mx-auto w-full max-w-[84vw] px-6">
          <HeroBreadcrumb items={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }]} />
          <motion.div initial="hidden" animate="visible" variants={heroStaggerContainer} className="max-w-4xl">
            <motion.div
              variants={fadeInUp}
              className="eyebrow mb-5 inline-flex items-center gap-2 border border-brand px-3 py-1 text-xs text-brand md:mb-7 md:text-sm"
            >
              <BrainCircuit className="h-3 w-3 md:h-4 md:w-4" aria-hidden="true" />
              <span>About Clickmasters</span>
            </motion.div>
            <motion.h1
              variants={heroFadeInUp}
              className="display mb-5 text-4xl leading-[1.05] sm:text-5xl md:mb-7 md:text-6xl lg:text-7xl"
            >
              We build AI automation{' '}
              <span className="display-italic text-brand">
                you actually own.
              </span>
            </motion.h1>
            <motion.p
              variants={heroFadeInUp}
              className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl"
            >
              Clickmasters AI Automation designs, builds and maintains AI agents, workflow automations and system integrations for businesses in {SERVICE_AREA}. We build inside the tools you already use, document every workflow and hand it over, so nothing is left as a prototype or locked to us.
            </motion.p>
            <motion.div variants={heroFadeInUp}>
              <HeroCta />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ====== WHO WE ARE ====== */}
      <section id="who-we-are" className="relative scroll-mt-24 border-t border-white/10 bg-ink py-16 text-white sm:py-20 md:py-24">
        <div className="mx-auto max-w-[84vw] px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center"
          >
            <motion.div variants={fadeInUp}>
              <p className="eyebrow mb-4 text-brand">Who We Are</p>
              <h2 className="display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                Built because most automation projects never survive the real world.
              </h2>
            </motion.div>
            <motion.div variants={fadeInUp} className="space-y-4 text-base leading-relaxed text-white/70 sm:text-lg">
              <p>
                Clickmasters AI Automation is the AI automation practice of{' '}
                <a href="https://clickmasters.pk/" className={darkLinkClass}>Clickmasters</a>, a {COMPANY_FACTS.agencyType} founded by Amjad Khan in {COMPANY_FACTS.foundingYear} and based in Pakistan, with {COMPANY_FACTS.projectsDeliveredText}. We work remotely with businesses in the United States and the United Kingdom, as well as in Pakistan.
              </p>
              <p className="border-l-2 border-brand pl-5 text-white/60">
                We started it because too many businesses were sold AI strategy and slide decks that never became working systems, and too many automation projects broke the moment they met real data, real customers and real staff.
              </p>
              <p>
                So we build the version that works and keeps working: connected to your real tools, tested before launch, documented and handed over to you.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ====== WHAT WE DO ====== */}
      <section id="what-we-do" className="scroll-mt-24 bg-paper py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-[84vw] px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="max-w-3xl mb-10 md:mb-14">
              <p className="eyebrow mb-4 text-brand">What We Do</p>
              <h2 className="display text-3xl sm:text-4xl md:text-5xl">Automation built into the work your team already does.</h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Most of our projects take a repetitive process, such as answering new enquiries, moving data between systems or processing documents, and automate it in the software you already pay for. AI handles the steps that need reading or judgement, and the decisions that matter stay with your people.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2">
              {work.map((item) => (
                <motion.div key={item.href} variants={fadeInUp} className="bg-paper p-6 sm:p-8">
                  <h3 className="display mb-3 text-lg sm:text-xl">
                    <Link href={item.href} className="group inline-flex items-center gap-2 hover:text-brand transition-colors">
                      {item.label}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{item.desc}</p>
                </motion.div>
              ))}
            </div>
            {showCaseStudy && (
              <motion.p variants={fadeInUp} className="mt-8 max-w-3xl text-base leading-relaxed text-muted-foreground">
                To see how one of our builds is put together, read the{' '}
                <Link href="/case-studies/ai-receptionist-lead-response-automation" className={linkClass}>
                  AI receptionist and lead response build
                </Link>
                .
              </motion.p>
            )}
          </motion.div>
        </div>
      </section>

      {/* ====== OUR APPROACH ====== */}
      <section id="our-approach" className="scroll-mt-24 border-t border-border bg-paper py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-[84vw] px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="max-w-3xl mb-10 md:mb-14">
              <p className="eyebrow mb-4 text-brand">Our Approach</p>
              <h2 className="display text-3xl sm:text-4xl md:text-5xl">How we think and work.</h2>
            </motion.div>
            <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
              {approach.map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  whileHover={{ y: -4 }}
                  className="group bg-paper p-6 transition-colors duration-300 hover:bg-ink hover:text-white sm:p-8"
                >
                  <div className="mb-5 flex h-10 w-10 items-center justify-center border border-brand/30 bg-brand/10 sm:h-12 sm:w-12">
                    {item.icon}
                  </div>
                  <h3 className="display mb-3 text-base sm:text-lg">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground group-hover:text-white/70">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeInUp} className="mt-14 max-w-3xl md:mt-20">
              <h3 className="display text-2xl sm:text-3xl">Every project follows the same six steps.</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                You approve the plan before anything is built.
              </p>
            </motion.div>
            <ol className="mt-8 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {steps.map((step, idx) => (
                <motion.li key={step.title} variants={fadeInUp} className="bg-paper p-6 sm:p-8">
                  <p className="eyebrow mb-2 text-brand">Step {idx + 1}</p>
                  <h4 className="display mb-2 text-lg">{step.title}</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
                </motion.li>
              ))}
            </ol>
          </motion.div>
        </div>
      </section>

      {/* ====== WHAT YOU OWN ====== */}
      <section id="what-you-own" className="scroll-mt-24 border-t border-white/10 bg-ink py-16 text-white sm:py-20 md:py-24">
        <div className="mx-auto max-w-[84vw] px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="max-w-3xl mb-10 md:mb-14">
              <p className="eyebrow mb-4 text-brand">What You Own</p>
              <h2 className="display text-3xl sm:text-4xl md:text-5xl">What &ldquo;you own it&rdquo; means.</h2>
              <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
                Ownership is the reason we exist, so we are precise about it. The automation is yours. The software it runs on usually belongs to someone else.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 gap-px border border-white/10 bg-white/10 md:grid-cols-3">
              {ownership.map((item) => (
                <motion.div key={item.title} variants={fadeInUp} className="bg-ink p-6 sm:p-8">
                  <h3 className="display mb-3 text-lg text-white sm:text-xl">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-white/70 sm:text-base">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====== FOUNDER ====== */}
      <section id="founder" className="relative scroll-mt-24 overflow-hidden border-t border-white/10 bg-ink py-16 text-white sm:py-20 md:py-24">
        <div aria-hidden="true" className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.07) 0%, transparent 70%)' }} />
        <div aria-hidden="true" className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.05) 0%, transparent 70%)' }} />

        <div className="mx-auto max-w-[84vw] px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center"
          >
            <div>
              <motion.p variants={fadeInUp} className="eyebrow mb-5 inline-flex items-center gap-2 px-3 py-1 text-brand md:mb-6"
                style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.25)' }}>
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-brand flex-shrink-0" />
                <span className="text-[10px] md:text-[11px] font-black tracking-[0.16em] uppercase text-brand">
                  Founder and CEO
                </span>
              </motion.p>

              <motion.h2
                variants={fadeInUp}
                className="display mb-4 leading-tight md:mb-5"
                style={{
                  fontSize: 'clamp(2rem, 5vw, 3.6rem)',
                  letterSpacing: '-0.03em',
                  color: 'var(--paper)',
                }}
              >
                Amjad Khan
              </motion.h2>

              <motion.p variants={fadeInUp} className="mb-4 text-base leading-relaxed text-white/70">
                Amjad Khan is the founder and CEO. He founded Clickmasters, the {COMPANY_FACTS.agencyType}, in {COMPANY_FACTS.foundingYear}, and set up Clickmasters AI Automation as its AI automation practice.
              </motion.p>
              <motion.p variants={fadeInUp} className="mb-4 text-base leading-relaxed text-white/70">
                He built the practice on one belief: automation should be owned by the businesses it serves, not locked inside an agency&rsquo;s black box. That belief is why every system we build is documented and handed over.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-base leading-relaxed text-white/70">
                To speak with the team, <Link href="/contact" className={darkLinkClass}>contact us</Link> or{' '}
                <Link href="/free-automation-audit" className={darkLinkClass}>book a free automation audit</Link>.
              </motion.p>
            </div>

            <motion.div variants={fadeInUp} className="mt-6 md:mt-0">
              <div className="relative mx-auto w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-2xl">
                <div aria-hidden="true" className="absolute -inset-3 blur-2xl opacity-50 sm:-inset-4"
                  style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.35) 0%, rgba(249,115,22,0) 70%)' }} />
                <div className="relative z-10 aspect-[4/3] w-full overflow-hidden border border-white/10"
                  style={{ background: 'linear-gradient(180deg, rgba(249,115,22,0.12), rgba(249,115,22,0.06))' }}
                >
                  <Image
                    src="/images/founder.jpg"
                    width={1200}
                    height={670}
                    alt="Amjad Khan, founder and CEO of Clickmasters"
                    sizes="(min-width: 1024px) 600px, 100vw"
                    quality={60}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ====== WHY IT MATTERS ====== */}
      <section id="why-clickmasters" className="scroll-mt-24 border-t border-white/10 bg-ink py-16 text-white sm:py-20 md:py-24">
        <div className="mx-auto max-w-[84vw] px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="max-w-3xl">
              <p className="eyebrow mb-4 text-brand">Why It Matters</p>
              <h2 className="display mb-4 text-3xl sm:text-4xl md:mb-6 md:text-5xl">
                Close the gap between strategy and production
              </h2>
              <p className="text-base leading-relaxed text-white/60 sm:text-lg">
                Many AI initiatives stall in the gap between a strategy and a system in production. We exist to close that gap: to be the partner that actually builds, that tells you the truth about what is worth doing, and that hands you something you own and understand. That is the whole point of Clickmasters.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ====== CONTACT AND AUDIT FORM ====== */}
      <section id="get-in-touch" className="scroll-mt-24 bg-paper py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-[84vw] px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={staggerContainer}
            >
              <motion.p variants={fadeInUp} className="eyebrow mb-4 text-brand">Work With Us</motion.p>
              <motion.h2 variants={fadeInUp} className="display text-3xl sm:text-4xl md:text-5xl">
                Tell us what you want to fix.
              </motion.h2>
              <motion.p variants={fadeInUp} className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                In a free automation audit we review your current processes and tools, then tell you which tasks are worth automating first and which are not. There is no obligation to proceed.
              </motion.p>
              <motion.ul variants={fadeInUp} className="mt-8 space-y-3 text-base">
                <li>
                  <span className="text-muted-foreground">Email: </span>
                  <a href={`mailto:${SALES_EMAIL}`} className={linkClass}>{SALES_EMAIL}</a>
                </li>
                {PHONES.map((phone) => (
                  <li key={phone.tel}>
                    <span className="text-muted-foreground">{phone.label}: </span>
                    <a href={`tel:${phone.tel}`} className={linkClass}>{phone.display}</a>
                  </li>
                ))}
                <li>
                  <Link href="/contact" className={linkClass}>All contact options</Link>
                </li>
              </motion.ul>
            </motion.div>
            <div className="flex lg:justify-end">
              <ProductLeadForm product="AI automation (about page)" variant="hero" id="get-started" />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
